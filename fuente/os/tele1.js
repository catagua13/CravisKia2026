
const phone=(()=>{
const pad2=n=>String(n).padStart(2,'0'),pick=a=>a[Math.floor(rnd()*a.length)]
const DIAS=['dom','lun','mar','mié','jue','vie','sáb'],MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']

/* ---------- Memoria del teléfono ---------- */
const factory=()=>({
 contacts:[
  {n:'Abuela',num:'099 412 7730',f:2},{n:'Andrea',num:'098 550 1164',f:4},{n:'Carlos',num:'099 871 2045',f:3},{n:'Jefe',num:'02 255 0190',f:6},
  {n:'Mamá',num:'099 304 6612',f:0},{n:'Papá',num:'099 304 6613',f:1},{n:'Pizzería',num:'02 244 7474',f:'pizza'},{n:'Primo Leo',num:'098 713 9928',f:5}],
 inbox:[
  {w:'Mamá',m:'Ya está la comida. Trae pan. Y contesta, que para eso te compré el celular!',t:Date.now()-36e5,nu:true},
  {w:'Carlos',m:'Juega el Snake y hacemos competencia. Voy por 312 jaja',t:Date.now()-9e6,nu:true},
  {w:'CRAVIS',m:'Bienvenido a CRAVIS! Tu saldo es $3.20. Marca *611# para consultarlo.',t:Date.now()-864e5}],
 sent:[],drafts:[],tpl:['Estoy en una reunión, te llamo luego.','Ya voy saliendo!','No tengo saldo, llámame.','Feliz cumpleaños!','Te quiero mucho','¿Dónde estás?'],
 calls:[{w:'Papá',num:'099 304 6613',k:'lost',t:Date.now()-72e5}],talk:0,saldo:3.2,speed:{2:'Mamá',3:'Papá',4:'Carlos'},
 alarm:{on:false,v:'07:00',days:0},memos:[],prof:0,until:0,
 profs:[['General',0,3,1,0,2],['Silencio',0,0,0,0,0],['Discreto',9,1,1,2,0],['Exterior',1,5,1,1,3],['Mi estilo 1',8,4,1,3,2],['Mi estilo 2',5,3,0,0,1]].map(([n,ring,vol,vib,msg,keys])=>({n,ring,vol,vib,msg,keys})),
 theme:0,hue:351,sat:68,h24:true,face:true,hello:'',oper:'CRAVIS',media:3,mytone:'',
 worm:{lv:3,maze:1},roll:0,best:{worm:0,roll:0,bote:0,carrom:0,criquet:0,generala:0,mayor:0,trivia:0},boteMax:0,like:{},follow:{},posts:[],fotos:[],chat:{}})
let S=factory()
try{Object.assign(S,JSON.parse(localStorage.cravis1600))}catch{}
function store(){try{localStorage.cravis1600=JSON.stringify(S)}catch{}}
const plain=n=>String(n).replace(/[^\d*#+]/g,''),who=num=>S.contacts.find(p=>plain(p.num)===plain(num)),byName=n=>S.contacts.find(p=>p.n===n)
const P=()=>S.profs[S.prof],sorted=()=>S.contacts.sort((a,b)=>a.n.localeCompare(b.n,'es'))
const hhmm=d=>pad2(d.getHours())+':'+pad2(d.getMinutes()),mmss=s=>pad2(s/60|0)+':'+pad2(s%60|0)
const hour=(d=new Date)=>S.h24?hhmm(d):(d.getHours()%12||12)+':'+pad2(d.getMinutes())+(d.getHours()<12?' am':' pm')
const day=(d=new Date)=>DIAS[d.getDay()]+' '+d.getDate()+' '+MESES[d.getMonth()]
const when=t=>{let d=new Date(t);return d.toDateString()===new Date().toDateString()?hour(d):day(d)+' '+hour(d)}

/* ---------- Sonidos del teléfono ---------- */
const ringset=()=>S.mytone?[...RINGS,['Mi tono',S.mytone]]:RINGS
const VOL=[0,.008,.018,.034,.055,.085]
function click(k){
 let v=[0,.006,.014,.028][P().keys],s=top();if(!v||!s||s.mute)return
 if(s.dtmf&&/^[\d*#]$/.test(k)){let i='123456789*0#'.indexOf(k);tone([697,770,852,941][i/3|0],.09,0,v,'sine');tone([1209,1336,1477][i%3],.09,0,v,'sine')}
 else tone(1650,.025,0,v)
}
function alertTone(){let p=P();if(p.vol)sing('bell',ALERTS[p.msg][1],{vol:VOL[p.vol]});if(p.vib)shake=.35}
const bad=()=>{if(P().vol)tone(220,.18,0,VOL[2])},good=()=>{if(P().vol){tone(880,.07,0,VOL[2]);tone(1320,.1,.08,VOL[2])}}
function say(text,pitch=1){
 if(!S.media)return
 try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text),v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('es'));u.lang='es-ES';u.voice=v.find(v=>v.localService)||v[0]||null;u.rate=.95;u.pitch=pitch;u.volume=S.media/5;speechSynthesis.speak(u)}catch{}
}
const hush=()=>{try{speechSynthesis.cancel()}catch{}}
function sayTime(){let d=new Date,h=d.getHours()%12||12,m=d.getMinutes();say((h===1?'Es la una':'Son las '+h)+(m?' y '+m:' en punto')+(d.getHours()<12?' de la mañana':d.getHours()<19?' de la tarde':' de la noche'),1.1)}

/* ---------- Pila de pantallas ---------- */
let stack=[],power='off',age=0,T=0,idle=0,shake=0,locked=false,demo=null,url=''
const top=()=>stack[stack.length-1]
function push(s){s.age=s.still=0;stack.push(s);s.open?.();return s}
function pop(n=1){while(n-->0&&stack.length>1)stack.pop().quit?.();top().still=0;top().back?.()}
function until(s){while(stack.length>1&&top()!==s)stack.pop().quit?.();top().still=0}
function home(){until(stack[0]);cut('bell');hush()}
const NAV={2:'up',8:'down',4:'left',6:'right',5:'ls',ok:'ls'},ARROWS=['up','down','left','right']

/* ---------- Piezas de interfaz ---------- */
// Texto en un ancho fijo: negrita si cabe; si no, normal; si tampoco, se recorta o se desliza
function line(s,x,y,w,col=ink,slide=false,b=1){
 s=String(s);if(b&&width(s,1)>w)b=0
 let over=width(s,b)-w;if(over<=0)return txt(s,x,y,col,b)
 if(!slide){while(s&&width(s+'..',b)>w)s=s.slice(0,-1);return txt(s+'..',x,y,col,b)}
 let k=clamp((top().still*24)%(over+60)-24,0,over);c.save();c.beginPath();c.rect(x,y,w,13);c.clip();txt(s,x-Math.round(k),y,col,b);c.restore()
}
function center(s,y,col=ink,b=1){if(b&&width(s,1)>94)b=0;width(s,b)>94?line(s,1,y,94,col,true,0):mid(s,y,col,b)}
function wrap(s,w=92,b=1){
 let out=[]
 for(let part of String(s).split('\n')){
  let l=''
  for(let q of part.split(' ')){
   while(width(q,b)>w){let i=q.length-1;while(width(q.slice(0,i),b)>w)i--;if(l){out.push(l);l=''}out.push(q.slice(0,i));q=q.slice(i)}
   let n=l?l+' '+q:q;if(width(n,b)>w){out.push(l);l=q}else l=n
  }
  out.push(l)
 }
 return out
}
function scroller(i,n,seen=3){if(n<=seen)return;rect(94,13,2,39,'#c9c6dc');rect(94,13+Math.round(i*29/Math.max(1,n-seen)),2,10,'#5b5f95')}
const dim='#4a4668'
// Lista de texto con franja de color. Si la opción trae `v`, ocupa la pantalla y muestra su valor, como en los ajustes del 1600.
function list(title,items,o={}){
 const s={i:o.i||0,letters:o.letters,type:o.letters,mute:o.mute,quit:o.quit,
  get(){let a=typeof items==='function'?items():items;s.i=clamp(s.i,0,Math.max(0,a.length-1));return a},
  draw(){
   let a=s.get(),n=a.length,it=a[s.i];paper();head(title,n?s.i+1:'')
   if(!n)center(o.empty||'(vacío)',26)
   else if('v' in it){line(it.t,3,15,88,ink,true);line(it.v,Math.max(4,92-width(it.v)),37,88,dim,true,0);scroller(s.i,n,1)}
   else{
    let t0=clamp(s.i-1,0,Math.max(0,n-3)),R=n>3?92:95
    a.slice(t0,t0+3).forEach((q,j)=>{
     let y=13+j*13,me=t0+j===s.i,x=q.ic?17:2,r=q.r??''
     if(me)shade(y,13,tint,0,n>3?93:96);if(q.ic)stamp(q.ic,3,y+1,11)
     line(q.t,x,y,R-x-(r?width(r)+4:0),me?white:ink,me);if(r)txt(r,R-width(r),y,me?white:dim)
    });scroller(t0,n)
   }
   soft(n?o.left||'Selecc.':'','Atrás')
  },
  key(k){
   let a=s.get(),n=a.length
   if(k==='up'||k==='down'){if(n){s.i=(s.i+(k==='up'?n-1:1))%n;s.still=0;o.move?.(s.i)}}
   else if(k==='ls'){if(n)a[s.i].do?.(s.i)}
   else if(k==='rs')pop()
   else if(k==='call')a[s.i]?.call?.()
  }}
 return s
}
// Carrusel: icono elegido grande a la izquierda y los dos siguientes en la burbuja
function carousel(items,root){
 const n=items.length,s={i:0,
  draw(){
   let it=items[s.i];paper();center(it.t,8);if(it.big)c.drawImage(it.big,10,27);else stamp(it.ic,13,28,23)
   c.globalAlpha=skin?.85:1
   for(let y=28;y<52;y++){let x=62-Math.round(Math.sqrt(144-(y-39.5)**2)),m=(a,b)=>Math.round(a+(b-a)*(y-28)/23);rect(x,y,96-x,1,`rgb(${m(98,190)},${m(104,178)},${m(158,208)})`)}
   c.globalAlpha=1
   for(let j of [1,2])if(n>j){let q=items[(s.i+j)%n],x=j>1?73:54;q.small?c.drawImage(q.small,x,33):stamp(q.ic,x,33,14)}
   if(T%1<.6)c.drawImage(play,90,37);soft('Selecc.',root?'Salir':'Atrás')
  },
  key(k){
   if(k==='left'||k==='up'){s.i=(s.i+n-1)%n;s.still=0}
   else if(k==='right'||k==='down'){s.i=(s.i+1)%n;s.still=0}
   else if(k==='ls')items[s.i].do();else if(k==='rs')pop()
   else if(k==='*'&&root&&s.age<4)lock()
  }}
 return s
}
const open=(title,items,o)=>push(list(title,items,o)),shelf=(items,root)=>push(carousel(items,root))
const entries=a=>a.map(([t,f])=>({t,do:f}))
// Aviso breve con icono
function toast(text,ic='',time=1.5,then){
 let l=wrap(text,90),s={draw(){paper();if(ic)stamp(ic,37,5,22);l.slice(0,4).forEach((q,i)=>center(q,(ic?31:28-l.length*6)+i*12))},
  tick(){if(s.age>time){pop();then?.()}},key(){s.age=99}}
 return push(s)
}
function ask(text,yes,a='Sí',b='No'){push({draw(){paper();wrap(text,90).slice(0,4).forEach((q,i,l)=>center(q,27-l.length*6+i*12));soft(a,b)},key(k){if(k==='ls'){pop();yes()}else if(k==='rs')pop()}})}
// Texto con desplazamiento
function reader(title,text,o={}){
 let l=wrap(text,90),n=title?3:4,s={i:0,
  draw(){paper();if(title)head(title);l.slice(s.i,s.i+n).forEach((q,i)=>txt(q,2,(title?13:2)+i*13,ink,1));scroller(s.i,l.length,n);soft(o.left||'','Atrás')},
  key(k){if(k==='up')s.i=Math.max(0,s.i-1);else if(k==='down')s.i=clamp(s.i+1,0,Math.max(0,l.length-n));else if(k==='ls')o.ls?.();else if(k==='rs')pop();else if(k==='call')o.call?.()}}
 return push(s)
}
// Editor con pulsación múltiple, como en el teclado real. El teclado del PC escribe directamente.
const TAP={1:".,?!1'-()@/:",2:'abc2á',3:'def3é',4:'ghi4í',5:'jkl5',6:'mno6ñó',7:'pqrs7',8:'tuv8úü',9:'wxyz9',0:' 0'},SIGNS='.,?!¿¡\'"-()@/:;_#*+%$=<>°♥♪~',CUR='\u0001'
const pencil=art(['.......kk','......kok','.....kook','....kook','...kook','..kook','.kook','.kkk','k'],{k:ink,o:'#f2a531'})
function editor(o={}){
 const max=o.max||160,s={raw:true,type:true,txt:o.text||'',at:(o.text||'').length,mode:o.mode??1,tap:null,
  put(q){if(s.txt.length+q.length>max)return bad();s.txt=s.txt.slice(0,s.at)+q+s.txt.slice(s.at);s.at+=q.length},
  del(){if(s.at){s.txt=s.txt.slice(0,s.at-1)+s.txt.slice(s.at);s.at--}},
  auto:q=>s.mode===2||s.mode===1&&/(^|[.!?])\s*$/.test(s.txt.slice(0,s.at))?q.toUpperCase():q,
  draw(){
   paper();bar(0,12,['#a9addb','#dcdaee','#f7f4f8']);c.drawImage(pencil,1,1);txt(['abc','Abc','ABC','123'][s.mode],13,0,ink);let n=String(max-s.txt.length);txt(n,95-width(n),0,ink)
   if(o.title)line(o.title,36,0,54-width(n),dim,false,0)
   let l=wrap(s.txt.slice(0,s.at)+CUR+s.txt.slice(s.at),90),r=Math.max(0,l.findIndex(q=>q.includes(CUR))),t0=clamp(r-1,0,Math.max(0,l.length-3))
   l.slice(t0,t0+3).forEach((q,i)=>{let [m,w]=q.split(CUR);txt(m,2,13+i*13,ink,1);if(w!==undefined){let x=3+(m?width(m,1):0);if(T%1<.6)rect(x,14+i*13,1,11,tint[0]);txt(w,x+2,13+i*13,ink,1)}})
   scroller(t0,l.length);soft(o.ok||'Opciones',s.txt?'Borrar':'Atrás')
  },
  tick(d){if(s.tap&&(s.tap.t-=d)<0)s.tap=null},
  key(k){
   if(k.startsWith('c:')){s.tap=null;return s.put(k.slice(2))}
   if(TAP[k]){
    if(s.mode===3)return s.put(k)
    let a=TAP[k];if(s.tap?.k===k){s.del();s.tap.n=(s.tap.n+1)%a.length}else s.tap={k,n:0}
    s.tap.t=.9;return s.put(s.auto(a[s.tap.n]))
   }
   s.tap=null
   if(k==='#')s.mode=(s.mode+1)%4
   else if(k==='*')symbols(s.put)
   else if(k==='left'||k==='up')s.at=Math.max(0,s.at-(k==='up'?12:1))
   else if(k==='right'||k==='down')s.at=Math.min(s.txt.length,s.at+(k==='down'?12:1))
   else if(k==='rs'){if(s.txt)s.del();else pop()}
   else if(k==='ls'||k==='ok'){if(o.menu)o.menu(s);else if(s.txt.trim())o.done(s.txt.trim());else bad()}
  },
  hold(k){if(k==='rs'){s.txt='';s.at=0}else if(/^\d$/.test(k)&&s.mode!==3){s.del();s.tap=null;s.put(k)}}}
 return push(s)
}
function grid(title,n,cols,cell,use){
 const s={i:0,draw(){paper();if(title)head(title);cell(s.i);soft('Usar','Atrás')},key(k){if(k==='rs')pop();else if(k==='ls'){pop();use(s.i)}else s.i=(s.i+({left:-1,right:1,up:-cols,down:cols}[k]||0)+n)%n}}
 return push(s)
}
const symbols=done=>grid('Símbolos',SIGNS.length,9,me=>[...SIGNS].forEach((q,i)=>{let x=2+i%9*10.3,y=13+(i/9|0)*13;if(i===me)rect(x-1,y,10,13,tint[0]);txt(q,Math.round(x+4-width(q)/2),y,i===me?white:ink)}),i=>done(SIGNS[i]))
// Cifras con formato: hora, minutos
function digits(title,val,ok,done){
 let a=[...val],slots=a.map((q,i)=>/\d/.test(q)?i:-1).filter(i=>i>=0),i=0,move=n=>i=(i+n+slots.length)%slots.length
 push({raw:true,type:true,
  draw(){paper();head(title);let x=Math.round((96-width2(a.join(''),1))/2)-2;a.forEach((q,j)=>{let v=width2(q,1)+3,me=j===slots[i];if(me)rect(x-2,20,v+1,24,tint[0]);txt2(q,x,20,me?white:ink,1);x+=v});soft('Aceptar','Atrás')},
  key(k){
   k=k.replace('c:','')
   if(/^\d$/.test(k)){a[slots[i]]=k;if(i<slots.length-1)i++}
   else if(k==='left')move(-1);else if(k==='right')move(1)
   else if(k==='up'||k==='down'){let n=10;do a[slots[i]]=String((+a[slots[i]]+(k==='up'?1:9))%10);while(--n&&!ok(a.join('')))}
   else if(k==='rs')pop()
   else if(k==='ls'||k==='ok'){let v=a.join('');if(ok(v)){pop();done(v)}else{bad();toast('Valor no válido','',1)}}
  }})
}
const isHour=v=>+v.slice(0,2)<24&&+v.slice(3)<60
// Escritura de un número suelto
function number(title,v,done,o={}){
 const s={raw:true,dtmf:!o.dec,type:o.dec,n:v||'',
  draw(){paper();head(o.dec?'Cantidad':'Teléfono');line(title,2,13,92,o.dec?dim:ink,false,1);let q=s.n;if(o.dec)txt2(q||'0',92-width2(q||'0'),27,ink);else{while(width(q,1)>90)q=q.slice(1);txt(q,93-width(q,1),34,ink,1)}soft('Aceptar',s.n?'Borrar':'Atrás')},
  key(k){
   k=k.replace('c:','').replace(',','.')
   if(k==='rs'){if(s.n)s.n=s.n.slice(0,-1);else pop()}
   else if(k==='ls'||k==='ok'){if(o.dec?s.n&&isFinite(+s.n):s.n){pop();done(o.dec?+s.n:s.n)}else bad()}
   else if(o.dec){if(/^\d$/.test(k)){if(s.n.length<7)s.n+=k}else if(k==='#'||k==='.'){if(!s.n.includes('.'))s.n+=s.n?'.':'0.'}else if(k==='*'||k==='-')s.n=s.n[0]==='-'?s.n.slice(1):'-'+s.n}
   else if(/^[\d*#+]$/.test(k)&&s.n.length<20)s.n+=k
  },
  hold(k){if(k==='rs')s.n='';else if(k==='0'&&!o.dec)s.n=s.n.slice(0,-1)+'+'}}
 push(s)
}
function gauge(title,val,max,done,hear){
 const s={v:val,mute:!!hear,draw(){paper();head(title);for(let i=1;i<=max;i++){let h=6+i*30/max;rect(49-max*6+(i-1)*12,50-h,9,h,i<=s.v?tint[0]:'#c9c6dc')}if(!s.v)center('Apagado',18);soft('Aceptar','Atrás')},
  key(k){
   if(k==='rs')pop();else if(k==='ls'){pop();done(s.v);store()}
   else{s.v=clamp(s.v+(k==='up'||k==='right'?1:k==='down'||k==='left'?-1:0),0,max);hear?.(s.v)}
  },quit:()=>hear&&cut('bell')}
 push(s)
}
const pickOne=(title,names,i,done,o={})=>open(title,names.map((t,j)=>({t,do(){pop();done(j);store()}})),{i,left:'Aceptar',...o})

/* ---------- Temas de pantalla ---------- */
const THEMES=['CRAVIS','Helecho','Mar','Pétalos','Atardecer','Cancha','Ciudad','Corazones','Nubes','Arena','Píxeles','Nieve'],skins={}
function paintTheme(i){
 if(!i)return null;if(skins[i])return skins[i]
 let a=sheet(96,68),was=c;c=a.getContext('2d')
 const h=(x,y)=>{let v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v)},each=f=>{for(let y=0;y<68;y++)for(let x=0;x<96;x++)rect(x,y,1,1,f(x,y))}
 const mix=(p,q,k)=>`rgb(${p.map((v,j)=>Math.round(v+(q[j]-v)*clamp(k,0,1)))})`,dot=(x,y,r,col)=>{for(let v=Math.floor(-r);v<=r;v++){let w=Math.sqrt(Math.max(0,r*r-v*v));rect(x-w,y+v,Math.round(w*2)||1,1,col)}}
 ;[0,
  ()=>each((x,y)=>mix([214,217,190],[170,178,142],.75*(.5+.5*Math.sin(Math.hypot(x-100,y-76)*.9+Math.sin(Math.atan2(y-76,x-100)*26)*1.6)))),
  ()=>each((x,y)=>mix([214,240,252],[122,188,226],(.5+.5*Math.sin(x*.12+y*.5+Math.sin(x*.07+y*.1)*3))*.6+y/200)),
  ()=>{each((x,y)=>mix([252,238,244],[240,208,226],y/68));for(let k=0;k<15;k++){let x=h(k,1)*96,y=h(k,2)*68,r=3+h(k,3)*5;for(let p=0;p<5;p++){let u=p*1.257+k;dot(x+Math.cos(u)*r,y+Math.sin(u)*r,r*.6,k&1?'#f4b3cc':'#ebcbec')}dot(x,y,r*.45,'#f8dc7a')}},
  ()=>{each((x,y)=>mix([255,230,165],[246,160,146],y/50));dot(66,34,11,'#fff3c9');for(let x=0;x<96;x++){let t0=46+Math.round(Math.sin(x*.09)*4+Math.sin(x*.21)*2);rect(x,t0,1,68-t0,'#c48cab')}},
  ()=>{for(let k=0;k<6;k++)rect(k*16,0,16,68,k&1?'#bfd196':'#b0c484');rect(0,34,96,1,'#eef2d8');for(let k=0;k<90;k++)rect(48+Math.cos(k/14.3)*15,34+Math.sin(k/14.3)*15,1,1,'#eef2d8')},
  ()=>{each((x,y)=>mix([196,212,242],[244,218,226],y/60));for(let k=0;k<13;k++){let y0=44-h(k,5)*26;rect(k*8-2,y0,8,68-y0,k&1?'#a9b3d8':'#98a3cd');for(let y=y0+2;y<66;y+=4)for(let x=0;x<3;x++)if(h(k*9+x,y)>.45)rect(k*8-1+x*2,y,1,2,'#fdf0b5')}},
  ()=>{rect(0,0,96,68,'#fde9ec');for(let y=0;y<6;y++)for(let x=0;x<8;x++)txt('♥',x*14+(y&1)*7-4,y*12-2,(x+y)%3?'#f8ccd5':'#f2aab9')},
  ()=>{each((x,y)=>mix([150,204,242],[222,241,252],y/60));for(let k=0;k<7;k++){let x=h(k,8)*96,y=8+h(k,9)*50;for(let p=0;p<4;p++)dot(x+p*5,y-p%2*2,p%3?5:3,white)}},
  ()=>each((x,y)=>mix([245,232,200],[222,200,160],.5+.5*Math.sin(y*.7+Math.sin(x*.08)*4+x*.05))),
  ()=>{for(let y=0;y<17;y++)for(let x=0;x<24;x++)rect(x*4,y*4,4,4,mix([234,242,224],[188,214,188],h(x,y)))},
  ()=>{each((x,y)=>mix([184,210,238],[240,246,252],y/68));for(let k=0;k<70;k++){let r=h(k,6)>.7?2:1;rect(h(k,3)*96,h(k,4)*68,r,r,white)}for(let k=0;k<4;k++)for(let r=0;r<14;r++)rect(12+k*25-r/2,40+k%2*5+r,r,1,'#8fb4ac')}][i]()
 c=was;return skins[i]=a
}
function dress(i=S.theme,hue=S.hue,sat=S.sat){skin=paintTheme(i);tint=[`hsl(${hue} ${sat}% 58%)`,`hsl(${hue} ${sat}% 45%)`]}
