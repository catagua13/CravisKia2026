// Corre todas las pruebas del teléfono contra un index.html armado: node fuente/pruebas/todas.js index.html
const {spawnSync}=require('child_process'),path=require('path')
const html=path.resolve(process.argv[2]||'index.html')
const PRUEBAS=['juegos4','sonidos','sin-llamadas','func','func2','sett','capp1','cup2','bote-juego']
let fallas=0
for(const p of PRUEBAS){
 const r=spawnSync(process.execPath,[path.join(__dirname,p+'.js'),html],{encoding:'utf8',timeout:15*60*1000})
 const salida=(r.stdout||'')+(r.stderr||''),ultima=salida.trim().split('\n').at(-1)||''
 const bien=r.status===0
 if(!bien)fallas++
 console.log((bien?'ok   ':'FALLA')+' '+p.padEnd(13)+(bien?ultima:'\n'+salida.split('\n').filter(l=>!/^\s+at /.test(l)).slice(-12).join('\n')))
}
console.log(fallas?fallas+' prueba(s) fallaron':'TODAS OK')
process.exit(fallas?1:0)
