'use strict'
/* ================= Servidor del CRAVIS 1600 =================
   Sirve el teléfono (index.html) y registra los números de CravisApp en PostgreSQL.
   Reglas del registro:
   - un número no se puede repetir;
   - una sola cuenta por teléfono: se reconoce por su identificador guardado y, si borró
     sus datos, por su huella desde la misma dirección. En una misma red cada teléfono
     puede tener su número;
   - se rechazan VPN, proxies y centros de datos, y las conexiones cuya hora
     no coincide con la ubicación de la red (señal típica de una VPN).
   Uso:
     npm start                          arranca el servidor
     node servidor.js lista             muestra los números por localidad
     node servidor.js liberar <número>  borra un número (o "todos") */
const http = require('http'), fs = require('fs'), path = require('path'), net = require('net'), os = require('os'), crypto = require('crypto')
try { process.loadEnvFile(path.join(__dirname, '.env')) } catch {}

const CFG = {
  puerto: +process.env.PUERTO || 8080,
  host: process.env.HOST || '0.0.0.0',
  base: process.env.PGDATABASE || 'cravis1600',
  geo: (process.env.GEO || 'ip-api').trim().toLowerCase(),
  proxy: /^(si|sí|yes|true|1)$/i.test((process.env.CONFIAR_PROXY || '').trim())
}

const ESQUEMA = `
CREATE TABLE IF NOT EXISTS cravisapp_numeros (
  id           bigserial PRIMARY KEY,
  numero       text NOT NULL,
  prefijo      text NOT NULL,
  pais         text NOT NULL,
  codigo_pais  text NOT NULL,
  region       text NOT NULL DEFAULT '',
  ciudad       text NOT NULL DEFAULT '',
  red          text NOT NULL,
  ip           text NOT NULL,
  dispositivo  uuid NOT NULL,
  huella       text NOT NULL,
  zona_horaria text NOT NULL DEFAULT '',
  creado       timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT capp_numero_unico UNIQUE (numero),
  CONSTRAINT capp_dispositivo_unico UNIQUE (dispositivo)
);
CREATE INDEX IF NOT EXISTS capp_huella_ip ON cravisapp_numeros (huella, ip);
CREATE INDEX IF NOT EXISTS capp_red ON cravisapp_numeros (red);
CREATE INDEX IF NOT EXISTS capp_localidad ON cravisapp_numeros (codigo_pais, region, ciudad);
CREATE TABLE IF NOT EXISTS cravisapp_rechazos (
  id     bigserial PRIMARY KEY,
  ip     text,
  red    text,
  motivo text NOT NULL,
  numero text,
  creado timestamptz NOT NULL DEFAULT now()
);`

const M = {
  vpn: 'Detectamos una VPN, proxy o centro de datos. Desactívala para crear tu número.',
  ubicacion: 'La hora de tu teléfono no coincide con la ubicación de tu red. Si usas una VPN, desactívala.',
  dispositivo: 'Este teléfono ya tiene un número de CravisApp.',
  numero: 'Ese número ya está registrado. Escribe otro.',
  verificar: 'No pudimos verificar tu red. Intenta más tarde.',
  muchos: 'Demasiados intentos. Espera unos minutos.',
  pais: 'CravisApp todavía no está disponible en tu país.',
  base: 'El registro de CravisApp no está disponible ahora. Intenta más tarde.'
}

/* ---------- Países y zonas horarias ---------- */
const PAISES = {
  EC: ['Ecuador', '593'], CO: ['Colombia', '57'], PE: ['Perú', '51'], VE: ['Venezuela', '58'], BO: ['Bolivia', '591'],
  CL: ['Chile', '56'], AR: ['Argentina', '54'], UY: ['Uruguay', '598'], PY: ['Paraguay', '595'], BR: ['Brasil', '55'],
  MX: ['México', '52'], GT: ['Guatemala', '502'], SV: ['El Salvador', '503'], HN: ['Honduras', '504'], NI: ['Nicaragua', '505'],
  CR: ['Costa Rica', '506'], PA: ['Panamá', '507'], CU: ['Cuba', '53'], DO: ['República Dominicana', '1'], PR: ['Puerto Rico', '1'],
  US: ['Estados Unidos', '1'], CA: ['Canadá', '1'], ES: ['España', '34'], PT: ['Portugal', '351'], IT: ['Italia', '39'],
  FR: ['Francia', '33'], DE: ['Alemania', '49'], GB: ['Reino Unido', '44'], NL: ['Países Bajos', '31'], BE: ['Bélgica', '32'], CH: ['Suiza', '41']
}
// Solo se usa con GEO=apagado: adivina el país por la zona horaria del teléfono
const ZONAS = {
  'America/Guayaquil': 'EC', 'Pacific/Galapagos': 'EC', 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Caracas': 'VE',
  'America/La_Paz': 'BO', 'America/Santiago': 'CL', 'America/Argentina/Buenos_Aires': 'AR', 'America/Montevideo': 'UY',
  'America/Asuncion': 'PY', 'America/Sao_Paulo': 'BR', 'America/Mexico_City': 'MX', 'America/Guatemala': 'GT',
  'America/El_Salvador': 'SV', 'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Costa_Rica': 'CR',
  'America/Panama': 'PA', 'America/Havana': 'CU', 'America/Santo_Domingo': 'DO', 'America/Puerto_Rico': 'PR',
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Toronto': 'CA',
  'Europe/Madrid': 'ES', 'Europe/Lisbon': 'PT', 'Europe/Rome': 'IT', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/London': 'GB'
}
const zonaValida = z => typeof z === 'string' && /^[A-Za-z_]+(\/[A-Za-z0-9_+-]+){0,2}$/.test(z) && desfase(z) !== null ? z : ''
function desfase(zona) { // minutos respecto a UTC en este momento
  try {
    const t = new Intl.DateTimeFormat('en-US', { timeZone: zona, timeZoneName: 'shortOffset' }).formatToParts(new Date()).find(p => p.type === 'timeZoneName').value
    const m = t.match(/^GMT(?:([+-])(\d{1,2})(?::(\d{2}))?)?$/)
    return m ? (m[1] ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +(m[3] || 0)) : 0) : null
  } catch { return null }
}

/* ---------- Direcciones IP y redes ---------- */
function ipDe(req) {
  let ip = req.socket.remoteAddress || ''
  if (CFG.proxy) { const f = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(); if (net.isIP(f)) ip = f }
  ip = ip.replace(/%.*$/, '')
  if (/^::ffff:/i.test(ip) && net.isIPv4(ip.slice(7))) ip = ip.slice(7)
  return ip
}
function esPrivada(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number)
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127)
  }
  const l = ip.toLowerCase()
  return !l || l === '::1' || l === '::' || /^f[cd]/.test(l) || /^fe[89ab]/.test(l)
}
function bloques6(ip) { // expande una IPv6 a sus 8 bloques
  const [a, b] = ip.toLowerCase().split('::'), A = a ? a.split(':') : [], B = b ? b.split(':') : []
  return [...A, ...Array(Math.max(0, 8 - A.length - B.length)).fill('0'), ...B].map(x => parseInt(x || '0', 16).toString(16))
}
// En IPv4 la red es la IP pública; en IPv6 cada hogar recibe un bloque /64 y puede cambiar el resto cuando quiera
const claveRed = ip => net.isIPv6(ip) ? 'v6:' + bloques6(ip).slice(0, 4).join(':') + '::/64' : 'v4:' + ip

/* ---------- Ubicación y detección de VPN ---------- */
const memoGeo = new Map()
async function ipApi(ip) { // ip vacía: la IP pública de este servidor (para clientes de la misma red local)
  const clave = ip || 'servidor', m = memoGeo.get(clave)
  if (m && Date.now() - m.t < 10 * 60e3) return m.v
  const r = await fetch(`http://ip-api.com/json/${ip ? encodeURIComponent(ip) : ''}?fields=status,message,country,countryCode,regionName,city,timezone,proxy,hosting,query&lang=es`, { signal: AbortSignal.timeout(5000) })
  if (!r.ok) throw new Error('ip-api respondió ' + r.status)
  const j = await r.json()
  if (j.status !== 'success') throw new Error('ip-api: ' + (j.message || 'sin datos'))
  const v = { ip: j.query, codigo: j.countryCode, pais: j.country, region: j.regionName || '', ciudad: j.city || '', zona: j.timezone || '', vpn: !!(j.proxy || j.hosting) }
  if (memoGeo.size > 5000) memoGeo.clear()
  memoGeo.set(clave, { t: Date.now(), v })
  return v
}
async function lugar(ip, zona, geo) {
  const privada = esPrivada(ip), g = geo ? await geo(privada ? '' : ip) : null
  const codigo = String(g?.codigo || ZONAS[zona] || 'EC').toUpperCase(), p = PAISES[codigo]
  const l = {
    codigo, pais: p?.[0] || g?.pais || codigo, prefijo: p ? '+' + p[1] : null,
    region: g?.region || '', ciudad: g?.ciudad || (g ? '' : (zona.split('/').pop() || '').replace(/_/g, ' ')),
    zona: zona || g?.zona || '', vpn: !!g?.vpn
  }
  const publica = privada ? g?.ip : ip
  l.red = publica && !esPrivada(publica) ? claveRed(publica) : 'red-local'
  const a = zona && desfase(zona), b = g?.zona && desfase(g.zona)
  l.horaRara = a != null && b != null && zona !== '' && !!g?.zona && a !== b
  return l
}
const publico = l => ({ codigo: l.codigo, pais: l.pais, prefijo: l.prefijo, region: l.region, ciudad: l.ciudad })

/* ---------- Números ---------- */
function normalizar(texto, l) {
  if (!l.prefijo) return { error: 'pais', mensaje: M.pais }
  const cc = l.prefijo.slice(1)
  let d = String(texto ?? '').replace(/\D/g, '')
  const conPrefijo = /^\s*\+/.test(String(texto ?? ''))
  if (d.startsWith('00' + cc)) d = d.slice(2 + cc.length)
  else if (conPrefijo) { if (!d.startsWith(cc)) return { error: 'formato', mensaje: 'Ese número es de otro país. Aquí va ' + l.prefijo + '.' }; d = d.slice(cc.length) }
  else if (l.codigo === 'EC' && /^5939\d{8}$/.test(d)) d = d.slice(3)
  d = d.replace(/^0+/, '')
  if (l.codigo === 'EC') { if (!/^9\d{8}$/.test(d)) return { error: 'formato', mensaje: 'En Ecuador el celular tiene 10 dígitos y empieza con 09.' } }
  else if (d.length < 6 || d.length > 12) return { error: 'formato', mensaje: 'El número debe tener entre 6 y 12 dígitos.' }
  return { numero: '+' + cc + d }
}
const fila = r => ({ numero: r.numero, prefijo: r.prefijo, pais: r.pais, region: r.region, ciudad: r.ciudad, creado: r.creado })

/* ---------- Pequeñas utilidades HTTP ---------- */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
function json(res, codigo, datos) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
  res.end(JSON.stringify(datos))
}
function galletas(req) {
  const o = {}
  for (const p of String(req.headers.cookie || '').split(';')) { const i = p.indexOf('='); if (i > 0) o[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()) }
  return o
}
// Identificador del teléfono: va en una cookie que pone el servidor y en el almacenamiento del teléfono
function dispositivo(req, res, propio) {
  const g = galletas(req).cravis_disp, h = propio || req.headers['x-dispositivo']
  const id = UUID.test(g || '') ? g : UUID.test(h || '') ? h : crypto.randomUUID()
  if (id !== g) res.setHeader('Set-Cookie', `cravis_disp=${id}; Path=/; Max-Age=315360000; HttpOnly; SameSite=Lax`)
  return id.toLowerCase()
}
function cuerpo(req) {
  return new Promise((ok, mal) => {
    let s = '', total = 0
    req.setEncoding('utf8')
    req.on('data', c => { total += c.length; if (total <= 4096) s += c; else if (total > 1e6) req.destroy() })
    req.on('end', () => {
      if (total > 4096) return mal(Object.assign(new Error('grande'), { http: 413 }))
      try { const o = JSON.parse(s || '{}'); ok(o && typeof o === 'object' ? o : {}) } catch { mal(Object.assign(new Error('json'), { http: 400 })) }
    })
    req.on('error', mal)
  })
}
const intentos = new Map()
function demasiados(clave, max, ventana = 10 * 60e3) {
  const t = Date.now(), a = (intentos.get(clave) || []).filter(x => t - x < ventana)
  a.push(t); intentos.set(clave, a)
  if (intentos.size > 20000) intentos.clear()
  return a.length > max
}

/* ---------- La API ---------- */
function crearServidor({ pool, geo, pagina = path.join(__dirname, 'index.html') }) {
  // pool puede ser la conexión o una función que la entrega (null mientras PostgreSQL no responde)
  const db = () => typeof pool === 'function' ? pool() : pool
  const anotar = (ip, red, motivo, numero) => db().query('INSERT INTO cravisapp_rechazos (ip, red, motivo, numero) VALUES ($1, $2, $3, $4)', [ip, red, motivo, numero ? String(numero).slice(0, 20) : null]).catch(() => {})
  async function bloqueo(l, huella, ip) {
    if (l.vpn) return { error: 'vpn', mensaje: M.vpn }
    if (l.horaRara) return { error: 'ubicacion', mensaje: M.ubicacion }
    // Misma huella desde la misma dirección: es el mismo teléfono aunque haya borrado sus datos.
    // La huella sola no basta: dos teléfonos iguales (mismo modelo y sistema) pueden tenerla igual.
    if (huella && (await db().query('SELECT 1 FROM cravisapp_numeros WHERE huella = $1 AND ip = $2', [huella, ip])).rowCount) return { error: 'dispositivo', mensaje: M.dispositivo }
    return null
  }
  const deLaHuella = h => /^[0-9a-f]{16,64}$/.test(h || '') ? h : ''

  async function yo(req, res) {
    const ip = ipDe(req)
    if (demasiados('y' + ip, 120)) return json(res, 429, { error: 'muchos', mensaje: M.muchos })
    const id = dispositivo(req, res)
    const r = await db().query('SELECT numero, prefijo, pais, region, ciudad, creado FROM cravisapp_numeros WHERE dispositivo = $1', [id])
    if (r.rowCount) return json(res, 200, { registrado: true, ...fila(r.rows[0]) })
    let l
    try { l = await lugar(ip, zonaValida(req.headers['x-zona']), geo) } catch (e) { console.warn('Sin ubicación para', ip, '-', e.message); return json(res, 200, { registrado: false, bloqueo: 'verificar', mensaje: M.verificar }) }
    const b = await bloqueo(l, deLaHuella(req.headers['x-huella']), ip)
    json(res, 200, { registrado: false, lugar: publico(l), bloqueo: b?.error || null, mensaje: b?.mensaje || null })
  }

  async function registro(req, res) {
    const ip = ipDe(req)
    if (demasiados('r' + ip, 10)) return json(res, 429, { error: 'muchos', mensaje: M.muchos })
    const b = await cuerpo(req)
    const id = dispositivo(req, res, UUID.test(b.dispositivo || '') ? b.dispositivo : '')
    const huella = deLaHuella(b.huella)
    if (!huella) return json(res, 400, { error: 'datos', mensaje: 'Faltan datos del teléfono.' })
    if ((await db().query('SELECT 1 FROM cravisapp_numeros WHERE dispositivo = $1', [id])).rowCount) return json(res, 409, { error: 'dispositivo', mensaje: M.dispositivo })
    let l
    try { l = await lugar(ip, zonaValida(b.zona), geo) } catch (e) { console.warn('Sin ubicación para', ip, '-', e.message); return json(res, 503, { error: 'verificar', mensaje: M.verificar }) }
    const no = await bloqueo(l, huella, ip)
    if (no) { await anotar(ip, l.red, no.error, b.numero); return json(res, no.error === 'vpn' || no.error === 'ubicacion' ? 403 : 409, no) }
    const n = normalizar(b.numero, l)
    if (n.error) return json(res, 400, n)
    try {
      const r = await db().query(
        `INSERT INTO cravisapp_numeros (numero, prefijo, pais, codigo_pais, region, ciudad, red, ip, dispositivo, huella, zona_horaria)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING numero, prefijo, pais, region, ciudad, creado`,
        [n.numero, l.prefijo, l.pais, l.codigo, l.region, l.ciudad, l.red, ip, id, huella, l.zona])
      console.log('Nuevo número', n.numero, '·', [l.ciudad, l.region, l.pais].filter(Boolean).join(', '))
      return json(res, 201, { ok: true, ...fila(r.rows[0]) })
    } catch (e) {
      if (e.code !== '23505') throw e // 23505: valor repetido en una columna única
      const c = String(e.constraint || '') + String(e.detail || e.message || '')
      const k = /capp_numero|\(numero\)/.test(c) ? 'numero' : 'dispositivo'
      await anotar(ip, l.red, k, n.numero)
      return json(res, 409, { error: k, mensaje: M[k] })
    }
  }

  return http.createServer(async (req, res) => {
    try {
      const ruta = new URL(req.url, 'http://cravis').pathname
      if (req.method === 'GET' && (ruta === '/' || ruta === '/index.html')) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' })
        return res.end(fs.readFileSync(pagina))
      }
      if (ruta.startsWith('/api/') && !db()) return json(res, 503, { error: 'base', mensaje: M.base })
      if (ruta === '/api/cravisapp/yo' && req.method === 'GET') return await yo(req, res)
      if (ruta === '/api/cravisapp/registro' && req.method === 'POST') return await registro(req, res)
      if (ruta === '/favicon.ico') { res.writeHead(204); return res.end() }
      json(res, 404, { error: 'no_existe' }) // solo se sirven la página y la API: nunca .env ni este archivo
    } catch (e) {
      if (e.http) return json(res, e.http, { error: 'datos', mensaje: 'Datos no válidos.' })
      console.error(e)
      if (!res.headersSent) json(res, 500, { error: 'servidor', mensaje: 'Error del servidor.' })
    }
  })
}

/* ---------- Arranque y comandos ---------- */
async function conectar() {
  const { Pool, Client } = require('pg')
  if (!/^[a-z_][a-z0-9_]*$/i.test(CFG.base)) throw new Error('PGDATABASE solo puede tener letras, números y _')
  const adm = new Client({ database: 'postgres' })
  await adm.connect()
  try {
    if (!(await adm.query('SELECT 1 FROM pg_database WHERE datname = $1', [CFG.base])).rowCount) {
      await adm.query(`CREATE DATABASE "${CFG.base}"`)
      console.log('Base de datos creada:', CFG.base)
    }
  } finally { await adm.end() }
  const pool = new Pool({ database: CFG.base, max: 5 })
  await pool.query(ESQUEMA)
  // Bases creadas con la regla anterior (un número por red): se quita esa restricción
  await pool.query('ALTER TABLE cravisapp_numeros DROP CONSTRAINT IF EXISTS capp_red_unica')
  await pool.query('DROP INDEX IF EXISTS capp_huella')
  return pool
}
const geoElegido = () => CFG.geo === 'apagado' || CFG.geo === 'no' ? null : ipApi

async function principal() {
  const [orden, arg] = process.argv.slice(2)
  let pool
  const motivo = e => ({ '28P01': 'El usuario no existe o la clave no es correcta.', ECONNREFUSED: 'PostgreSQL no está encendido o no escucha en ese puerto.', '42501': 'Ese usuario no tiene permiso para crear la base de datos.' }[e.code] || e.message)
  if (!orden) { // el servidor arranca aunque falte la base: el teléfono funciona y CravisApp espera
    try { pool = await conectar() } catch (e) {
      console.warn(`Aviso: no pude conectar a PostgreSQL como «${process.env.PGUSER || '(sin usuario)'}». ${motivo(e)}\nEl teléfono funciona; el registro de CravisApp queda en pausa. Reintento cada 30 segundos.`)
      const otra = setInterval(async () => { try { pool = await conectar(); clearInterval(otra); console.log('Conectado a PostgreSQL: el registro de CravisApp ya funciona.') } catch {} }, 30e3)
    }
    return arrancar(() => pool)
  }
  try { pool = await conectar() } catch (e) {
    const causa = { '28P01': 'El usuario no existe o la clave no es correcta.', ECONNREFUSED: 'PostgreSQL no está encendido o no escucha en ese puerto.', '42501': 'Ese usuario no tiene permiso para crear la base de datos.' }[e.code] || e.message
    console.error(`No pude conectar a PostgreSQL como «${process.env.PGUSER || '(sin usuario)'}» en ${process.env.PGHOST || 'localhost'}:${process.env.PGPORT || 5432}.\n${causa}\nRevisa PGUSER y PGPASSWORD en el archivo .env.`)
    process.exit(1)
  }
  if (orden === 'lista') {
    const r = await pool.query('SELECT numero, pais, region, ciudad, creado FROM cravisapp_numeros ORDER BY pais, region, ciudad, creado')
    if (!r.rowCount) console.log('Todavía no hay números registrados.')
    let antes = ''
    for (const f of r.rows) {
      const aqui = [f.ciudad, f.region, f.pais].filter(Boolean).join(', ')
      if (aqui !== antes) { console.log('\n' + aqui); antes = aqui }
      console.log('  ', f.numero, '  desde', new Date(f.creado).toLocaleString('es'))
    }
    return pool.end()
  }
  if (orden === 'liberar') {
    if (!arg) { console.log('Uso: node servidor.js liberar <número>   o   node servidor.js liberar todos'); return pool.end() }
    const r = arg === 'todos'
      ? await pool.query('DELETE FROM cravisapp_numeros RETURNING numero')
      : await pool.query("DELETE FROM cravisapp_numeros WHERE numero = $1 OR numero LIKE '%' || $2 RETURNING numero", [arg, (d => d.length >= 7 ? d : '-')(arg.replace(/\D/g, '').replace(/^0+/, ''))])
    console.log(r.rowCount ? 'Liberado: ' + r.rows.map(x => x.numero).join(', ') : 'No encontré ese número.')
    return pool.end()
  }
  console.log('Orden desconocida. Usa: npm start, node servidor.js lista o node servidor.js liberar <número>')
  return pool.end()
}
function arrancar(pool) {
  const servidor = crearServidor({ pool, geo: geoElegido() })
  servidor.on('error', e => { console.error(e.code === 'EADDRINUSE' ? `El puerto ${CFG.puerto} ya está en uso. Cierra el otro servidor o cambia PUERTO en .env.` : e.message); process.exit(1) })
  servidor.listen(CFG.puerto, CFG.host, () => {
    console.log(`CRAVIS 1600 listo en http://localhost:${CFG.puerto}`)
    // Direcciones para los demás equipos de la red (se omiten los adaptadores virtuales de WSL, Hyper-V, VirtualBox...)
    if (CFG.host === '0.0.0.0') for (const [nombre, lista] of Object.entries(os.networkInterfaces())) {
      if (/vEthernet|WSL|Hyper-V|VirtualBox|VMware|docker|Loopback/i.test(nombre)) continue
      for (const l of lista || []) if (l.family === 'IPv4' && !l.internal) console.log(`  Para tu red (${nombre}): http://${l.address}:${CFG.puerto}`)
    }
    console.log(`Base: ${CFG.base} · Ubicación y VPN: ${geoElegido() ? 'ip-api.com' : 'apagado'} · Ctrl+C para detener`)
  })
}

if (require.main === module) principal()
module.exports = { crearServidor, ESQUEMA, lugar, normalizar, claveRed, esPrivada, desfase }
