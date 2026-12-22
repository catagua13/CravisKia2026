// Los cuatro juegos nuevos (Carrom, Críquet, Dados y Trivia) jugados dentro del teléfono con las teclas
const fs=require('fs'),assert=require('assert')
{const html=fs.readFileSync(process.argv[2],'utf8'),cierre='\nreturn {\n';assert.equal(html.split(cierre).length,2)
 fs.writeFileSync(__dirname+'/out-prueba.html',html.replace(cierre,'\nglobalThis.__ev=s=>eval(s)'+cierre));process.argv[2]=__dirname+'/out-prueba.html'}
let semilla=+process.argv[3]||12345;Math.random=()=>{semilla|=0;semilla=semilla+0x6D2B79F5|0;let t=Math.imul(semilla^semilla>>>15,1|semilla);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const {boot}=require('./monkey.js')
const ok=m=>console.log('ok  '+m)
const store={},g=boot(store),raw=g.$;g.$=x=>{g.S=x;return raw('__ev(S)')}
g.seen=[];g.$(`{const t0=txt;txt=function(s,x,y,col,b){seen.push(String(s));return t0(s,x,y,col,b)}}`)
g.t=s=>{for(let i=0,n=Math.round(s*60);i<n;i++)g.$('phone.tick(1/60)')}
g.k=s=>{for(const w of s.trim().split(/\s+/)){g.K=w;g.$('phone.key(K)');g.t(.05)}}
g.see=()=>{g.seen.length=0;g.$('phone.draw()');return g.seen.join(' | ')}
g.has=(t,m)=>assert.ok(g.see().includes(t),(m||'')+' esperaba "'+t+'" y vi: '+g.seen.join(' | '))
g.$("phone.key('end')");g.t(6)
g.$(`globalThis.OIDO=[];audio={currentTime:0,destination:{},state:'running',resume(){},
 createOscillator(){const o={f:0,frequency:{set value(f){o.f=f},get value(){return o.f},setValueAtTime(f){o.f=f},exponentialRampToValueAtTime(f){o.f1=f}},connect(x){return x},start(){},stop(){}};OIDO.push(o);return o},
 createGain(){return {gain:{set value(v){},setValueAtTime(){},linearRampToValueAtTime(){},setTargetAtTime(){},exponentialRampToValueAtTime(){}},connect(x){return x}}},
 createBiquadFilter(){return {type:'',frequency:{value:0,setValueAtTime(){}},Q:{value:0},connect(x){return x}}}}`)
const oido=()=>g.$('OIDO.splice(0)'),tiene=(a,f)=>a.some(o=>Math.abs(o.f-f)<1)
const errores=[];g.$('globalThis.__err=[]')

// ---------- Textos que caben en 96 px ----------
{const malos=g.$(`TRIVIA.flatMap(q=>{const r=[];if(wrap(q[1],92,0).length>3)r.push('pregunta larga: '+q[1]);for(const o of q.slice(2))if(width(o)>84)r.push('opción larga: '+o);return r})`)
 assert.deepEqual(malos,[],'textos de trivia');ok('trivia: '+g.$('TRIVIA.length')+' preguntas, todas caben en 3 líneas y sus opciones en una')
 const dobles=g.$(`TRIVIA.filter((q,i)=>TRIVIA.findIndex(p=>p[1]===q[1])!==i).map(q=>q[1])`);assert.deepEqual(dobles,[],'preguntas repetidas')
 const opr=g.$(`TRIVIA.filter(q=>new Set(q.slice(2)).size<3).map(q=>q[1])`);assert.deepEqual(opr,[],'opciones repetidas')
 const avisos=['Tu turno','¡Falta!','Reina del CRAVIS','¡Reina cubierta!','Reina en juego','Cubre la reina','La reina vuelve','Sigue el CRAVIS','¡Sigues tú!','Turno del CRAVIS','Gana el CRAVIS','¡Ganaste!','Ahí hay una ficha',
  '¡Ronda ganada!','Ganan Halcones','Ganan Tigres','Ganan Cóndores','¡Ganaste la copa!','Meta: 36 carreras','contra Cóndores','Ronda 3 de 3','Sin carrera','3 carreras','¡Atrapado!','¡CUATRO!',
  'Elige dónde anotar','Juega el CRAVIS','¡Generala servida!','CPU: Generala 50','CPU: Escalera 25','Doble 100','Es la más alta','Es la más baja','Igual: sigues','Suma 12','Se acabó el tiempo','¡Respondiste todo!','¡Correcto! +375','¡Sube el nivel!','¡Vida extra!',
  ...g.$(`TRIVIA.map(q=>width('Era: '+q[2])>94?q[2]:'Era: '+q[2])`)]
 const anchos=avisos.filter(a=>g.$(`width(${JSON.stringify(a)})`)>94);assert.deepEqual(anchos,[],'avisos que no caben');ok('los '+avisos.length+' avisos de los juegos caben en la pantalla')}

// ---------- Están en el menú Juegos ----------
g.$('games()');for(const [n,t] of [[4,'Carrom'],[5,'Críquet'],[6,'Dados'],[7,'Trivia']]){g.$('top().i='+n);g.has(t)}
g.$('top().i=4');g.k('ls');g.has('Juego nuevo');g.has('Ayuda');ok('en Juegos aparecen Carrom, Críquet, Dados y Trivia, cada uno con su menú')
g.$('stack=[desk]')
for(const [f,h] of [['carromNew','carrom'],['criqNew','criquet'],['gnNew','generala'],['mmNew','mayor'],['trivNew','trivia']]){g.$(f+'()');assert.equal(g.$('phone.hint'),h);assert.ok(g.$('HINTS['+JSON.stringify(h)+'][0].length>20'));g.$('stack=[desk];carrom=criq=gnJ=mmJ=triv=null')}
ok('cada juego nuevo muestra su propia ayuda de teclas bajo el teléfono')

// ---------- CARROM ----------
g.$('carromNew()');assert.equal(g.$('carrom.fase'),'mover');g.has('Tu turno')
// disco se mueve con 4 y 6
{const x0=g.$('carrom.s.x');g.k('6');assert.ok(Math.abs(g.$('carrom.s.x')-x0-.5)<1e-9,'un toque mueve medio píxel');g.$("held.add('6')");g.t(.6);g.$('held.clear()');assert.ok(g.$('carrom.s.x')>x0+5,'mantener mueve rápido');ok('carrom: el disco se mueve poquito con un toque y rápido al mantener')}
// un tiro limpio: una blanca frente a la bolsa de arriba a la izquierda
g.$(`for(const b of carrom.p)b.in=true;const w=carrom.p.filter(b=>b.k==='b'),n=carrom.p.find(b=>b.k==='n');w[0].in=w[1].in=n.in=false;w[0].x=14;w[0].y=14;w[1].x=50;w[1].y=30;n.x=56;n.y=42`)
g.$(`{const c=carrom.p.find(b=>!b.in&&b.k==='b'),[px,py]=CR_BOLSAS[0],dl=Math.hypot(px-c.x,py-c.y),ux=(px-c.x)/dl,uy=(py-c.y)/dl,gx=c.x-ux*(CR.rc+CR.rs),gy=c.y-uy*(CR.rc+CR.rs);carrom.s.x=24;globalThis.GX=gx;globalThis.GY=gy}`)
oido();g.k('5');assert.equal(g.$('carrom.fase'),'apuntar');assert.equal(g.$('carrom.mira.x+","+carrom.mira.y'),'34,34','la cruz aparece en el centro')
g.k('4');g.k('2');assert.equal(g.$('carrom.mira.x+","+carrom.mira.y'),'33,33','2 y 4 mueven la cruz de a un punto');g.k('9');assert.equal(g.$('carrom.mira.x+","+carrom.mira.y'),'34,34','9 en diagonal')
g.$("held.add('6')");g.t(.6);g.$('held.clear()');assert.ok(g.$('carrom.mira.x')>40,'mantener 6 la mueve rápido');assert.ok(Math.abs(g.$('Math.atan2(carrom.mira.y-carrom.s.y,carrom.mira.x-carrom.s.x)-carrom.ang'))<1e-9,'el disco apunta a la cruz')
g.k('0');assert.equal(g.$('carrom.fase'),'mover','0 vuelve atrás');g.k('5');assert.equal(g.$('carrom.mira.x+","+carrom.mira.y'),'34,34')
ok('carrom: 5 saca la cruz «+» en el centro; 2 4 6 8 y diagonales la mueven, mantener la acelera y 0 vuelve atrás')
g.$('carrom.mira={x:GX,y:GY};crMira(carrom,0,0)');g.k('5');assert.equal(g.$('carrom.fase'),'fuerza')
g.$('carrom.pt=0.85');g.t(1/60);g.k('5');assert.equal(g.$('carrom.fase'),'rueda');let o=oido();assert.ok(tiene(o,1000),'suena el golpe')
g.t(5);o=oido();
{const st=g.$('JSON.stringify({f:carrom.fase,t:carrom.turno,n:carrom.p.filter(b=>!b.in&&b.k==="b").length,m:carrom.msg})');const s=JSON.parse(st)
 assert.equal(s.n,1,'la blanca entró: '+st);assert.equal(s.t,0,'sigue el jugador');assert.equal(s.f,'mover');assert.ok(tiene(o,1500),'suena la bolsa');ok('carrom: meter una ficha propia suena y da otro tiro ('+s.m+')')}
// falta: el disco cae en la bolsa
g.$(`carrom.s.x=18;carrom.ang=Math.atan2(CR_BOLSAS[0][1]-carrom.s.y,CR_BOLSAS[0][0]-carrom.s.x)`)
g.$(`carrom.p.filter(b=>!b.in).forEach((b,i)=>{b.x=50+i*6;b.y=30+i*6})`)
g.$("carrom.fase='fuerza';carrom.pt=.7");g.t(1/60);g.k('5');for(let i=0;i<500&&g.$("carrom.fase==='rueda'");i++)g.t(1/60)
{const s=JSON.parse(g.$('JSON.stringify({t:carrom.turno,n:carrom.p.filter(b=>!b.in&&b.k==="b").length,m:carrom.msg,f:carrom.fase})'));assert.equal(s.n,2,"devuelve la ficha");assert.equal(s.t,1,"pasa el turno");assert.equal(s.f,'cpu');ok('carrom: meter el disco es falta, devuelve una ficha y pasa el turno ('+s.m+')')}
// el CRAVIS no se traba: con la reina al centro y dos negras difíciles, antes metía la reina, no la cubría y se repetía sin fin
g.$(`carromNew();for(const b of carrom.p)b.in=true;const pon=(k,x,y)=>{const b=carrom.p.find(q=>q.k===k&&q.in);b.in=false;b.x=x;b.y=y};pon('r',34,34);pon('n',21,52);pon('n',34,10);pon('b',43,30);pon('b',14,40);pon('b',50,48);carrom.turno=1;crPonerDisco(carrom);carrom.fase='cpu';carrom.cpu={plan:crPlan(carrom),x:carrom.s.x,ang:Math.PI/2,pow:0,t:0,x0:carrom.s.x}`)
g.$("globalThis.TIROS=0;globalThis.VUELVE=0;globalThis.R1=crResolver;crResolver=function(q){if(q.turno===1)TIROS++;const r=R1(q);if(q.msg==='La reina vuelve')VUELVE++;return r}")
for(let i=0;i<6000&&g.$('!!carrom&&carrom.fase!=="fin"');i++){if(g.$('carrom.fase')==='mover')g.$("carrom.ang=-Math.PI/2;crTiro(carrom,0)");g.t(.25)}
{const t=g.$('TIROS'),v=g.$('VUELVE');g.$('crResolver=R1');assert.ok(g.$('!carrom||carrom.gana===1'),'gana el CRAVIS');assert.ok(t<=25,'tiros del CRAVIS: '+t);assert.ok(v<=3,'la reina volvió '+v+' veces')
 ok('carrom: el CRAVIS ya no se traba con la reina (termina en '+t+' tiros; la reina volvió '+v+' veces)')}
for(let i=0;i<400&&g.$('!!carrom');i++)g.t(.1)
g.$('stack=[desk]')
// partido completo: el CRAVIS juega solo; tú tiras hacia fichas al azar
g.$('carromNew()');let turnos=0
for(let i=0;i<4000&&g.$('!!carrom');i++){
 const f=g.$('carrom.fase')
 if(f==='mover'){turnos++;g.$(`{const c=carrom.p.filter(b=>!b.in&&b.k!=='n');let x=CR.x0+Math.random()*(CR.x1-CR.x0);for(let k=0;k<40&&!crLibre(carrom,x,carrom.s.y,CR.rs);k++)x=CR.x0+Math.random()*(CR.x1-CR.x0);carrom.s.x=x;const t=c[Math.random()*c.length|0]||{x:34,y:30};carrom.ang=clamp(Math.atan2(t.y-carrom.s.y,t.x-x),-Math.PI+.12,-.12);carrom.fase='fuerza';carrom.pt=.3+Math.random()*.7}`);g.t(1/60);g.k('5')}
 g.t(.5)
}
assert.ok(!g.$('carrom'),'el partido terminó');g.has('Fin del juego');ok('carrom: partido completo contra el CRAVIS ('+turnos+' turnos tuyos), termina con Fin del juego y récord '+g.$('S.best.carrom'))
g.$('stack=[desk]')

// ---------- CRÍQUET ----------
const bat=k=>{ // espera el momento justo y batea
 for(let i=0;i<400&&g.$("criq&&criq.fase!=='vuela'");i++)g.t(1/60)
 if(k&&g.$('!!criq')){const n=g.$('Math.round(criq.b.L*.9/1.5)');for(let i=0;i<Math.abs(n);i++)g.k(n>0?'6':'4');assert.ok(g.$('!cqLejos(criq)'),'el bateador llega a la pelota')}
 for(let i=0;i<200&&g.$('criq&&criq.fase==="vuela"&&criq.b.t+1/120<cqTb(criq.b)');i++)g.t(1/60)
 if(k)g.k(k)
}
g.$('criqNew()');g.has('Ronda 1 de 3');g.has('Meta: 20 carreras');g.k('5');oido()
bat('5');{const s=g.$('criq.fase');assert.ok(['campo','res'].includes(s),'golpeó: '+s);assert.ok(tiene(oido(),1000),'suena el bate');g.t(3);ok('críquet: golpe justo con el bate ('+g.$('criq.hist.at(-1)')+' carreras)')}
// sin batear y la pelota a los palos: bolo
bat();g.$('criq.b.L=0');{const wk=g.$('criq.wk');g.t(1.2);assert.equal(g.$('criq.wk'),wk+1,'fuera por bolo');assert.ok(tiene(oido(),150),'suena el bolo');g.has('¡Bolo!');g.t(1.5);ok('críquet: si la pelota da en los palos quedas fuera, con su sonido')}
// defensa
bat('8');assert.equal(g.$('criq.hist.at(-1)'),0);g.has('Defensa');g.t(1.5);ok('críquet: la defensa no da carreras ni te saca')
// dirección por el momento del golpe y alcance del bate
{g.$("cqBola(criq);criq.fase='vuela';criq.b.L=0;cqGolpe(criq,'r',-.07)");const a1=g.$('criq.c.ang*180/Math.PI');g.t(3)
 g.$("cqBola(criq);criq.fase='vuela';criq.b.L=0;cqGolpe(criq,'r',.07)");const a2=g.$('criq.c.ang*180/Math.PI');g.t(3)
 assert.ok(a1<-100&&a2>-80,'temprano a la izquierda ('+a1.toFixed(0)+'°), tarde a la derecha ('+a2.toFixed(0)+'°)')
 g.$("cqBola(criq);criq.fase='vuela';criq.b.L=5.5;cqGolpe(criq,'r',0)");assert.equal(g.$('criq.fase'),'vuela');assert.equal(g.$('criq.msg'),'No llegas');g.t(2)
 g.$("cqBola(criq);criq.fase='vuela';criq.b.L=5.5");g.k('6');g.k('6');g.k('6');g.$("cqGolpe(criq,'r',0)");assert.equal(g.$('criq.fase'),'campo','moviéndose con 6 sí llega');g.t(3)
 ok('críquet: golpe temprano va a la izquierda y tarde a la derecha; a la pelota abierta hay que acercarse con 4 y 6')}
// pasar de ronda
g.$('criq.runs=criq.meta-1');bat('5');for(let i=0;i<300&&g.$('criq.r===0');i++){if(g.$("criq.fase==='vuela'&&!criq.b.sw"))bat('2');else g.t(.1)}
assert.equal(g.$('criq.r'),1,'pasa a la ronda 2');g.has('Ronda 2 de 3');g.has('Tigres');ok('críquet: al llegar a la meta pasas a la siguiente ronda')
// jugar hasta el final con golpes al azar
for(let i=0;i<3000&&g.$('!!criq');i++){if(g.$("criq.fase==='vuela'&&!criq.b.sw"))bat('5528'[Math.random()*4|0]);else g.t(.1)}
assert.ok(!g.$('criq'));g.has('Fin del juego');ok('críquet: la copa termina con Fin del juego y récord '+g.$('S.best.criquet'))
g.$('stack=[desk]')

// ---------- DADOS: Generala ----------
assert.deepEqual(g.$('[gnPuntos([1,2,3,4,5],6,false,[]),gnPuntos([3,4,5,6,1],6,true,[]),gnPuntos([2,2,3,3,3],7,false,[]),gnPuntos([4,4,4,4,1],8,false,[]),gnPuntos([6,6,6,6,6],9,false,[]),gnPuntos([6,6,6,6,6],10,false,[,,,,,,,,,50]),gnPuntos([6,6,6,6,6],10,false,[]),gnPuntos([1,1,2,3,1],0,false,[]),gnPuntos([1,2,3,4,6],6,false,[])]'),[20,25,30,40,50,100,0,3,0])
ok('generala: escalera, full, póker, generala, doble y números puntúan bien')
g.$('dadosMenu()');g.has('Generala');g.has('Mayor o menor');g.$('stack=[desk]')
g.$('gnNew()');g.has('Tira los dados');assert.ok(!g.see().includes('undefined'));oido();g.k('ls');g.t(.7);assert.equal(g.$('gnJ.tiros'),1);assert.ok(g.$('gnJ.d.every(v=>v>=1&&v<=6)'));o=oido();assert.ok(tiene(o,1000),'suena al caer')
{assert.equal(g.$('gnJ.cur'),0);g.k('6');g.k('6');assert.equal(g.$('gnJ.cur'),2,'6 mueve la flecha');g.k('4');g.k('4');g.k('4');assert.equal(g.$('gnJ.cur'),4,'4 da la vuelta')
 const d4=g.$('gnJ.d[4]');g.k('5');assert.equal(g.$('gnJ.keep[4]'),1,'5 guarda el dado');g.k('ok');assert.equal(g.$('gnJ.keep[4]'),0,'Enter lo suelta');g.k('5');g.k('ls');g.t(.7);assert.equal(g.$('gnJ.d[4]'),d4,'el dado guardado no cambia');assert.equal(g.$('gnJ.tiros'),2);ok('generala: tirar, elegir un dado con 4 y 6, guardarlo con 5 y volver a tirar')}
g.k('rs');g.has('Anotar');g.k('ls');assert.equal(g.$('gnJ.quien'),1,'turno del CRAVIS');g.t(1.65);g.has('Juega el CRAVIS')
for(let i=0;i<200&&g.$('gnJ.quien===1');i++)g.t(.25)
assert.equal(g.$('gnJ.quien'),0);assert.equal(g.$('gnJ.ronda'),2);assert.ok(g.$('gnJ.d.every(v=>v>=1)'),'los dados del CRAVIS siguen a la vista');assert.equal(g.$('gnJ.hoja[1].filter(v=>v!==undefined).length'),1);ok('generala: el CRAVIS juega su turno y anota ('+g.$('gnJ.hoja[1].findIndex(v=>v!==undefined)')+')')
g.k('0');g.has('Tú / CPU');g.has('Unos');g.k('rs')
for(let i=0;i<4000&&g.$('!!gnJ');i++){
 if(g.$("gnJ.quien===0&&gnJ.fase==='tirar'")){if(g.$('gnJ.tiros<3'))g.k('ls');else{g.k('rs');g.k('ls')}}
 g.t(.25)
}
assert.ok(!g.$('gnJ'));g.has('Fin del juego');ok('generala: 11 rondas contra el CRAVIS hasta Fin del juego, récord '+g.$('S.best.generala'))
g.$('stack=[desk]')

// ---------- DADOS: Mayor o menor ----------
g.$('mmNew();mmJ.d=[6,6]');g.k('2');g.has('Es la más alta');assert.equal(g.$('mmJ.fase'),'elige')
g.k('8');g.t(.8);assert.ok(g.$('mmJ.pts>=0&&mmJ.fase==="elige"'),'menor que 12 siempre acierta o empata');ok('mayor o menor: no deja apostar imposible y acierta "menor que 12" ('+g.$('mmJ.pts')+' puntos)')
for(let i=0;i<500&&g.$('!!mmJ');i++){if(g.$("mmJ.fase==='elige'")){g.k(g.$('mmJ.d[0]+mmJ.d[1]<7')?'2':'8')}g.t(.3)}
assert.ok(!g.$('mmJ'));g.has('Fin del juego');ok('mayor o menor: se juega hasta fallar, récord '+g.$('S.best.mayor'))
g.$('stack=[desk]')

// ---------- TRIVIA ----------
g.$('trivNew()');{const q=g.$('triv.q.pr');g.has(q.split(' ')[0])}
oido();g.K=String(g.$('triv.q.ok')+1);g.$('phone.key(K)');assert.equal(g.$('triv.bien'),1);assert.ok(g.$('triv.pts')>=170,'bono por rapidez');o=oido();assert.ok(tiene(o,1175),'suena el acierto');g.t(1.6);ok('trivia: responder bien suma puntos ('+g.$('triv.pts')+')')
g.k('0');{const s=JSON.parse(g.$('JSON.stringify({q:triv.quita,ok:triv.q.ok,c:triv.comodin})'));assert.ok(s.q>=0&&s.q!==s.ok&&!s.c,'comodín');g.K=String(s.q+1);g.$('phone.key(K)');assert.equal(g.$("triv.fase"),'pregunta','no se puede elegir la opción quitada');ok('trivia: el comodín quita una opción equivocada')}
g.K=String((g.$('triv.q.ok')+1)%3===g.$('triv.quita')?(g.$('triv.q.ok')+2)%3+1:(g.$('triv.q.ok')+1)%3+1);g.$('phone.key(K)');assert.equal(g.$('triv.vidas'),2);g.has('Era: ');g.t(1.6);ok('trivia: equivocarse quita una vida y muestra la respuesta')
g.t(16);assert.equal(g.$('triv.vidas'),1);g.t(1.6);ok('trivia: si se acaba el tiempo también pierdes una vida')
g.k('down down ok');for(let i=0;i<50&&g.$('!!triv');i++)g.t(.5)
assert.ok(!g.$('triv'));g.has('Fin del juego');ok('trivia: sin vidas termina con Fin del juego, récord '+g.$('S.best.trivia'))
const mem=JSON.parse(store.cravis1600||'{}');assert.ok(['carrom','criquet','generala','mayor','trivia'].every(k=>k in (mem.best||{})),'récords guardados');ok('los récords de los 4 juegos quedan guardados en el teléfono')
console.log('TODO OK')
