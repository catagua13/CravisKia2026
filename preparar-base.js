'use strict'
/* Prepara PostgreSQL para CravisApp: crea (o actualiza) el usuario que está en .env y la base de datos.
   Pide la clave del usuario postgres sin mostrarla y no la guarda en ningún lado.
   Uso: npm run preparar-base            (entra como postgres)
        npm run preparar-base -- otro    (entra como otro administrador) */
const path = require('path'), readline = require('readline')
process.loadEnvFile(path.join(__dirname, '.env'))
const { Client } = require('pg')
const usuario = process.env.PGUSER, clave = process.env.PGPASSWORD, base = process.env.PGDATABASE || 'cravis1600'
const admin = process.argv[2] || 'postgres'

function pedirClave(pregunta) {
  return new Promise(ok => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    let mudo = false
    rl._writeToOutput = s => { if (!mudo) rl.output.write(s) } // no muestra lo que se escribe
    rl.question(pregunta, r => { rl.output.write('\n'); rl.close(); ok(r) })
    mudo = true
  })
}

;(async () => {
  const nombre = /^[a-z_][a-z0-9_]*$/i
  if (!usuario || !clave) { console.log('Falta PGUSER o PGPASSWORD en .env'); process.exit(1) }
  if (!nombre.test(usuario) || !nombre.test(base) || !nombre.test(admin)) { console.log('Los nombres de usuario y de base solo pueden tener letras, números y _'); process.exit(1) }
  if (usuario === admin) { console.log(`.env ya usa el usuario ${admin}: no hay nada que crear.`); return }

  const c = new Client({ user: admin, password: await pedirClave(`Clave del usuario ${admin} de PostgreSQL (no se muestra): `), database: 'postgres' })
  try { await c.connect() } catch (e) {
    console.log(e.code === '28P01' ? `La clave de ${admin} no es correcta (o ese usuario no existe).` : 'No pude conectar: ' + e.message)
    process.exit(1)
  }
  const existe = (await c.query('SELECT 1 FROM pg_roles WHERE rolname = $1', [usuario])).rowCount
  await c.query(`${existe ? 'ALTER' : 'CREATE'} ROLE "${usuario}" LOGIN CREATEDB PASSWORD ${c.escapeLiteral(clave)}`)
  console.log(`Usuario «${usuario}» ${existe ? 'actualizado' : 'creado'} con la clave de .env.`)
  if ((await c.query('SELECT 1 FROM pg_database WHERE datname = $1', [base])).rowCount) console.log(`La base «${base}» ya existía.`)
  else { await c.query(`CREATE DATABASE "${base}" OWNER "${usuario}"`); console.log(`Base «${base}» creada, con «${usuario}» como dueño.`) }
  await c.end()
  console.log('Listo. Si el servidor está corriendo, se conecta solo en menos de 30 segundos.')
})().catch(e => { console.error('Error:', e.message); process.exit(1) })
