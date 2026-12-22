// Escucha los juegos: un audio falso anota cada pitido (tono, deslizamiento y volumen) mientras se juega
const fs=require('fs'),assert=require('assert')
{const html=fs.readFileSync(process.argv[2],'utf8'),cierre='\nreturn {\n';assert.equal(html.split(cierre).length,2)
 fs.writeFileSync(__dirname+'/out-prueba.html',html.replace(cierre,'\nglobalThis.__ev=s=>eval(s)'+cierre));process.argv[2]=__dirname+'/out-prueba.html'}
const {boot}=require('./monkey.js')
const ok=m=>console.log('ok  '+m)
const mk=(store={})=>{const g=boot(store),raw=g.$;g.$=x=>{g.S=x;return raw('__ev(S)')}
 g.t=s=>{for(let i=0,n=Math.round(s*60);i<n;i++)g.$('phone.tick(1/60)')};g.k=s=>{for(const w of s.trim().split(/\s+/)){g.K=w;g.$('phone.key(K)');g.t(.1)}}
 g.$("phone.key('end')");g.t(6)
 g.$(`audio={currentTime:0,destination:{},state:'running',resume(){},
  createOscillator(){const o={f:0,type:'',frequency:{set value(f){o.f=f},get value(){return o.f},setValueAtTime(f){o.f=f},exponentialRampToValueAtTime(f){o.f1=f}},connect(x){return x},start(t){o.s=t},stop(t){o.e=t}};OIDO.push(o);return o},
  createGain(){const q=OIDO.at(-1),gg={gain:{set value(v){q.v=v},setValueAtTime(v){q.v=q.v??v},linearRampToValueAtTime(){},setTargetAtTime(){},exponentialRampToValueAtTime(){}},connect(x){return x}};return gg},
  createBiquadFilter(){return {type:'',frequency:{value:0,setValueAtTime(){}},Q:{value:0},connect(x){return x}}}}`)
 g.oido=()=>{const a=g.$('OIDO.splice(0)');return a.filter(o=>Math.abs((o.v||0)-.06)<1e-9)} // solo los pitidos de juego (volumen de juegos)
 return g}
const tiene=(a,f)=>a.some(o=>Math.abs(o.f-f)<1),cuenta=(a,f)=>a.filter(o=>Math.abs(o.f-f)<1).length
const secos=(a,donde)=>{for(const o of a){assert.ok(o.f1==null,donde+': sin barridos de tono');assert.ok(o.e-o.s<=.21,donde+': pitido corto ('+(o.e-o.s).toFixed(2)+' s)')}}
let g=mk(),o0,o;g.$('globalThis.OIDO=[]');g.$('OIDO=globalThis.OIDO')
// --- Fútbol: solo patada, silbato y gol
g.$('playSoccer()');g.t(3);for(let i=0;i<10&&g.$('scene')!=='play';i++){g.k('ok');g.t(.6)}assert.equal(g.$('scene'),'play');g.t(2);g.oido()
const oidos=[];for(let i=0;i<40;i++){g.$(`held.clear();held.add('${'2468'[i%4]}')`);g.$("phone.key(Math.random()<.5?'5':'0')");g.t(1.5);oidos.push(...g.oido())}
g.$('held.clear()')
const f=[...new Set(oidos.map(o=>Math.round(o.f)))].sort((a,b)=>a-b)
assert.ok(tiene(oidos,1000),'patada');assert.ok(f.every(x=>[1000,1900,1047,1319,1568,392,262].includes(x)),'solo patada, silbato y gol: '+f);secos(oidos,'fútbol')
ok(`fútbol: en 60 s de partido solo suenan patada${tiene(oidos,1900)?', silbato':''}${tiene(oidos,1568)||tiene(oidos,262)?' y gol':''} (${oidos.length} pitidos; tonos ${f.join(', ')})`)
g.$('ball.p=null;ball.y=-1;ball.x=(GL+GR)/2;restart()');g.t(.05);o=g.oido();assert.ok(tiene(o,1047)&&tiene(o,1568)&&o.length===3,'gol propio: tres pitidos');secos(o,'gol')
g.t(2);g.oido();g.$('ball.p=null;ball.y=H+1;ball.x=(GL+GR)/2;restart()');g.t(.05);o=g.oido();assert.ok(tiene(o,392)&&tiene(o,262)&&o.length===2,'gol en contra: dos pitidos graves')
ok('fútbol: el gol suena con tres pitidos y el gol en contra con dos graves');g.t(3);g.oido()
g.$('minute=89.9;score=[2,1]');g.t(2);o0=g.oido();assert.equal(cuenta(o0,1900),3,'pitazo final: tres pitidos');assert.ok(!tiene(o0,1047),'sin melodía al final');assert.equal(g.$('scene'),'result');ok('fútbol: el pitazo final son tres pitidos, sin melodía')
g.k('rs rs rs rs');g.$('stack=[desk]')
// --- Snake: comer y chocar; el premio aparece y se va en silencio
g.$('wormNew()');g.t(.3);g.oido()
g.$('const h=worm.b[0],D=[[0,-1],[1,0],[0,1],[-1,0]][worm.dir];worm.food=((h%CW+D[0]+CW)%CW)+(((h/CW|0)+D[1]+CH)%CH)*CW');g.t(1);o=g.oido();assert.ok(tiene(o,1500)&&o.length===1,'come: un pitido');ok('Snake: comer es un pitido')
g.$('worm.eaten=4;const h2=worm.b[0],D2=[[0,-1],[1,0],[0,1],[-1,0]][worm.dir];worm.food=((h2%CW+D2[0]+CW)%CW)+(((h2/CW|0)+D2[1]+CH)%CH)*CW');g.t(1);o=g.oido();assert.ok(g.$('!!worm.bonus'),'apareció el premio');assert.equal(o.length,1,'solo el de comer');g.$('worm.bonus.t=.05');g.t(.2);assert.equal(g.oido().length,0,'el premio se va sin sonar');ok('Snake: el premio aparece y se va sin sonar')
g.$('worm.b.splice(1,0,...[1,2,3].map(i=>worm.b[0]));worm.walls.add(((worm.b[0]%CW+[[0,-1],[1,0],[0,1],[-1,0]][worm.dir][0]+CW)%CW)+(((worm.b[0]/CW|0)+[[0,-1],[1,0],[0,1],[-1,0]][worm.dir][1]+CH)%CH)*CW)');g.t(1);o=g.oido();assert.ok(tiene(o,150),'choque');secos(o,'snake');ok('Snake: chocar es un pitido grave')
g.t(3);g.oido();g.$('worm=null;stack=[desk]')
// --- Rapid Roll: caer en plataformas no suena; caer al vacío y los pinchos, sí
g.$('rollNew()');g.t(1.2);o=g.oido();assert.ok(g.$('!!roll.on'),'está sobre una plataforma');assert.equal(o.length,0,'plataformas en silencio: '+JSON.stringify(o.map(x=>[x.f,+(x.e-x.s).toFixed(2)])));ok('Rapid Roll: caer en las plataformas no suena')
g.$('roll.hurt=0;roll.on=null;roll.y=75');g.t(.1);o=g.oido();assert.ok(tiene(o,150)&&o.length===1,'caída');g.t(1.2);assert.equal(g.oido().length,0,'reaparece en silencio');ok('Rapid Roll: caer al vacío es un pitido grave')
g.$('roll.hurt=0;roll.on=null;roll.y=18');g.t(.1);o=g.oido();assert.ok(tiene(o,150),'pinchazo');ok('Rapid Roll: los pinchos también');g.$('roll=null;stack=[desk]')
// --- Rebote: saltar y botar no suenan; reventar, sí
g.$('boteNuevo(0);bote.t=0');g.t(.1);g.$("held.add('2')");g.t(.6);g.$('held.clear()');assert.equal(g.oido().length,0,'salto en silencio');ok('Rebote: saltar y botar no suenan')
g.$('boteMuere()');g.t(.1);o=g.oido();assert.ok(tiene(o,150),'revienta');ok('Rebote: reventar es un pitido grave');g.$('bote=null;stack=[desk]')
// --- Perfil Silencio: los juegos callan
const cae=()=>{g.$('rollNew()');g.t(.5);g.$('roll.hurt=0;roll.on=null;roll.y=75');g.t(.1);const a=g.$('OIDO.splice(0)');g.$('roll=null;stack=[desk]');return a}
g.$('S.prof=1');g.t(.1);assert.equal(cae().filter(x=>x.f===150).length,0,'en Silencio no suena');ok('en el perfil Silencio los juegos no suenan')
g.$('S.prof=0');g.t(.1);assert.ok(cae().some(x=>x.f===150));ok('al volver a General vuelven a sonar')
// --- Sonido de juegos: No
g.$('sound=false');assert.equal(cae().filter(x=>x.f===150).length,0);ok('con «Sonido de juegos: No» no suenan')
console.log('TODO OK')
