process.env.CONFIAR_PROXY='si' // para simular clientes desde distintas IP con X-Forwarded-For
const assert=require('assert'),http=require('http'),path=require('path')
const S=require(path.resolve(process.argv[2]))
const {newDb}=require('pg-mem')
const GEO={'':{ip:'190.10.0.1',codigo:'EC',pais:'Ecuador',region:'Pichincha',ciudad:'Quito',zona:'America/Guayaquil',vpn:false},
 '181.1.1.1':{ip:'181.1.1.1',codigo:'EC',pais:'Ecuador',region:'Guayas',ciudad:'Guayaquil',zona:'America/Guayaquil',vpn:false},
 '181.2.2.2':{ip:'181.2.2.2',codigo:'EC',pais:'Ecuador',region:'Azuay',ciudad:'Cuenca',zona:'America/Guayaquil',vpn:false},
 '181.3.3.3':{ip:'181.3.3.3',codigo:'EC',pais:'Ecuador',region:'Manabí',ciudad:'Manta',zona:'America/Guayaquil',vpn:false},
 '190.10.0.1':{ip:'190.10.0.1',codigo:'EC',pais:'Ecuador',region:'Pichincha',ciudad:'Quito',zona:'America/Guayaquil',vpn:false},
 '45.9.9.9':{ip:'45.9.9.9',codigo:'NL',pais:'Países Bajos',region:'Holanda',ciudad:'Ámsterdam',zona:'Europe/Amsterdam',vpn:true},
 '200.7.7.7':{ip:'200.7.7.7',codigo:'CO',pais:'Colombia',region:'Bogotá',ciudad:'Bogotá',zona:'America/Bogota',vpn:false}}
const geo=async ip=>{if(ip==='9.9.9.9')throw new Error('sin red');if(ip.includes(':'))return {ip,codigo:'EC',pais:'Ecuador',region:'Guayas',ciudad:'Guayaquil',zona:'America/Guayaquil',vpn:false};const g=GEO[ip];if(!g)throw new Error('ip desconocida '+ip);return g}
let n=0;const ok=m=>console.log('ok ',++n,m)
;(async()=>{
 const db=newDb();const {Pool}=db.adapters.createPg();const pool=new Pool();await pool.query(S.ESQUEMA)
 const srv=S.crearServidor({pool,geo,pagina:path.resolve(path.dirname(process.argv[2]),'index.html')});await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port
 const pide=(ruta,{ip,cookie,body,zona='America/Guayaquil',huella,disp,method}={})=>new Promise((ok,mal)=>{const h={'X-Zona':zona};if(ip)h['X-Forwarded-For']=ip;if(cookie)h.Cookie='cravis_disp='+cookie;if(huella)h['X-Huella']=huella;if(disp)h['X-Dispositivo']=disp;let data=body===undefined?null:typeof body==='string'?body:JSON.stringify(body);if(data)h['Content-Type']='application/json';const q=http.request({port,path:ruta,method:method||(data?'POST':'GET'),headers:h},r=>{let s='';r.on('data',c=>s+=c);r.on('end',()=>{let j;try{j=JSON.parse(s)}catch{j=s};const c=(r.headers['set-cookie']||[''])[0].match(/cravis_disp=([^;]+)/);ok({st:r.statusCode,j,cookie:c&&c[1],type:r.headers['content-type']})})});q.on('error',mal);if(data)q.write(data);q.end()})
 const uuid=()=>require('crypto').randomUUID(),hu=()=>require('crypto').randomBytes(16).toString('hex')
 const reg=(o)=>pide('/api/cravisapp/registro',{...o,body:{numero:o.numero,dispositivo:o.disp,huella:o.huella,zona:o.zona||'America/Guayaquil'}})
 // 1-3: primer registro desde Guayaquil
 let a=await pide('/api/cravisapp/yo',{ip:'181.1.1.1'});assert.equal(a.st,200);assert.equal(a.j.registrado,false);assert.equal(a.j.lugar.prefijo,'+593');assert.equal(a.j.lugar.ciudad,'Guayaquil');assert.equal(a.j.bloqueo,null);assert.ok(a.cookie);ok('detecta la localidad: '+a.j.lugar.ciudad+', '+a.j.lugar.pais+' '+a.j.lugar.prefijo)
 const A={ip:'181.1.1.1',cookie:a.cookie,huella:hu()}
 let r=await reg({...A,numero:'099 123 4567'});assert.equal(r.st,201,JSON.stringify(r.j));assert.equal(r.j.numero,'+593991234567');assert.equal(r.j.ciudad,'Guayaquil');ok('registra '+r.j.numero)
 a=await pide('/api/cravisapp/yo',{ip:'181.1.1.1',cookie:A.cookie});assert.equal(a.j.registrado,true);assert.equal(a.j.numero,'+593991234567');ok('reconoce al mismo teléfono al volver')
 r=await reg({...A,numero:'0991112222'});assert.equal(r.st,409);assert.equal(r.j.error,'dispositivo');ok('el mismo teléfono no crea otro número')
 // 5: otro teléfono en la misma red: también puede tener su número
 a=await pide('/api/cravisapp/yo',{ip:'181.1.1.1',huella:hu()});assert.equal(a.j.bloqueo,null);r=await reg({ip:'181.1.1.1',huella:hu(),disp:uuid(),numero:'0995556666'});assert.equal(r.st,201,JSON.stringify(r.j));ok('otro teléfono en la misma red: registra '+r.j.numero)
 // 6: número repetido desde otra red
 r=await reg({ip:'181.2.2.2',huella:hu(),disp:uuid(),numero:'0991234567'});assert.equal(r.st,409);assert.equal(r.j.error,'numero');ok('número repetido rechazado')
 r=await reg({ip:'181.2.2.2',huella:hu(),disp:uuid(),numero:'+593 99 123 4567'});assert.equal(r.j.error,'numero');ok('también escrito con +593')
 // 7: misma huella desde la misma dirección (borró cookies y datos): es el mismo teléfono
 r=await reg({ip:'181.1.1.1',huella:A.huella,disp:uuid(),numero:'0997778888'});assert.equal(r.j.error,'dispositivo');a=await pide('/api/cravisapp/yo',{ip:'181.1.1.1',huella:A.huella});assert.equal(a.j.bloqueo,'dispositivo');ok('teléfono reconocido por su huella aunque borre sus datos')
 // 8: formato
 r=await reg({ip:'181.2.2.2',huella:hu(),disp:uuid(),numero:'12345'});assert.equal(r.st,400);assert.equal(r.j.error,'formato');ok('formato: '+r.j.mensaje)
 r=await reg({ip:'181.2.2.2',huella:hu(),disp:uuid(),numero:'0991234568'});assert.equal(r.st,201);assert.equal(r.j.ciudad,'Cuenca');ok('otra red y otro teléfono: registra '+r.j.numero+' en '+r.j.ciudad)
 // 9: VPN
 a=await pide('/api/cravisapp/yo',{ip:'45.9.9.9'});assert.equal(a.j.bloqueo,'vpn');r=await reg({ip:'45.9.9.9',huella:hu(),disp:uuid(),numero:'0990000001'});assert.equal(r.st,403);assert.equal(r.j.error,'vpn');ok('VPN o centro de datos rechazado')
 // 10: hora del teléfono distinta a la de la red
 r=await reg({ip:'181.3.3.3',huella:hu(),disp:uuid(),numero:'0990000002',zona:'Europe/Madrid'});assert.equal(r.st,403);assert.equal(r.j.error,'ubicacion');ok('hora de Madrid con red de Ecuador: rechazado')
 r=await reg({ip:'181.3.3.3',huella:hu(),disp:uuid(),numero:'0990000002',zona:'America/Bogota'});assert.equal(r.st,201);ok('Bogotá tiene la misma hora que Ecuador: aceptado')
 // 11: otro país
 a=await pide('/api/cravisapp/yo',{ip:'200.7.7.7',zona:'America/Bogota'});assert.equal(a.j.lugar.prefijo,'+57');r=await reg({ip:'200.7.7.7',huella:hu(),disp:uuid(),numero:'3001234567',zona:'America/Bogota'});assert.equal(r.st,201);assert.equal(r.j.numero,'+573001234567');ok('Colombia: '+r.j.numero)
 // 12: sin servicio de ubicación
 r=await reg({ip:'9.9.9.9',huella:hu(),disp:uuid(),numero:'0990000003'});assert.equal(r.st,503);assert.equal(r.j.error,'verificar');ok('sin verificación no registra')
 // 13: clientes de la red local usan la IP pública del servidor
 r=await reg({huella:hu(),disp:uuid(),numero:'0990000004'});assert.equal(r.st,201,JSON.stringify(r.j));assert.equal(r.j.ciudad,'Quito');r=await reg({huella:hu(),disp:uuid(),numero:'0990000005'});assert.equal(r.st,201);r=await reg({ip:'190.10.0.1',huella:hu(),disp:uuid(),numero:'0990000006'});assert.equal(r.st,201);ok('red local: ubicación de la red pública del servidor y un número por cada teléfono')
 // 13b: dos teléfonos iguales (misma huella) en el mismo wifi, cada uno con su IP local
 const H=hu();r=await reg({ip:'192.168.100.23',huella:H,disp:uuid(),numero:'0990000011'});assert.equal(r.st,201,JSON.stringify(r.j));r=await reg({ip:'192.168.100.24',huella:H,disp:uuid(),numero:'0990000012'});assert.equal(r.st,201,JSON.stringify(r.j));r=await reg({ip:'192.168.100.23',huella:H,disp:uuid(),numero:'0990000013'});assert.equal(r.j.error,'dispositivo');ok('dos teléfonos iguales en el mismo wifi: cada uno registra; el que borra sus datos no')
 // 14: IPv6 del mismo hogar
 r=await reg({ip:'2800:370:1:2::10',huella:hu(),disp:uuid(),numero:'0990000007'});assert.equal(r.st,201);r=await reg({ip:'2800:370:1:2:abcd:1234:5678:9',huella:hu(),disp:uuid(),numero:'0990000008'});assert.equal(r.st,201);ok('IPv6: otro teléfono del mismo hogar también registra')
 // 15: seguridad
 for(const p of ['/.env','/servidor.js','/package.json','/../.env','/%2e%2e/.env','/node_modules/pg/package.json']){const x=await pide(p);assert.equal(x.st,404,p)}ok('no entrega .env ni archivos del servidor')
 let x=await pide('/');assert.equal(x.st,200);assert.ok(/text\/html/.test(x.type));ok('sirve el teléfono')
 x=await pide('/api/cravisapp/registro',{ip:'181.9.9.9',body:'x'.repeat(5000)});assert.equal(x.st,413);x=await pide('/api/cravisapp/registro',{ip:'181.9.9.9',body:'{malo'});assert.equal(x.st,400);ok('cuerpo enorme o mal formado rechazado')
 x=await pide('/api/cravisapp/yo',{ip:'181.9.9.9',cookie:"x'; DROP TABLE cravisapp_numeros;--"});assert.equal(x.st,200);assert.ok(x.cookie&&x.cookie!==undefined);const cnt=(await pool.query('select count(*)::int c from cravisapp_numeros')).rows[0].c;ok('cookie falsa ignorada; números guardados: '+cnt)
 for(let i=0;i<12;i++)x=await reg({ip:'181.8.8.8',huella:hu(),disp:uuid(),numero:'12'});assert.equal(x.st,429);ok('límite de intentos por IP')
 const rech=(await pool.query('select motivo,count(*)::int c from cravisapp_rechazos group by motivo order by motivo')).rows.map(r=>r.motivo+':'+r.c).join(' ');ok('rechazos anotados: '+rech)
 srv.close();console.log('TODO OK')
})().catch(e=>{console.error('FALLO',e);process.exit(1)})
