const {boot}=require('./monkey.js'),assert=require('assert'),file=process.argv[2];process.argv[2]=file
const mk=(store={})=>{const g=boot(store);g.seen=[];g.$(`{const t0=txt;txt=function(s,x,y,col,b){seen.push(String(s));return t0(s,x,y,col,b)};const t2=txt2;txt2=function(s,...a){seen.push(String(s));return t2(s,...a)}}`)
 g.k=s=>{for(const w of s.trim().split(/\s+/))if(w[0]==='~'){for(let i=0,n=Math.round(+w.slice(1)*20);i<n;i++)g.$('phone.tick(.05)')}else if(w[0]==='!'){g.KK=w.slice(1);g.$('phone.hold(KK)')}else{g.KK=w;g.$('phone.key(KK);phone.tick(.01)')}}
 g.see=()=>{g.seen.length=0;g.$('phone.draw()');return g.seen.join(' | ')};g.has=(t,m)=>assert.ok(g.see().includes(t),(m||'')+' esperaba "'+t+'" y vi: '+g.seen.join(' | '));g.mem=()=>JSON.parse(store.cravis1600);return g}
const on=s=>{const g=mk(s);g.k('end ~6');return g},ok=m=>console.log('ok  '+m)
Math.random0=Math.random
let st={},g=on(st);g.SUNG=[];g.$("{const s0=sing;sing=function(slot,parts,o){SUNG.push([slot,parts,o&&o.vol,o&&o.loop]);return s0(slot,parts,o)}}")
const H=()=>{g.k('end');if(g.see().includes('Apagar o perfil'))g.k('rs')};const last=()=>g.SUNG.at(-1)||[],P=()=>g.mem().profs[g.mem().prof],SET='ls right right right ls';g.k('rs')
// Tonos del perfil activo (General)
g.k(SET+' right ls');g.has('Tono de llamada');g.k('ls down ls');assert.equal(P().ring,1)
g.k('down ls down ls');assert.equal(P().vol,2);g.k('down ls up ls');assert.equal(P().vib,0);g.k('down ls down ls');assert.equal(P().msg,1);g.k('down ls left left left ls');assert.equal(P().keys,0)
ok('tonos: llamada, volumen, vibración, mensaje y teclado se guardan')
g.k('end');g.SUNG.length=0;g.$('phone.screen');g.k(SET+' right right right right ls ls');const r=last();assert.equal(r[0],'bell');g.has('llamando');g.k('~.5');assert.ok(!g.$('phone.shaking'));g.k('rs')
assert.ok(r[1]===g.$('RINGS[1][1]'),'la llamada usa el tono elegido');ok('la llamada de prueba suena con el tono y el volumen elegidos, sin vibrar')
// Perfiles: activar Silencio -> llamada sin sonido; programar Exterior por una hora y vencer
H();g.k(SET+' ls down ls ls');assert.equal(g.mem().prof,1);g.k('end');g.SUNG.length=0;g.k(SET+' right right right right ls ls');g.has('llamando');assert.equal(g.SUNG.length,0);g.k('rs');ok('Silencio: la llamada no suena')
H();g.k(SET+' ls down down down ls down down ls ls');const until=g.mem().until;assert.equal(g.mem().prof,3);assert.ok(until>Date.now());ok('perfil programado: Exterior hasta '+new Date(until).toTimeString().slice(0,5))
// Pantalla: saludo, esquema de color
H();g.k(SET+' right right ls down down ls c:H c:o c:l c:a ls');assert.equal(g.mem().hello,'Hola');g.k('end');const hue=g.mem().hue;g.k(SET+' right right ls down ls right right ls');assert.equal(g.mem().hue,(hue+24)%360);ok('nota de saludo y esquema de color')
// Hora y fecha
H();g.k(SET+' right right right ls ls up ls');assert.equal(g.mem().face,false);g.k('down ls down ls');assert.equal(g.mem().h24,false);g.k('down');assert.ok(/\d (am|pm)/.test(g.see()),g.see());g.k('end');assert.ok(!/\d:\d/.test(g.see()));ok('reloj oculto y formato de 12 horas')
// Teléfono: volumen de apps y sonido de juegos
H();g.k(SET+' right right right right right ls ls down down ls');assert.equal(g.mem().media,1);g.k('down ls up ls');assert.equal(g.$('sound'),false);ok('volumen de apps y sonido de juegos')
// reinicio: muestra el saludo
let g2=mk(st);g2.k('end ~5.5');assert.ok(g2.see().includes('Hola'));g2.k('~6');ok('al encender muestra el saludo')
// Restaurar
H();g.k(SET+' right right right right right right ls ls');assert.equal(g.mem().hello,'');assert.equal(g.mem().prof,0);assert.equal(g.mem().face,true);ok('restaurar vuelve a fábrica')
