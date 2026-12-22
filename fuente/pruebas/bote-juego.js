// Rebote dentro del teléfono: menú, movimiento, vidas, fin del juego y recorridos completos jugados con las teclas
const fs=require('fs'),assert=require('assert')
// copia de prueba con un acceso al interior del teléfono (el teléfono real no lo lleva)
{const html=fs.readFileSync(process.argv[2],'utf8'),cierre='\nreturn {\n';assert.equal(html.split(cierre).length,2,'no encontré el final del teléfono')
 fs.writeFileSync(__dirname+'/out-prueba.html',html.replace(cierre,'\nglobalThis.__ev=s=>eval(s)'+cierre));process.argv[2]=__dirname+'/out-prueba.html'}
const {boot}=require('./monkey.js')
const ok=m=>console.log('ok  '+m)
const mk=(store={})=>{const g=boot(store),raw=g.$;g.$=x=>{g.S=x;return raw('__ev(S)')};g.seen=[];g.$(`{const t0=txt;txt=function(s,x,y,col,b){seen.push(String(s));return t0(s,x,y,col,b)}}`)
 g.see=()=>{g.seen.length=0;g.$('phone.draw()');return g.seen.join(' | ')};g.has=(t,m)=>{const v=g.see();assert.ok(v.includes(t),(m||'')+' esperaba "'+t+'" y vi: '+v)}
 g.t=s=>{for(let i=0,n=Math.round(s*60);i<n;i++)g.$('phone.tick(1/60)')}
 g.k=s=>{for(const w of s.trim().split(/\s+/)){g.K=w;g.$('phone.key(K)');g.t(.1)}}
 return g}
let st={},g=mk(st);g.$("phone.key('end')");g.t(6)
g.$('games()');g.has('Soccer League');g.k('right');g.has('Rebote');g.k('ls');g.has('Juego nuevo');assert.ok(!g.see().includes('Continuar'))
g.k('ls');g.has('Nivel 1');g.has('Primeros botes');g.t(2);assert.equal(g.$('bote.fase'),'juego');ok('se entra desde Juegos y arranca el nivel 1')
const x0=g.$('bote.b.x');g.$("held.add('6')");g.t(1);g.$("held.delete('6')");assert.ok(g.$('bote.b.x')>x0+30,'avanza a la derecha');g.$('bote.b.x=12*8+4');g.t(.5)
const y0=g.$('bote.b.y');let alto=y0;g.$("held.add('2')");for(let i=0;i<60;i++){g.t(1/60);alto=Math.min(alto,g.$('bote.b.y'))};g.$("held.delete('2')")
assert.ok(y0-alto>18&&y0-alto<23,'salta unas 2,6 casillas: '+(y0-alto));g.see();ok(`rueda y salta (${(y0-alto).toFixed(1)} px)`)
g.k('rs');g.has('Continuar');g.has('Reiniciar nivel');g.k('ls');assert.equal(g.$('bote.fase'),'juego');ok('pausa con la tecla derecha y continúa')
// pinchos: pierde una vida y reaparece en la salida
g.$('bote.b.x=30*8+4;bote.b.y=7*8;bote.b.vy=20');g.t(.1);assert.equal(g.$('bote.fase'),'muere');assert.equal(g.$('bote.vidas'),2);g.see();g.t(1.2);assert.equal(g.$('bote.fase'),'juego')
assert.ok(Math.abs(g.$('bote.b.x')-g.$('bote.L.ini.x'))<1,'reaparece en la salida');ok('los pinchos quitan una vida')
// bandera: reaparece ahí
g.$('bote.b.x=34*8+4;bote.b.y=5*8+4;bote.b.vy=0');g.t(.1);assert.ok(g.$('bote.L.flags[0].got'));assert.equal(g.$('bote.pts')%500,250);g.$('bote.b.x=30*8+4;bote.b.y=7*8;bote.b.vy=20');g.t(1.4)
assert.ok(Math.abs(g.$('bote.b.x')-(34*8+4))<1,'reaparece en la bandera');ok('la bandera guarda dónde reaparece')
// corazón: una vida más
g.$('bote.b.x=43*8+4;bote.b.y=2*8+4;bote.b.vy=0');g.t(.05);assert.equal(g.$('bote.vidas'),2);assert.equal(g.$("bote.L.g[2][43]"),'.');ok('el corazón da una vida')
// sin vidas: fin del juego con récord
for(let i=0;i<2;i++){g.$('bote.b.x=30*8+4;bote.b.y=7*8;bote.b.vy=20');g.t(1.4)}
g.has('Fin del juego');assert.ok(g.$('bote===null'));assert.ok(JSON.parse(st.cravis1600).best.bote>=1250);ok('sin vidas termina y guarda el récord: '+JSON.parse(st.cravis1600).best.bote)
g.k('rs');g.has('Juego nuevo');assert.ok(!g.see().includes('Continuar'));g.k('rs rs')
// erizo: pincha
g=mk(st={});g.$("phone.key('end')");g.t(6);g.$('boteNuevo(4)');g.t(2);g.$('const e=bote.L.en[0];bote.b.x=e.x;bote.b.y=e.y');g.t(.05);assert.equal(g.$('bote.fase'),'muere');ok('el erizo revienta la pelota')
// inflar en el agua y flotar
g.$('bote=null;boteNuevo(3)');g.t(2);g.$('bote.b.x=26*8+4;bote.b.y=12*8+4.4;bote.b.vy=0');g.t(.1);assert.ok(g.$('bote.b.big'),'se infla');const yb=g.$('bote.b.y');g.t(2);assert.ok(g.$('bote.b.y')<yb-30,'flota hacia arriba');g.see();ok('la burbuja azul la infla y flota en el agua')
// recorridos completos calculados con la física: se juegan con las teclas, sin erizos
const NIV=g.$('BOTE_NIVELES.length');let hechos=0
for(let i=0;i<NIV;i++){
 const f=__dirname+'/bote-plan-'+i+'.json';if(!fs.existsSync(f)){console.log('--  nivel '+(i+1)+': falta el recorrido calculado');continue}
 const acts=JSON.parse(fs.readFileSync(f)),K=[[],['4'],['6'],['2'],['4','2'],['6','2']]
 g=mk(st={});g.$("phone.key('end')");g.t(6);g.$(`boteNuevo(${i});bote.t=0`);g.t(1/60);g.$('bote.L.en=[]');assert.equal(g.$('bote.fase'),'juego')
 const yo=g.$('top()')
 for(const a of acts){g.$('held.clear()');for(const k of K[a])g.$(`held.add('${k}')`);for(let f=0;f<5;f++){g.$('phone.tick(1/60)');if(g.$('bote.fase')!=='juego')break}if(g.$('bote.fase')!=='juego')break}
 g.$('held.clear()')
 assert.equal(g.$('bote.L.falta'),0,'nivel '+(i+1)+' quedan aros');assert.equal(g.$('bote.fase'),'meta','nivel '+(i+1)+' termina en la puerta');g.has('¡Nivel superado!')
 g.t(2.2);if(i+1<NIV){assert.equal(g.$('bote.lv'),i+1);g.has('Nivel '+(i+2))}else{g.has('¡Lo lograste!');g.t(3.2);g.has('Fin del juego')}
 hechos++;ok(`nivel ${i+1} «${g.$(`BOTE_NIVELES[${i}].n`)}»: juntó los aros y salió por la puerta (${(acts.length*5/60).toFixed(1)} s de juego)`)
}
assert.ok(JSON.parse(st.cravis1600||'{}').boteMax>=0)
console.log(hechos===NIV?'TODO OK':`OK, con ${NIV-hechos} recorridos pendientes`)
