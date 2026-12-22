// El teléfono en la pantalla de inicio no recibe llamadas sorpresa, ni con la opción guardada de antes
{const fs=require('fs'),html=fs.readFileSync(process.argv[2],'utf8');fs.writeFileSync(__dirname+'/out-prueba.html',html.replace('\nreturn {\n','\nglobalThis.__ev=s=>eval(s)\nreturn {\n'));process.argv[2]=__dirname+'/out-prueba.html'}
const assert=require('assert');const {boot}=require('./monkey.js');const g=boot({}),raw=g.$;g.$=x=>{g.S=x;return raw('__ev(S)')}
g.$("phone.key('end')");for(let i=0;i<600;i++)g.$('phone.tick(1/60)')
g.$('S.random=true;globalThis.SONO=0;const r0=ring;ring=function(...a){SONO++;return r0(...a)}')
assert.equal(g.$('top()===desk'),true,'en la pantalla de inicio')
for(let i=0;i<60*60*20;i+=4)g.$('phone.tick(4/60)') // 20 minutos
assert.equal(g.$('SONO'),0,'no sonó ninguna llamada');assert.equal(g.$('top()===desk'),true)
assert.ok(!g.$("JSON.stringify(stack.map(s=>s.title||''))").includes('Sorpresa'))
console.log('ok  20 minutos en la pantalla de inicio sin llamadas sorpresa\nTODO OK')
