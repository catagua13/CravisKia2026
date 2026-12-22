const {boot}=require('./monkey.js'),assert=require('assert'),file=process.argv[2];process.argv[2]=file
const mk=(store={})=>{const g=boot(store);g.seen=[];g.$(`{const t0=txt;txt=function(s,x,y,col,b){seen.push(String(s));return t0(s,x,y,col,b)};const t2=txt2;txt2=function(s,...a){seen.push(String(s));return t2(s,...a)}}`)
 g.k=s=>{for(const w of s.trim().split(/\s+/))if(w[0]==='~'){for(let i=0,n=Math.round(+w.slice(1)*20);i<n;i++)g.$('phone.tick(.05)')}else if(w[0]==='!'){g.KK=w.slice(1);g.$('phone.hold(KK)')}else{g.KK=w;g.$('phone.key(KK);phone.tick(.01)')}}
 g.see=()=>{g.seen.length=0;g.$('phone.draw()');return g.seen.join(' | ')};g.has=(t,m)=>assert.ok(g.see().includes(t),(m||'')+' esperaba "'+t+'" y vi: '+g.seen.join(' | '));g.mem=()=>JSON.parse(store.cravis1600);return g}
const on=s=>{const g=mk(s);g.k('end ~6');return g},ok=m=>console.log('ok  '+m)
Math.random0=Math.random
const espera=()=>new Promise(r=>setImmediate(r))
;(async()=>{
let g=on({});g.k('rs right right right right ls ~1.2');await espera();g.k('~.1');g.has('Sin conexión');ok('sin servidor: '+g.see().slice(0,70))
const st={cravis1600:JSON.stringify({capp:{num:'+593991234567',pre:'+593',lugar:'Quito, Ecuador',desde:'2026-12-18T14:28:07Z',disp:'08581583-328f-4697-828e-70695c484646'}})}
g=on(st);g.k('rs right right right right ls ~1.2');g.has('CravisApp');g.k('down down down down down down down');g.has('Mi número');g.k('ls');g.has('99 123 4567');g.has('Quito, Ecuador');ok('perfil: '+g.see())
})().catch(e=>{console.error(e.message);process.exit(1)})
