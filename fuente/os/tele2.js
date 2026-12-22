
/* ---------- Pantalla de espera ---------- */
const bmp=(rows,w=white,k='#2a2844')=>art(rows.split('/'),{w,k})
const antenna=bmp('w..w..w/w..w..w/.w.w.w./..www../...w.../...w.../...w.../...w.../...w...'),flags={
 letter:bmp('wwwwwwwww/wkwwwwwkw/wwkwwwkww/wwwkwkwww/wwwwkwwww/wwwwwwwww/wwwwwwwww'),bell:bmp('...w.../..www../.wwwww./.wwwww./.wwwww./wwwwwww/...w...','#f2c531'),
 mute:bmp('w.....w/.w.w.w./..www../.wwwww./.wwwww./wwwwwww/w.....w','#ff9a9a'),lock:bmp('..ww../.w..w./.w..w./wwwwww/ww..ww/ww..ww/wwwwww'),lost:bmp('w....w./.w..w../..ww.../.w..w../w....w./......./wwwwwww','#ff8a8a'),music:bmp('..wwwww/..w...w/..w...w/..w...w/www.www/www.www/.......','#8ff0a8')}
const missed=()=>S.calls.filter(q=>q.nu),unread=()=>S.inbox.filter(m=>m.nu)
const desk={raw:true,dtmf:true,
 draw(){
  paper();shade(0,12,['#141223','#3a3858'])
  c.drawImage(antenna,1,1);for(let i=0;i<Math.min(4,Math.floor(desk.age*2));i++)rect(9+i*4,8-i*2,2,2+i*2,white)
  rect(78,2,16,8,white);rect(94,4,1,4,white);rect(79,3,14,6,'#1d1b30');for(let i=0;i<4;i++)rect(80+Math.round(i*3.4),4,2,4,white)
  let x=30;for(let [k,f] of [[unread().length,'letter'],[missed().length,'lost'],[S.alarm.on,'bell'],[!P().vol,'mute'],[locked,'lock'],[deck.music&&!deck.music.paused,'music']])if(k&&x<70){c.drawImage(flags[f],x,2);x+=11}
  center(S.oper,12)
  if(S.face){let [a,b]=hour().split(' '),w=width2(a,1);txt2(a,Math.round((96-w-(b?16:0))/2),22,ink,1);if(b)txt(b,Math.round((96+w-16)/2)+3,31,ink)}
  let l=missed().length,n=unread().length,s=l?l+(l>1?' llams. perdidas':' llam. perdida'):n?n+(n>1?' mensajes':' mensaje'):S.prof?P().n:day();center(s,42,l||n?tint[1]:ink,0)
  soft(locked?'Desbloq.':l?'Listar':n?'Mostrar':'Menú',locked?'':l||n?'Salir':'Ir a')
 },
 key(k){
  if(locked)return k==='ls'||k==='ok'?push({draw(){paper();center('Ahora pulse *',22)},tick(){if(this.age>2.5)pop()},key(q){pop();if(q==='*'){locked=false;good();toast('Teclado activo','',.9)}}}):k!=='end'&&toast('Pulse Desbloq. y luego *','',1.3)
  let l=missed(),n=unread(),seen=()=>{l.forEach(q=>delete q.nu);store()}
  if(k==='ls'||k==='ok'){if(l.length){seen();return log('lost')}return n.length?inbox():mainMenu()}
  if(k==='rs'){if(l.length)return seen();if(n.length){n.forEach(m=>m.nu=false);return store()}return goTo()}
  let f={up:registro,down:()=>people(),left:()=>write(),right:()=>apps(),call:()=>log('made'),end:quick}[k]
  f?f():dialer(k)
 }}
function lock(){locked=true;home();toast('Teclado bloqueado','speed')}
function goTo(){open('Ir a',entries([['Soccer League',playSoccer],['Apps',()=>apps()],['Crear mensaje',()=>write()],['Juegos',()=>games()],['Alarma',alarmMenu],['Calculadora',calculator],['Reloj parlante',talkClock],['Perfiles',profiles],['Bloquear teclado',lock]]))}
function quick(){open('Apagar o perfil',[{t:'Apagar',do:shut},...S.profs.map((p,i)=>({t:p.n,r:i===S.prof?'°':'',do(){home();setProf(i)}}))],{i:1})}
function setProf(i){S.prof=i;S.until=0;store();toast(S.profs[i].n+' activado','prof')}
function shut(){home();cut('music');power='bye';age=0}
function mainMenu(){shelf([
 {t:'Mensajes',ic:'env',do:messages},{t:'Contactos',ic:'card',do:contacts},{t:'Registro',ic:'log',do:registro},{t:'Ajustes',ic:'tools',do:settings},{t:'Reloj',ic:'clock',do:clocks},
 {t:'Recordatorios',ic:'memo',do:memos},{t:'Juegos',ic:'ball',do:()=>games()},{t:'Extras',ic:'bag',do:extras},{t:'Apps',ic:'apps',do:()=>apps()}],true)}

/* ---------- Llamadas ---------- */
function dialer(first){
 const codes={'*#06#':()=>reader('IMEI','351602/00/\n160020/0'),'*#0000#':()=>reader('Versión','V 16.00\n17-12-05\nRH-64\n(c) CRAVIS'),'*611#':balance,'*7370#':reset}
 const s={raw:true,dtmf:true,n:'',
  draw(){
   paper();head(who(s.n)?.n||'Llamar a');let q=s.n
   if(width2(q)<=92)txt2(q,94-width2(q),24,ink);else{while(width(q,1)>92)q=q.slice(1);txt(q,93-width(q,1),30,ink,1)}soft('Opciones','Borrar')
  },
  key(k){
   if(/^[\d*#]$/.test(k)){if(s.n.length<24)s.n+=k;if(codes[s.n]){let f=codes[s.n];pop();f()}}
   else if(k==='rs'){s.n=s.n.slice(0,-1);if(!s.n)pop()}
   else if(k==='call'||k==='ok')dial(s.n)
   else if(k==='ls')open('Opciones',[{t:'Llamar',do(){pop();dial(s.n)}},{t:'Guardar',do(){pop(2);addContact(s.n)}},{t:'Enviar mensaje',do(){pop(2);write('',s.n)}}])
  },
  // Mantener pulsada una tecla: 0 = +, * = reloj parlante, # = silencio, 1 = buzón, 2 a 9 = marcación rápida
  hold(k){
   if(k==='rs')return pop()
   if(k==='0'){s.n=s.n.slice(0,-1)+'+';return}
   if(s.n!==k)return
   pop()
   if(k==='*')talkClock();else if(k==='#')setProf(S.prof===1?0:1);else if(k==='1')dial('*86')
   else{let p=byName(S.speed[k]);p?dial(p.num):toast('Tecla '+k+' sin asignar','speed')}
  }}
 push(s);s.key(first)
}
function balance(){toast('Consultando saldo...','sim',1.3,()=>reader('Saldo','Tu saldo es $'+S.saldo.toFixed(2)+'. Gracias por usar CRAVIS.'))}
const CHARLA={
 Abuela:['¿Aló? ¿Quién habla?','¡Ay, qué milagro que llamas!','¿Ya comiste?','Abrígate, que está haciendo frío.','Bueno, no gastes saldo. ¡Dios te bendiga!'],
 Andrea:['¡Holaaa!','Justo estaba por escribirte.','¿Viste el video que te mandé?','Jajaja, me muero.','Te dejo, se me acaba la batería. ¡Chao!'],
 Carlos:['¡Habla!','¿Sale partido hoy?','Yo llevo la pelota.','A las seis en la cancha.','No llegues tarde. ¡Nos vemos!'],
 Jefe:['Buenas, dígame.','¿Cómo va el informe?','Lo necesito para hoy.','Perfecto, quedo atento.','Hasta luego.'],
 'Mamá':['¿Dónde andas?','Te llamé tres veces.','La comida se enfría.','Trae pan y leche.','Te quiero. ¡No te demores!'],
 'Papá':['¿Qué fue?','Pásame con tu mamá.','¿Viste el gol de anoche?','Golazo, de media cancha.','Ya pues, hablamos en la casa.'],
 'Pizzería':['Pizzería, buenas noches.','¿La de siempre?','Una familiar con pepperoni.','Llega en cuarenta minutos.','¡Gracias por llamar!'],
 'Primo Leo':['¡Qué hubo!','¿Hasta qué nivel llegaste en la culebrita?','Yo ya voy por el ocho.','Este finde hacemos torneo.','¡Listo, chao!']}
const ALGUIEN=['¿Aló?','¡Hola! ¿Qué tal?','Te escucho entrecortado.','Mejor mándame un mensaje.','¡Chao!'],NADIE=['¿Aló?','¿Con quién desea hablar?','No, aquí no vive.','Número equivocado.'],REALES=['911','112','066','101','102','103','110','123','190','999','000']
const PITCH={Abuela:1.35,'Mamá':1.2,Andrea:1.3,'Papá':.7,Jefe:.6,Carlos:.85}
function dial(num){
 let n=plain(num),p=who(n);if(!n)return bad()
 if(REALES.includes(n))return reader('Emergencia','Este teléfono es de juguete. En una emergencia real, llama desde uno de verdad.')
 if(n==='*611#'||n==='*611')return balance()
 S.calls.unshift({w:p?.n||num,num:p?.num||num,k:'made',t:Date.now()});S.calls.length=Math.min(S.calls.length,30);store()
 talk({n:n==='*86'?'Buzón de voz':p?.n||num,f:p?.f,lines:n==='*86'?['Bienvenido a su buzón.','No tiene mensajes nuevos.']:p?CHARLA[p.n]||ALGUIEN:rnd()<.5?NADIE:null})
}
const faceId=f=>isNaN(f)?f:'f'+f
function talk(w,incoming){
 if(deck.music)deck.music.paused=true
 const s={raw:true,dtmf:true,live:true,t:0,up:!!incoming,i:-1,next:incoming?.6:1,spk:false,off:false,wait:false,
  draw(){
   let face=w.f!==undefined&&(!s.up||s.i<0),x=face?38:3
   paper();bar(0,12,['#a9addb','#dcdaee','#f7f4f8']);txt(s.up?mmss(s.t):'Llamando',2,0,ink);let m=s.wait?'En espera':s.off?'Mudo':s.spk?'Altavoz':'';txt(m,95-width(m),0,dim)
   if(face)stamp(faceId(w.f),4,18,30)
   if(!s.up||s.i<0){line(w.n,x,20,94-x,ink,true);txt(s.up?'Conectado':'.'.repeat(1+(T*2|0)%3),x,34,dim)}
   else{line(w.n,2,11,92,dim,false,0);wrap(w.lines[s.i],92,0).slice(0,3).forEach((l,i)=>txt(l,2,22+i*11,ink))}
   soft(s.up?'Opciones':'',s.up?'Altavoz':'Fin')
  },
  tick(d){
   s.t+=d
   if(!s.up){
    if((s.t+2.4)%3<d)tone(425,.9,0,.018,'sine')
    if(!w.lines&&s.t>4.5)s.end('El número marcado no existe')
    else if(w.lines&&s.t>4.2){s.up=true;s.t=0;good()}
    return
   }
   if(s.wait||(s.next-=d)>0)return
   if(++s.i>=w.lines.length)return s.end()
   s.next=1.6+w.lines[s.i].length*.07;if(!s.off)say(w.lines[s.i],PITCH[w.n])
  },
  end(error){
   hush();home();if(s.up){S.talk+=s.t;if(!incoming)S.saldo=Math.max(0,S.saldo-s.t*.003)}store();for(let a of [0,.25,.5])tone(425,.15,a,.018,'sine')
   if(deck.music)deck.music.paused=false
   if(error)say(error);toast(error||'Llamada finalizada '+mmss(s.up?s.t:0),'',error?2.6:1.4)
  },
  key(k){
   if(k==='end'||!s.up&&k==='rs')s.end()
   else if(s.up&&k==='rs')s.spk=!s.spk
   else if(s.up&&(k==='ls'||k==='ok'))open('Opciones',entries([['Finalizar',()=>s.end()],[s.off?'Activar voz':'Silenciar',()=>{s.off=!s.off;hush();pop()}],[s.wait?'Recuperar':'Retener',()=>{s.wait=!s.wait;hush();pop()}],['Altavoz',()=>{s.spk=!s.spk;pop()}]]))
  }}
 push(s)
}
function ring(p=pick(S.contacts)){
 if(!p)return toast('Sin contactos','card')
 let pr=P();if(pr.vol)sing('bell',(ringset()[pr.ring]||RINGS[0])[1],{vol:VOL[pr.vol],loop:pr.n!=='Discreto'})
 const over=k=>{cut('bell');shake=0;S.calls.unshift({w:p.n,num:p.num,k,t:Date.now(),nu:k==='lost'});store();pop()}
 const s={raw:true,mute:true,live:true,draw(){paper();center(p.n,1);stamp(faceId(p.f),34,14+(T*6%2|0),27);center('llamando',42,ink,0);soft('Aceptar','Colgar')},
  tick(){if(pr.vib)shake=.1;if(s.age>16)over('lost')},
  key(k){if(k==='call'||k==='ls'||k==='ok'){over('got');talk({n:p.n,f:p.f,lines:CHARLA[p.n]||ALGUIEN},true)}else if(k==='rs'||k==='end')over('got');else cut('bell')}}
 push(s)
}
function log(k){open({lost:'Perdidas',got:'Recibidas',made:'Marcados'}[k],()=>S.calls.filter(q=>q.k===k).map(q=>({t:q.w,call:()=>dial(q.num),do:()=>open(q.w,entries([['Llamar',()=>dial(q.num)],['Ver hora',()=>toast(when(q.t),'clock',2)],['Enviar mensaje',()=>write('',q.num)],...(who(q.num)?[]:[['Guardar',()=>addContact(q.num)]]),['Borrar',()=>{S.calls.splice(S.calls.indexOf(q),1);store();pop()}]]))})),{empty:'Lista vacía',left:'Opciones'})}
function registro(){shelf([{t:'Llams. perdidas',ic:'lost',do:()=>log('lost')},{t:'Llams. recibidas',ic:'got',do:()=>log('got')},{t:'Núms. marcados',ic:'made',do:()=>log('made')},
 {t:'Duración',ic:'time',do:()=>reader('Duración','Hablado: '+mmss(S.talk)+'\nLlamadas: '+S.calls.length+'\nSaldo: $'+S.saldo.toFixed(2))},{t:'Borrar listas',ic:'trash',do:()=>ask('¿Borrar todo el registro?',()=>{S.calls=[];store();toast('Borrado','trash')})}])}

/* ---------- Contactos ---------- */
function people(done){
 const s=open('Contactos',()=>sorted().map(p=>({t:p.n,ic:faceId(p.f),call:()=>dial(p.num),do:()=>done?done(p):person(p)})),{left:done?'Usar':'Detalles',letters:true})
 // Salta a la primera letra, escrita en el PC o con las teclas del teléfono
 s.jump=k=>{let set=k.startsWith('c:')?k.slice(2).toLowerCase():TAP[k],hit=sorted().flatMap((p,i)=>set?.includes(p.n[0].toLowerCase())?[i]:[]);if(!hit.length)return bad();s.i=hit.find(i=>i>s.i)??hit[0];s.still=0}
}
function person(p){open(p.n,entries([['Llamar',()=>dial(p.num)],['Enviar mensaje',()=>write('',p.num)],['Ver número',()=>reader(p.n,p.num)],
 ['Editar nombre',()=>editor({title:'Nombre',text:p.n,max:14,ok:'Aceptar',done(v){for(let k in S.speed)if(S.speed[k]===p.n)S.speed[k]=v;p.n=v;store();pop(2);toast('Guardado','card')}})],
 ['Cambiar número',()=>number('Número:',p.num,v=>{p.num=v;store();toast('Guardado','card')})],
 ['Cambiar imagen',()=>picture(p.f,v=>{p.f=v;store();toast('Guardado',faceId(v))})],
 ['Borrar',()=>erase(p,()=>pop())]]))}
const erase=(p,then)=>ask('¿Borrar a '+p.n+'?',()=>{S.contacts.splice(S.contacts.indexOf(p),1);store();then?.();toast('Borrado','trash')})
const PICS=[0,1,2,3,4,5,6,7,'dog','cat','pizza','ball']
function picture(v,done){grid('',12,4,me=>{let r=me>7?4:0;PICS.slice(r,r+8).forEach((f,j)=>{let x=j%4*24,y=(j/4|0)*27;if(j+r===me)rect(x,y,24,27,tint[0]);stamp(faceId(f),x+1,y+3,21)})},i=>done(PICS[i])).i=Math.max(0,PICS.indexOf(v))}
function addContact(num=''){
 editor({title:'Nombre',max:14,ok:'Aceptar',done(n){pop();let go=v=>picture(S.contacts.length%8,f=>{S.contacts.push({n,num:v,f});store();toast('Guardado',faceId(f))});num?go(num):number('Número:','',go)}})
}
function contacts(){shelf([{t:'Buscar',ic:'find',do:()=>people()},{t:'Añadir contacto',ic:'add',do:()=>addContact()},
 {t:'Marcac. rápida',ic:'speed',do:()=>open('Marc. rápida',()=>[2,3,4,5,6,7,8,9].map(k=>({t:k+': '+(S.speed[k]||'(vacía)'),do:()=>people(p=>{pop();S.speed[k]=p.n;store();toast('Tecla '+k+': '+p.n,'speed')})})),{left:'Asignar'})},
 {t:'Borrar contacto',ic:'trash',do:()=>people(p=>erase(p))},{t:'Mi número',ic:'sim',do:()=>reader('Mi número','099 160 0160\n'+S.oper)}])}

/* ---------- Mensajes ---------- */
const CARITAS=[':-)',':-(',';-)',':-D',':-P',':-O','<3','8-)']
function write(text='',to=''){
 const base=stack.length
 editor({text,max:459,menu(s){
  const back=()=>pop(),leave=()=>pop(stack.length-base),go=n=>{leave();send(n,s.txt.trim())}
  open('Opciones',entries([
   ['Enviar',()=>{if(!s.txt.trim()){back();return bad()}to?go(to):open('Enviar a',entries([['Contactos',()=>people(p=>go(p.num))],['Escribir número',()=>number('Número:','',go)]]))}],
   ['Insertar carita',()=>pickOne('Caritas',CARITAS,0,i=>{back();s.put(CARITAS[i])},{left:'Usar'})],
   ['Usar plantilla',()=>pickOne('Plantillas',S.tpl,0,i=>{back();s.put(S.tpl[i])},{left:'Usar'})],
   ['Insertar símbolo',()=>{back();symbols(s.put)}],
   ['Guardar',()=>{S.drafts.unshift({m:s.txt,t:Date.now()});store();leave();toast('Guardado','draft')}],
   ['Borrar texto',()=>{s.txt='';s.at=0;back()}],['Salir',leave]]))
 }})
}
const queue=[] // cosas que pasan más tarde: respuestas, me gusta...
const later=(s,f)=>queue.push({t:T+s,f})
function send(num,m){
 let p=who(num);S.sent.unshift({w:p?.n||num,m,t:Date.now()});S.saldo=Math.max(0,S.saldo-.06);store()
 const s={draw(){paper();center('Enviando',3);center('mensaje',15);let k=s.age*46%76;stamp('env',6+k,33-Math.sin(k/76*Math.PI)*5,14)},tick(){if(s.age>2.1){pop();good();toast('Mensaje enviado','outbox')}},key(){}}
 push(s);if(p)later(9+rnd()*10,()=>receive(p.n,answer(p.n,m)))
}
// Respuesta según lo que se escribe
const TEMAS=[[/hola|buen[oa]s|qu[eé] tal/,['Hola! Qué más?','Holaaa :-)','Hey! Todo bien, y tú?']],[/te (quiero|amo|extra)/,['Yo también! <3','Awww <3','Y eso? jaja yo también']],[/f[uú]tbol|partido|gol|cancha|soccer/,['Sale partido! A las 6?','Yo llevo la pelota','Te voy a ganar 3 a 0']],
 [/comida|comer|hambre|pizza|almuerz|cena/,['Ya me dio hambre :-P','Pizza hoy?','Guárdame un poco!']],[/d[oó]nde/,['Ya voy llegando','En la casa, y tú?']],[/cumple/,['Gracias!! :-D','Te espero con pastel']],[/gracias/,['De nada!','Cuando quieras ;-)']],[/ja(ja)+|je(je)+/,['Jajajaja','XD']],[/tiktok|insta|face|whats|cravis/,['Pásame tu usuario','Ya te sigo!']],[/chao|adi[oó]s|noches/,['Chao! Hablamos','Descansa :-)']],[/\?/,['Sí, creo que sí','Mmm no sé, te aviso','Obvio!']]]
const ESTILO={Abuela:['No entiendo esto del mensaje, llámame','Dios te bendiga'],Jefe:['Ok, recibido.','Lo vemos mañana a primera hora.'],'Mamá':['Ya llegaste?','Abrígate!','Ok. Te guardo comida.'],'Papá':['Ok','Pregúntale a tu mamá'],'Pizzería':['Su pedido va en camino!']}
function answer(n,m){let r=TEMAS.find(([e])=>e.test(m.toLowerCase()));return r&&rnd()<.9?pick(r[1]):pick(ESTILO[n]||['Jaja dale','Ya pues, hablamos luego','Ok! No tengo saldo, llámame','En serio??'])}
function receive(w,m){S.inbox.unshift({w,m,t:Date.now(),nu:true});store();alertTone();idle=0;if(top()!==desk)banner={ic:'env',text:w+': '+m,t:3.4}}
function inbox(){open('Recibidos',()=>S.inbox.map(q=>({t:q.w,ic:q.nu?'env':'read',do(){q.nu=false;store();msg(q,S.inbox)}})),{empty:'Sin mensajes',left:'Leer'})}
function msg(q,box){
 let p=byName(q.w)
 reader(q.w,q.m+'\n'+when(q.t),{left:'Opciones',call:()=>p&&dial(p.num),ls:()=>open('Opciones',entries([...(box===S.inbox&&p?[['Responder',()=>write('',p.num)],['Llamar',()=>dial(p.num)]]:[]),['Reenviar',()=>write(q.m)],['Borrar',()=>{box.splice(box.indexOf(q),1);store();pop(2);toast('Borrado','trash')}]]))})
}
function messages(){shelf([{t:'Crear mensaje',ic:'write',do:()=>write()},{t:'Buzón entrada',ic:'inbox',do:inbox},{t:'Enviados',ic:'outbox',do:()=>open('Enviados',()=>S.sent.map(q=>({t:q.w,do:()=>msg(q,S.sent)})),{left:'Leer',empty:'Sin mensajes'})},
 {t:'Borradores',ic:'draft',do:()=>open('Borradores',()=>S.drafts.map(q=>({t:q.m,do(){S.drafts.splice(S.drafts.indexOf(q),1);store();write(q.m)}})),{left:'Editar',empty:'Sin borradores'})},
 {t:'Plantillas',ic:'tpl',do:()=>open('Plantillas',()=>S.tpl.map((m,i)=>({t:m,do:()=>open('Plantilla',entries([['Usar',()=>{pop();write(m)}],['Editar',()=>{pop();editor({text:m,ok:'Aceptar',done(v){S.tpl[i]=v;store();pop();toast('Guardado','tpl')}})}]]))})))},
 {t:'Borrar msjs.',ic:'trash',do:()=>open('Borrar',entries([['Recibidos','inbox'],['Enviados','sent'],['Borradores','drafts']].map(([t,k])=>[t,()=>ask('¿Borrar '+t.toLowerCase()+'?',()=>{S[k]=[];store();toast('Borrado','trash')})])))}])}

/* ---------- Ajustes ---------- */
const NIVEL=['Apagado','Nivel 1','Nivel 2','Nivel 3','Nivel 4','Nivel 5'],NOSI=['No','Sí']
function tonesOf(p){
 const hear=(a,i,v=p.vol||2)=>a[i]&&sing('bell',a[i][1],{vol:VOL[v]}),o={quit:()=>cut('bell'),mute:true}
 open(p.n,()=>[
  {t:'Tono de llamada',v:(ringset()[p.ring]||RINGS[0])[0],do:()=>pickOne('Tonos',ringset().map(r=>r[0]),p.ring,i=>p.ring=i,{move:i=>hear(ringset(),i),...o})},
  {t:'Volumen',v:NIVEL[p.vol],do:()=>gauge('Volumen',p.vol,5,v=>p.vol=v,v=>v?hear(ringset(),p.ring,v):cut('bell'))},
  {t:'Vibración',v:NOSI[+!!p.vib],do:()=>pickOne('Vibración',NOSI,+!!p.vib,i=>p.vib=i,{move:i=>shake=i?.4:0})},
  {t:'Tono de mensaje',v:ALERTS[p.msg][0],do:()=>pickOne('Mensaje',ALERTS.map(r=>r[0]),p.msg,i=>p.msg=i,{move:i=>hear(ALERTS,i),...o})},
  {t:'Tonos de teclado',v:['Apagado','Bajo','Medio','Alto'][p.keys],do:()=>gauge('Teclado',p.keys,3,v=>p.keys=v)}])
}
function profiles(){open('Perfiles',()=>S.profs.map((p,i)=>({t:p.n,r:i===S.prof?'°':'',do:()=>open(p.n,entries([['Activar',()=>{pop();setProf(i)}],['Personalizar',()=>tonesOf(p)],
 ['Programar',()=>digits('Hasta las',hhmm(new Date(Date.now()+36e5)),isHour,v=>{let d=new Date;d.setHours(+v.slice(0,2),+v.slice(3),0,0);if(d<new Date)d.setDate(d.getDate()+1);pop();setProf(i);S.until=+d;store()})]]))})))}
function palette(){
 let was=[S.hue,S.sat],row=0
 push({draw(){
   paper();head('Colores');for(let x=0;x<88;x++){rect(4+x,17,1,9,`hsl(${x/88*360} ${S.sat}% 55%)`);rect(4+x,35,1,9,`hsl(${S.hue} ${x/88*100}% 55%)`)}
   for(let [x,y,me] of [[S.hue/360,14,!row],[S.sat/100,32,row]]){let k=me?ink:'#8a86a8';x=4+Math.round(x*87);rect(x-2,y,5,1,k);rect(x-1,y+1,3,1,k);rect(x,y+2,1,11,k);rect(x-1,y+13,3,1,k);rect(x-2,y+14,5,1,k)}
   rect(0,50,96,3,tint[0]);soft('Aceptar','Atrás')
  },key(k){
   if(k==='up'||k==='down')row^=1
   else if(k==='ls'){was=[S.hue,S.sat];store();pop();toast('Guardado','disp')}
   else if(k==='rs')pop()
   else{let d=k==='left'?-1:k==='right'?1:0;if(row)S.sat=clamp(S.sat+d*8,0,100);else S.hue=(S.hue+d*12+360)%360;dress()}
  },quit(){[S.hue,S.sat]=was;dress()}})
}
function display(){open('Pantalla',()=>[{t:'Tema',v:THEMES[S.theme],do:()=>pickOne('Temas',THEMES,S.theme,i=>{S.theme=i;dress()},{move:i=>dress(i),quit:()=>dress()})},{t:'Esq. de color',v:'Cambiar',do:palette},
 {t:'Nota de saludo',v:S.hello||'(ninguna)',do:()=>editor({title:'Saludo',text:S.hello,max:44,ok:'Aceptar',menu(s){S.hello=s.txt.trim();store();pop();toast('Guardado','disp')}})},
 {t:'Nombre operador',v:S.oper,do:()=>editor({title:'Operador',text:S.oper,max:12,ok:'Aceptar',mode:2,done(v){S.oper=v;store();pop();toast('Guardado','disp')}})}])}
function clockSet(){open('Hora y fecha',()=>[{t:'Mostrar reloj',v:NOSI[+S.face],do:()=>pickOne('Mostrar reloj',NOSI,+S.face,i=>S.face=!!i)},{t:'Formato',v:S.h24?'24 horas':'12 horas',do:()=>pickOne('Formato',['24 horas','12 horas'],+!S.h24,i=>S.h24=!i)},{t:'Hora actual',v:hour(),do:()=>toast('Se toma de tu computador','clock',2)}])}
function reset(){ask('¿Restaurar los valores de fábrica?',()=>{S=factory();store();dress();home();toast('Restaurado','reset')})}
function settings(){shelf([{t:'Perfiles',ic:'prof',do:profiles},{t:'Tonos',ic:'tones',do:()=>tonesOf(P())},{t:'Pantalla',ic:'disp',do:display},{t:'Hora y fecha',ic:'clockset',do:clockSet},
 {t:'Llamadas',ic:'callset',do:()=>open('Llamadas',()=>[{t:'Probar llamada',v:'Ahora',do:()=>ring()},{t:'Buzón de voz',v:'Escuchar',do:()=>dial('*86')}])},
 {t:'Teléfono',ic:'phone',do:()=>open('Teléfono',()=>[{t:'Volumen de apps',v:NIVEL[S.media],do:()=>gauge('Volumen',S.media,5,v=>{S.media=v;if(deck.music)deck.music.vol=VOL[v]*.8})},{t:'Sonido de juegos',v:NOSI[+sound],do:()=>pickOne('Sonido',NOSI,+sound,i=>{sound=!!i;save()})},{t:'Acerca de',v:'CRAVIS 1600',do:()=>reader('Acerca de','CRAVIS 1600\nPantalla 96 x 68\n65 mil colores')}])},
 {t:'Restaurar',ic:'reset',do:reset}])}

/* ---------- Reloj, alarma y recordatorios ---------- */
function dialFace(x,y,r){
 let d=new Date,ray=(u,a,b,w,col)=>{u=u*2*Math.PI-Math.PI/2;for(let k=a;k<=b;k+=.5)rect(x+Math.cos(u)*k-(w>1?.5:0),y+Math.sin(u)*k-(w>1?.5:0),w,w,col)},m=d.getMinutes()/60
 for(let k=0;k<12;k++)ray(k/12,k%3?r-1:r-4,r,1,ink)
 ray((d.getHours()%12+m)/12,0,r*.5,2,ink);ray(m,0,r*.8,2,ink);ray(d.getSeconds()/60,0,r*.85,1,red)
}
function showClock(talks){
 push({open(){if(talks)sayTime()},quit:hush,key(k){if(k==='ls')sayTime();if(k==='rs')pop()},draw(){
  let d=new Date,r=(s,y,b)=>txt(s,Math.round(74-width(s,b)/2),y,ink,b);paper();dialFace(27,27,24);r(hour(d).replace(/ ?([ap])m/,'$1'),9,1);r(DIAS[d.getDay()],24,0);r(d.getDate()+' '+MESES[d.getMonth()],36,0);soft(talks?'Repetir':'Hablar','Atrás')}})
}
const talkClock=()=>showClock(true),VECES=['Todos los días','Lunes a viernes','Solo una vez']
function setAlarm(v){S.alarm.v=v;S.alarm.on=true;S.alarm.hit='';store();toast('Alarma a las '+v,'alarm')}
function alarmMenu(){let ask_=()=>digits('Hora',S.alarm.v,isHour,setAlarm);open('Alarma',()=>[{t:'Alarma',v:S.alarm.on?'Activada':'Desactivada',do:()=>pickOne('Alarma',['Activada','Desactivada'],+!S.alarm.on,i=>{S.alarm.on=!i;if(!i)ask_()})},{t:'Hora',v:S.alarm.v,do:ask_},{t:'Repetir',v:VECES[S.alarm.days],do:()=>pickOne('Repetir',VECES,S.alarm.days,i=>S.alarm.days=i)}])}
function wake(title,text,ic,again){
 sing('bell','220: 8c7 8c7 8c7 4p 8c7 8c7 8c7 2p',{vol:VOL[Math.max(2,P().vol)],loop:true});idle=0
 const s={raw:true,mute:true,live:true,draw(){paper();center(title,1);stamp(ic,36,14+(T*8%2|0),22);center(text||hour(),40);soft('Parar',again?'Repetir':'')},tick(){shake=.1;if(s.age>40)s.key('ls')},key(k){if(!['ls','rs','ok','end'].includes(k))return;cut('bell');pop();if(k==='rs'&&again)toast('Repite en 5 minutos','alarm',1.2,again)}}
 push(s)
}
const ringAlarm=()=>wake('¡Alarma!','','alarm',()=>later(300,ringAlarm))
function clocks(){shelf([{t:'Reloj',ic:'clock',do:()=>showClock()},{t:'Alarma',ic:'alarm',do:alarmMenu},{t:'Reloj parlante',ic:'speak',do:talkClock},{t:'Ajustes de hora',ic:'clockset',do:clockSet}])}
function memos(){open('Recordatorios',()=>[{t:'Añadir nuevo',do:addMemo},...S.memos.map(m=>({t:m.m,do:()=>open('Opciones',entries([['Ver',()=>reader('Recordatorio',m.m+'\n'+when(m.t))],['Borrar',()=>{S.memos.splice(S.memos.indexOf(m),1);store();pop();toast('Borrado','trash')}]]))}))])}
function addMemo(){editor({title:'Asunto',max:35,ok:'Aceptar',done(m){pop();pickOne('¿Cuándo?',['Hoy','Mañana','Pasado mañana','En una semana'],0,i=>digits('Hora',hhmm(new Date(Date.now()+6e5)),isHour,v=>{let d=new Date;d.setDate(d.getDate()+[0,1,2,7][i]);d.setHours(+v.slice(0,2),+v.slice(3),0,0);S.memos.push({m,t:+d});store();toast('Guardado','memo')}))}})}

/* ---------- Extras ---------- */
function calculator(){
 const show=v=>{if(!isFinite(v))return 'Error';let q=String(+v.toPrecision(9));return q.length>11?v.toExponential(4).replace('e','E'):q}
 const s={raw:true,type:true,a:null,op:'',b:'0',fresh:true,
  run(){if(s.op&&s.a!==null){let x=s.a,y=+s.b;s.b=show(s.op==='+'?x+y:s.op==='-'?x-y:s.op==='×'?x*y:x/y);s.op='';s.a=null;s.fresh=true}},
  set(o){if(s.op&&!s.fresh)s.run();if(s.b==='Error')s.b='0';s.a=+s.b;s.op=o;s.fresh=true},
  digit(q){if(s.fresh){s.b=q==='.'?'0.':q;s.fresh=false}else if(q==='.'?!s.b.includes('.'):s.b.length<10)s.b=s.b==='0'&&q!=='.'?q:s.b+q},
  draw(){paper();head('Calculadora');if(s.a!==null)txt(show(s.a),92-width(show(s.a)),12,dim);if(s.op)txt2(s.op,3,24,tint[1]);width2(s.b)<=76?txt2(s.b,92-width2(s.b),26,ink):txt(s.b,92-width(s.b,1),32,ink,1);soft('Opciones','Borrar')},
  key(k){
   k={'c:*':'×','c:x':'×','c:/':'÷','c:,':'.'}[k]||k.replace('c:','')
   if(/^[\d.]$/.test(k))s.digit(k)
   else if(k==='#')s.digit('.')
   else if('+-×÷'.includes(k))s.set(k)
   else if(k==='*'||ARROWS.includes(k))s.set(s.op&&s.fresh?{'+':'-','-':'×','×':'÷','÷':'+'}[s.op]:'+')
   else if(k==='ok'||k==='=')s.run()
   else if(k==='rs'){if(!s.fresh&&s.b.length>1)s.b=s.b.slice(0,-1);else if(s.b!=='0'){s.b='0';s.fresh=true}else if(s.a!==null){s.a=null;s.op=''}else pop()}
   else if(k==='ls')open('Opciones',entries([['Igual',()=>s.run()],['Sumar',()=>s.set('+')],['Restar',()=>s.set('-')],['Multiplicar',()=>s.set('×')],['Dividir',()=>s.set('÷')],['Cambiar signo',()=>s.b=show(-s.b)],['Raíz',()=>{s.b=show(Math.sqrt(+s.b));s.fresh=true}],['Salir',()=>pop()]].map(([t,f])=>[t,()=>{pop();f()}])))
  },hold(k){if(k==='rs'){s.a=null;s.op='';s.b='0';s.fresh=true}}}
 push(s)
}
const UNITS={Longitud:[['pulgada','cm',2.54],['pie','m',.3048],['yarda','m',.9144],['milla','km',1.60934]],Peso:[['libra','kg',.453592],['onza','g',28.3495],['quintal','kg',45.3592]],Volumen:[['galón','litro',3.78541],['onza','ml',29.5735]],Temperatura:[['°F','°C',0]],Velocidad:[['mph','km/h',1.60934],['nudo','km/h',1.852]]}
function converter(){open('Conversor',Object.keys(UNITS).map(t=>({t,do:()=>open(t,UNITS[t].flatMap(([a,b,k])=>[[a,b,k,1],[b,a,k,0]]).map(([a,b,k,f])=>({t:a+' a '+b,do:()=>number(a,'',v=>reader(t,v+' '+a+' =\n'+ +(k?(f?v*k:v/k):f?(v-32)/1.8:v*1.8+32).toFixed(4)+' '+b),{dec:true})})))})))}
let timer=0,watch={on:false,t:0,laps:[]}
function countdown(){
 if(timer<=0)return digits('Min:seg','05:00',v=>+v.slice(3)<60&&v!=='00:00',v=>{timer=+v.slice(0,2)*60+ +v.slice(3);countdown()})
 push({draw(){paper();head('Temporizador');let q=mmss(Math.ceil(timer));txt2(q,Math.round((96-width2(q,1))/2),21,ink,1);soft('Parar','Atrás')},key(k){if(k==='ls'){timer=0;toast('Detenido','timer')}else if(k==='rs')pop()},tick(){if(timer<=0)pop()}})
}
const tenths=v=>mmss(v)+'.'+(v*10%10|0)
function stopwatch(){push({draw(){paper();head('Cronómetro',watch.laps.length||'');let q=mmss(watch.t),w=width2(q,1);txt2(q,12,14,ink,1);txt('.'+(watch.t*10%10|0),14+w,23,ink,1);if(watch.laps[0])center('Vuelta '+watch.laps.length+': '+watch.laps[0],40,dim,0);soft(watch.on?'Parar':watch.t?'Seguir':'Iniciar',watch.on?'Vuelta':watch.t?'A cero':'Atrás')},
 key(k){if(k==='ls')watch.on=!watch.on;else if(k==='rs'){if(watch.on)watch.laps.unshift(tenths(watch.t));else if(watch.t)watch={on:false,t:0,laps:[]};else pop()}}})}
// Compositor de la época: 1 a 7 notas, 8 y 9 duración, # sostenido, * octava, 0 silencio
function composer(){
 let a=(S.mytone.split(':')[1]||'').trim().split(/\s+/).filter(Boolean),len=4,oct=5
 const song=()=>'140: '+a.join(' ')+' 4p',hear=()=>{if(a.length)sing('bell','140: '+a[a.length-1],{vol:VOL[S.media]})},fix=f=>{if(a.length){a.push(f(a.pop().match(/^(\d+)([a-g]#?|p)(\d?)$/)));hear()}}
 const s={raw:true,mute:true,quit:()=>cut('bell'),draw(){paper();head('Compositor',a.length||'');wrap(a.map(n=>n.replace('p','-')).join(' ')+(T%1<.6?'_':''),90).slice(-3).forEach((l,i)=>txt(l,2,13+i*13,ink,1));if(!a.length)txt('1 a 7: do a si',2,26,dim);soft('Opciones',a.length?'Borrar':'Atrás')},
  key(k){
   if(/^[1-7]$/.test(k)){if(a.length<60){a.push(len+'cdefgab'[k-1]+oct);hear()}else bad()}
   else if(k==='0')a.push(len+'p');else if(k==='8'||k==='9'){len=clamp(k==='8'?len*2:len/2,1,32);fix(m=>len+m[2]+m[3])}
   else if(k==='#')fix(m=>m[1]+(m[2][1]?m[2][0]:'cdfga'.includes(m[2])?m[2]+'#':m[2])+m[3]);else if(k==='*'){oct=oct>6?4:oct+1;fix(m=>m[1]+m[2]+(m[3]&&oct))}
   else if(k==='rs'){if(a.length)a.pop();else pop()}
   else if(k==='ls'||k==='ok')open('Opciones',entries([['Reproducir',()=>{pop();if(a.length)sing('bell',song(),{vol:VOL[S.media||2]})}],['Guardar tono',()=>{if(!a.length)return bad();S.mytone=song();P().ring=RINGS.length;store();pop(2);toast('Mi tono activado','note')}],['Borrar todo',()=>{a=[];pop()}],['Ayuda',()=>reader('Ayuda','1-7: notas\n8 y 9: duración\n#: sostenido\n*: octava\n0: silencio')],['Salir',()=>pop(2)]]))
  }}
 push(s)
}
// Demostración: el teléfono se maneja solo hasta que se pulsa una tecla
function runDemo(){home();S.inbox.forEach(m=>m.nu=false);S.calls.forEach(q=>delete q.nu);demo={t:1,k:'ls right right right right right right ls wait right wait right wait rs right right ls wait ls wait wait wait down wait wait wait rs right ls wait wait down wait rs right right right right ls wait ls wait wait wait rs rs rs'.split(' ')}}
function extras(){shelf([{t:'Compositor',ic:'note',do:composer},{t:'Calculadora',ic:'calc',do:calculator},{t:'Conversor',ic:'conv',do:converter},{t:'Temporizador',ic:'timer',do:countdown},{t:'Cronómetro',ic:'watch',do:stopwatch},{t:'Reloj parlante',ic:'speak',do:talkClock},{t:'Demostración',ic:'demo',do:runDemo}])}
