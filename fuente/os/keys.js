
/* ---------- Encendido, reloj interno y reparto de teclas ---------- */
DRAW.hand=g=>{let k='#f0b48c',s='#d98f68';g.l(25,15,19,14,9.5,'#2f5fae');g.l(19.5,13.8,12,12.4,6.4,k);g.d(11,12,4.4,k);g.l(13,9.5,7.5,5.4,2.5,k);for(let [y,x,v] of [[9.6,2.6,8.6],[11.8,1.4,11.6],[14,2,14.6],[15.6,4.4,17]])g.l(9.5,y,x,v,2.1,k);g.only(true);for(let y of [10.8,13,15])g.l(8.6,y,4,y-.1,.5,s);g.r(18.8,0,1,24,'#e9edf7');g.only(false)}
function boot(){
 rect(0,0,96,68,white)
 let k=clamp((age-.3)/1.5,0,1),e=1-(1-k)**3
 if(age<2.5){
  shade(0,68,['#eaf3fb',white,'#dfeaf6']);let y=k===1?Math.round(Math.sin((age-1.8)*14)*1.6):0
  stamp('hand',92-e*55,2+y,58);c.save();c.translate(96,0);c.scale(-1,1);stamp('hand',92-e*50,17+y,44);c.restore()
 }else if(age<4.9){let n=width2('CRAVIS',1),r=clamp((age-2.5)*2.4,0,1);c.save();c.beginPath();c.rect(0,0,96*r,68);c.clip();txt2('CRAVIS',(96-n)/2,20,'#1d3f8c',1);c.restore();if(r===1)center('Conectando gente',44,'#6f7fae',0)}
 else{paper();wrap(S.hello,90).slice(0,4).forEach((q,i,l)=>center(q,27-l.length*6+i*12))}
}
let clockAt=0
function interrupt(){let s=top();if(s.game)s.blur?.()}
function chores(d){ // lo que corre de fondo
 if(timer>0&&(timer-=d)<=0){timer=0;interrupt();wake('¡Tiempo!','Se cumplió','timer')}
 if(watch.on)watch.t+=d
 if(!top().game&&!top().live)for(let q of [...queue])if(q.t<=T){queue.splice(queue.indexOf(q),1);q.f()}
 if(banner&&(banner.t-=d)<=0)banner=null
 if(demo&&(demo.t-=d)<0){let k=demo.k.shift();demo.t=k==='wait'?1.1:.75;if(!k){demo=null;home()}else if(k!=='wait')route(k)}
 if((clockAt-=d)>0||top().live)return
 clockAt=1;let n=new Date,a=S.alarm
 if(a.on&&hhmm(n)===a.v&&a.hit!==n.toDateString()&&(a.days!==1||n.getDay()%6)){a.hit=n.toDateString();if(a.days===2)a.on=false;store();interrupt();return ringAlarm()}
 let m=S.memos.find(m=>m.t<=+n);if(m){S.memos.splice(S.memos.indexOf(m),1);store();interrupt();return wake('Recordatorio',m.m,'memo')}
 if(S.until&&+n>S.until){S.until=0;S.prof=0;store()}
}
function route(k){
 let s=top()
 if(k==='end'){
  let l=stack.findLast(q=>q.live||q===desk);if(l===desk&&s!==desk)return home()
  until(l);return l.key('end')
 }
 if(s.letters&&/^(c:.|\d)$/.test(k))return s.jump(k)
 s.key(s.raw?k:NAV[k]||k)
}
return {
 pop,
 tick(d){
  T+=d;age+=d;idle+=d;shake=Math.max(0,shake-d);playing(d);gameVol=P().vol?.03+.01*P().vol:0 // volumen de juegos según el perfil; en Silencio callan
  if(power==='boot'){if(age>(S.hello?7:4.9)){power='on';stack=[];push(desk)}return}
  if(power==='bye'){if(age>1.2)power='off';return}
  if(power!=='on')return
  let s=top();s.age+=d;s.still+=d;s.tick?.(d);chores(d)
 },
 draw(){
  if(power==='off')return rect(0,0,96,68,'#06070b')
  if(power==='boot')return boot()
  if(power==='bye'){rect(0,0,96,68,white);let n=width2('CRAVIS',1);txt2('CRAVIS',(96-n)/2,20,'#1d3f8c',1);c.globalAlpha=clamp(age*1.2-.3,0,1);rect(0,0,96,68,'#06070b');c.globalAlpha=1;return}
  top().draw()
  if(banner){let y=Math.round(Math.min(0,(3.4-banner.t)*60-13,banner.t*60-13)),o=Math.max(0,width(banner.text)-78);rect(0,y,96,13,ink);rect(0,y+13,96,1,tint[0]);c.save();c.beginPath();c.rect(15,0,80,13);c.clip();txt(banner.text,15-Math.round(clamp((2.8-banner.t)*38,0,o)),y,white);c.restore();stamp(banner.ic,2,y+1,11,false)}
 },
 key(k){
  idle=0
  if(power==='off'){power='boot';age=0;sing('bell','225: 1p 1p 4p 8e6 8d6 4f#5 4g#5 8c#6 8b5 4d5 4e5 8b5 8a5 4c#5 4e5 2a5',{vol:VOL[Math.max(2,P().vol)]});shake=.15;return}
  if(power==='boot'){if(age>1){age=99;cut('bell')}return}
  if(power!=='on')return
  if(demo){demo=null;return home()}
  if(banner)banner.t=Math.min(banner.t,.2)
  click(k.replace('c:',''));route(k)
 },
 hold(k){if(power!=='on')return;if(k==='end'){if(!top().live)shut()}else top().hold?.(k)},
 blur(){if(power==='on')top().blur?.()},
 link(){let u=url;url='';return u},
 get screen(){return power==='on'?top():null},
 get mode(){let s=top();return power!=='on'?'off':s.soccer?'soccer':s.game?'game':s.type?'type':'menu'},get hint(){return power==='on'&&top().letters?'menu':power==='on'&&top().hint||this.mode},
 get dimmed(){return power==='on'&&idle>40&&(top()===desk||!top().raw)},get shaking(){return shake>0},get isOff(){return power==='off'}
}
})()

/* ================= TECLAS, PANTALLA Y BUCLE ================= */
const buttons={},down={},timers=new Map
function press(k){
 if(held.has(k))return;held.add(k);timers.set(k,{t:0,at:phone.screen})
 if(window.AudioContext){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}
 phone.key(k)
}
function release(k){held.delete(k);timers.delete(k);buttons[k]?.classList.remove('on');let u=phone.link();if(u)window.open(u,'_blank','noopener')}
// Mantener pulsado: repite las flechas en los menús y activa las funciones largas (apagar, marcación rápida, +...)
function holding(d){
 for(let [k,h] of [...timers]){
  h.t+=d
  if(ARROW[k]){if(h.t>.42&&phone.screen===h.at&&phone.mode!=='soccer'&&phone.mode!=='game'){h.t-=.11;phone.key(k)}}
  else if(h.t>.75&&!h.done){h.done=true;phone.hold(k)}
 }
}
const PCKEY={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',Escape:'rs',F1:'ls',F2:'rs',F3:'call',F4:'end',End:'end'}
function keyOf(e){
 let m=phone.mode,k=e.key;if(PCKEY[k])return PCKEY[k]
 if(m==='type'&&k.length===1)return 'c:'+k
 // En el juego, el teclado numérico se usa por posición: está invertido respecto al del teléfono
 if((m==='soccer'||m==='game')&&/^Numpad\d$/.test(e.code)){let n=e.code.at(-1);return {7:'1',8:'2',9:'3',1:'7',2:'8',3:'9'}[n]||n}
 if(m==='soccer'||m==='game')k={' ':'0',w:'up',a:'left',s:'down',d:'right'}[k.toLowerCase()]||k
 return /^[\d*#]$/.test(k)||ARROW[k]?k:k===' '?'ok':''
}
onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key==='Backspace'){e.preventDefault();return phone.key('rs')}
 if(/^z$/i.test(e.key)&&phone.mode!=='type'){if(!e.repeat)toggleZoom();return}
 let k=keyOf(e);if(!k&&!phone.isOff||/^(Shift|Dead|CapsLock|F\d+)$/.test(e.key)&&!k)return
 e.preventDefault();if(e.repeat){if(k.startsWith('c:'))phone.key(k);return}
 k||='ok';down[e.code]=k;buttons[k]?.classList.add('on');press(k)
}
onkeyup=e=>{let k=down[e.code];if(k){delete down[e.code];release(k)}}
onblur=()=>{for(let k of [...held])release(k);phone.blur()}
document.oncontextmenu=e=>e.preventDefault()
function bind(parent,k,label,cls=''){
 let b=document.createElement('button');parent.append(b);b.innerHTML=label;b.className=cls;b.tabIndex=-1;buttons[k]=b
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');press(k)}
 b.onlostpointercapture=()=>{b.classList.remove('on');release(k)}
}
const nav=$('.nav'),tube=(col,r)=>`<svg viewBox="0 0 24 14" style="transform:rotate(${r}deg)"><path fill="${col}" d="M1 9C2 3 7 1 12 1s10 2 11 8l-1 3-6-1-.6-4C13 6.3 11 6.3 8.6 7L8 11l-6 1z"/></svg>`
bind(nav,'ls','<i></i>')
const pad=document.createElement('div');pad.className='pad';pad.innerHTML=[[50,15],[85,50],[50,85],[15,50]].map(([x,y],i)=>`<span style="left:${x}%;top:${y}%;transform:rotate(${45+i*90}deg)"></span>`).join('');nav.append(pad)
bind(nav,'rs','<i></i>','tr');bind(nav,'call',tube('#1c9a55',-135),'bl');bind(nav,'end',tube('#d2243c',-20),'br')
;[...'123456'].forEach((k,i)=>bind($('.n1'),k,i%3<2?k+'<small>'+['∞','abc','','ghi','jkl'][i]+'</small>':'<small>'+(i>3?'mno':'def')+'</small>'+k,['','','tr','bl','','br'][i]))
;[...'789*0#'].forEach((k,i)=>bind($('.n2'),k,i%3<2?k+'<small>'+['pqrs','tuv','','+','⎵'][i]+'</small>':'<small>'+(i>3?'⇧':'wxyz')+'</small>'+k,['','','tr','bl','','br'][i]))
let padKey
function steer(e){
 let r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,full=phone.mode==='soccer'&&scene==='play'
 let k=Math.hypot(x,y)<.2?'ok':full?'69874123'[(Math.round(Math.atan2(y,x)*4/Math.PI)+8)%8]:['right','down','left','up'][(Math.round(Math.atan2(y,x)*2/Math.PI)+4)%4]
 if(k===padKey||k==='ok'&&padKey)return
 if(padKey)release(padKey)
 press(padKey=k)
}
pad.onpointerdown=e=>{e.preventDefault();pad.setPointerCapture(e.pointerId);steer(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))steer(e)}
pad.onlostpointercapture=()=>{if(padKey)release(padKey);padKey=null}

const menuHint='Flechas · Moverse &nbsp; Enter · OK &nbsp; Esc · Atrás &nbsp; F1 · Opciones<br>F3 · Llamar &nbsp; F4 · Colgar (mantener: apagar) &nbsp; Z · Acercar',HINTS={
 off:['Pulsa cualquier tecla para encender el teléfono','Toca cualquier tecla para encender'],menu:[menuHint,'Tecla verde · Llamar &nbsp; Roja · Colgar (mantener: apagar)<br>Toca la pantalla para acercarla'],
 type:['Escribe con tu teclado o con las teclas del teléfono<br>Enter · Aceptar &nbsp; Retroceso · Borrar','# · Mayúsculas y números &nbsp; * · Símbolos<br>0 · Espacio'],
 soccer:['Flechas o 1–9 · Mover &nbsp; 5 · Pase / Robar &nbsp; 0 o Espacio · Tiro<br>Enter · OK &nbsp; Esc · Pausa &nbsp; # · Sonido &nbsp; F4 · Salir','5 · Pase / Robar &nbsp; 0 · Tiro &nbsp; * · Pausa &nbsp; # · Sonido<br>Tecla roja · Salir'],
 game:['Flechas o 2 4 6 8 · Mover &nbsp; Esc · Pausa &nbsp; F4 · Salir','2 4 6 8 · Mover &nbsp; * · Pausa &nbsp; Roja · Salir'],
 carrom:['4 6 · Mover el disco &nbsp; 5 · Sale la cruz «+» &nbsp; 2 4 6 8 o flechas · Mover la cruz<br>5 o Enter · Fuerza y tiro &nbsp; 0 · Atrás &nbsp; Esc · Pausa &nbsp; F4 · Salir','4 6 · Mover el disco &nbsp; 5 · Cruz «+»<br>2 4 6 8 · Apuntar &nbsp; 5 · Tirar &nbsp; 0 · Atrás'],
 criquet:['Golpea cuando la pelota llega al bate: 5 o Enter · Por el suelo &nbsp; 2 · Por el aire &nbsp; 8 · Defensa<br>4 6 o flechas · Mover al bateador &nbsp; Esc · Pausa &nbsp; F4 · Salir','5 · Por el suelo &nbsp; 2 · Por el aire &nbsp; 8 · Defensa<br>4 6 · Moverte &nbsp; * · Pausa'],
 generala:['F1 · Tirar &nbsp; 4 6 o flechas · Elegir dado &nbsp; 5 o Enter · Guardar o soltar<br>Esc · Anotar &nbsp; 0 · Planilla &nbsp; F4 · Salir','Tecla izquierda · Tirar &nbsp; 4 6 · Elegir dado &nbsp; 5 · Guardar<br>Tecla derecha · Anotar &nbsp; 0 · Planilla'],
 mayor:['Flecha arriba o 2 · Mayor &nbsp; Flecha abajo u 8 · Menor &nbsp; F4 · Salir','2 · Mayor &nbsp; 8 · Menor &nbsp; Roja · Salir'],
 trivia:['1 2 3 · Responder &nbsp; Flechas y Enter · Elegir &nbsp; 0 · Comodín<br>Esc · Pausa &nbsp; F4 · Salir','1 2 3 · Responder &nbsp; 0 · Comodín &nbsp; * · Pausa']}
let hinted=''
function shell(){
 let m=phone.hint,b=document.body.classList,k=$('main').classList
 if(m!==hinted){hinted=m;$('footer').innerHTML=HINTS[m][matchMedia('(pointer:coarse)').matches?1:0]}
 b.toggle('dim',phone.dimmed);b.toggle('off',phone.isOff);k.toggle('buzz',phone.shaking)
}
view.onclick=toggleZoom;onresize=layout;layout()
let last=0
function frame(now){let d=Math.min(.08,(now-last)/1000);last=now;holding(d);phone.tick(d);phone.draw();paint(d);shell();requestAnimationFrame(frame)}
requestAnimationFrame(frame)
