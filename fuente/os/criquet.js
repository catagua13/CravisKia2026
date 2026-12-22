
/* ================= CRÍQUET (versión propia del CRAVIS) =================
   Bateas en una copa de tres rondas: alcanza la meta antes de gastar las 12 bolas o perder 3 bateadores.
   Vista de la pista para batear y vista del campo para seguir la pelota. */
const CQ={rivales:['Halcones','Tigres','Cóndores'],metas:[20,28,36],bolas:12,wk:3,cx:48,cy:34,R:29,y0:9,y1:58,bat:53}
const cqSnd={bate:PIT.toque,borde:PIT.toque,seis:PIT.gran,cuatro:PIT.bien,fuera:PIT.mal,bolo:PIT.mal,ronda:PIT.gran,lanza:PIT.nada,falla:PIT.nada,carrera:PIT.nada,punto:PIT.nada} // pocos pitidos secos
// Fildeadores: ángulo (0 = derecha, -90 = hacia el lanzador) y distancia al bateador; los dos últimos son el lanzador y el portero
const CQ_CAMPO=[[-90,26],[-55,24],[-125,24],[-15,20],[-165,20],[25,22],[155,22],[-90,11],[90,5]]
// 5 batea por el suelo, 2 por el aire y 8 defiende; 4 y 6 mueven al bateador en la línea. La dirección sale del momento del golpe
const CQ_TIRO={5:'r',ok:'r',2:'a',up:'a',8:'d',down:'d',0:'d'},CQ_PASO={4:-1,left:-1,6:1,right:1}
let criq=null
function criqNew(){criq={r:0,total:0};cqRonda(0);criqPlay()}
function cqRonda(r){
 const g=criq
 Object.assign(g,{r,meta:CQ.metas[r],runs:0,wk:0,n:0,hist:[],fase:'intro',t:2.6,b:null,c:null,vista:'bate',msg:'',mt:0,bolo:false})
 g.campo=CQ_CAMPO.map(([a,d],i)=>{const q=i>6?a:a+(rnd()-.5)*24,e=i>6?d:d+(rnd()-.5)*5;return {x:CQ.cx+Math.cos(q*Math.PI/180)*e,y:CQ.cy+Math.sin(q*Math.PI/180)*e}})
}
function cqBola(g){
 const D=[.95,.83,.72][g.r]-rnd()*.14
 g.b={D,L:(rnd()*2-1)*(rnd()<.5?2.5:5.5),bote:.5+rnd()*.3,t:-.9,sw:null,swt:9,done:false,lanzada:false};g.pos=0
 g.fase='lanza';g.vista='bate';g.c=null;g.bolo=false
}
const cqTb=b=>b.D*(CQ.bat-CQ.y0)/(CQ.y1-CQ.y0) // cuándo llega la pelota al bate
const cqLejos=g=>Math.abs(g.b.L*.9-g.pos)>4 // la pelota pasa fuera del alcance del bate
function cqGolpe(g,tipo,dt){
 const a=Math.abs(dt),b=g.b
 if(cqLejos(g)){b.miss=true;g.msg='No llegas';g.mt=.7;cqSnd.falla();return}
 if(tipo==='d'){if(a<=.16){b.done=true;cqSnd.bate(.5);return cqFin(g,0,'Defensa',false)}b.miss=true;cqSnd.falla();return}
 if(a>.14){b.miss=true;cqSnd.falla();return}
 if(a>.09){
  cqSnd.borde();b.done=true
  if(rnd()<.35)return cqFin(g,0,'¡Atrapado!',true)
  const n=rnd()<.5?1:0;return cqFin(g,n,n?'1 carrera':'Roce',false)
 }
 // la dirección: temprano va a la izquierda, tarde a la derecha; también cuenta lo abierta que viene la pelota
 const q=a<=.045?1:.72,air=tipo==='a',ang=(-90+clamp(dt/.09,-1,1)*55+(b.L*.9-g.pos)*6+(rnd()-.5)*16)*Math.PI/180,dist=q*(air?34+rnd()*16:25+rnd()*15)
 const ux=Math.cos(ang),uy=Math.sin(ang),pos=d=>[CQ.cx+ux*d,CQ.cy+uy*d]
 const cerca=(x,y,sin)=>g.campo.reduce((m,f,i)=>{const d=Math.hypot(f.x-x,f.y-y);return i!==sin&&d<m.d?{d,i}:m},{d:99,i:-1})
 const carreras=(stop,fd)=>clamp(Math.floor((fd/14+stop/30)/.8),0,3)
 cqSnd.bate(q);b.done=true
 let c={ang,air,t:0,land:dist,stop:dist,catcher:-1}
 if(air){
  if(dist>=CQ.R){c.res=[6,'¡SEIS!',false];c.stop=Math.min(dist,44)}
  else{const [x,y]=pos(dist),f=cerca(x,y);if(f.d<5.5){c.res=[0,'¡Atrapado!',true];c.catcher=f.i}else{c.stop=Math.min(dist+4,CQ.R-1);const [X,Y]=pos(c.stop);c.res=[carreras(c.stop,cerca(X,Y).d),'',false]}}
 }else{
  let corte=-1
  for(let d=3;d<=Math.min(dist,CQ.R);d+=.5){const [x,y]=pos(d),f=cerca(x,y,7);if(f.d<3.2){corte=d;c.catcher=f.i;break}}
  if(corte>=0){c.stop=corte;c.res=[carreras(corte,0),'',false]}
  else if(dist>=CQ.R){c.stop=CQ.R+1;c.res=[4,'¡CUATRO!',false]}
  else{const [X,Y]=pos(dist);c.res=[carreras(dist,cerca(X,Y).d),'',false]}
 }
 if(!c.res[1])c.res[1]=c.res[0]?c.res[0]+(c.res[0]>1?' carreras':' carrera'):'Sin carrera'
 c.T=.45+c.stop/55;g.c=c;g.fase='campo';g.t=.25
}
function cqFin(g,runs,txt,out,o={}){
 g.runs+=runs;g.n++;if(out)g.wk++;g.hist.push(out?-1:runs);if(g.hist.length>6)g.hist.shift()
 g.msg=txt;g.mt=1.3;g.fase='res';g.t=1.3;g.bolo=!!o.bolo
 if(out)o.bolo?cqSnd.bolo():cqSnd.fuera();else if(runs===6)cqSnd.seis();else if(runs===4)cqSnd.cuatro();else if(runs)cqSnd.carrera(runs);else cqSnd.punto()
}
function cqSigue(g){
 const rival=CQ.rivales[g.r]
 if(g.runs>=g.meta){
  g.total+=g.runs
  if(g.r<2){g.fase='gana';g.t=2;g.msg='¡Ronda ganada!';g.mt=2;cqSnd.ronda()}
  else{g.fase='copa';g.t=2.6;g.msg='¡Ganaste la copa!';g.mt=2.6;PIT.gran()}
 }else if(g.wk>=CQ.wk||g.n>=CQ.bolas){g.total+=g.runs;g.fase='pierde';g.t=2;g.msg='Ganan '+rival;g.mt=2}
 else cqBola(g)
}
function criqPlay(){
 const s={raw:true,game:true,mute:true,hint:'criquet',blur(){pop()},
  key(k){
   const g=criq;if(!g)return
   if(g.fase==='intro'){if(k==='ok'||k==='5'||k==='ls')g.t=0;else if(k==='rs'||k==='*'||k==='end')pop();return}
   if(['ls','rs','*','end'].includes(k))return pop()
   const b=g.b
   if(CQ_PASO[k]&&b&&!b.sw&&(g.fase==='lanza'||g.fase==='vuela')){g.pos=clamp(g.pos+CQ_PASO[k]*1.5,-4.5,4.5);return}
   const t=CQ_TIRO[k];if(!t||g.fase!=='vuela'||b.sw)return
   const dt=b.t-cqTb(b);b.sw=[t,Math.sign(dt)];b.swt=0;cqGolpe(g,t,dt)
  },
  tick(d){
   const g=criq;if(!g)return
   if(g.mt>0)g.mt-=d
   const b=g.b;if(b)b.swt+=d
   if(g.fase==='intro'){if((g.t-=d)<=0)cqBola(g)}
   else if(g.fase==='lanza'){b.t+=d;if(b.t>=0){b.t=0;g.fase='vuela';cqSnd.lanza()}}
   else if(g.fase==='vuela'){b.t+=d;if(!b.done&&b.t>=b.D){b.done=true;Math.abs(b.L)<=2.6?cqFin(g,0,'¡Bolo!',true,{bolo:true}):cqFin(g,0,'Sin carrera',false)}}
   else if(g.fase==='campo'){
    if(g.t>0){g.t-=d;b.t+=d}else{g.vista='campo';const c=g.c;c.t+=d;if(c.t>=c.T)cqFin(g,...c.res)}
   }
   else if(g.fase==='res'){if((g.t-=d)<=0)cqSigue(g)}
   else if(g.fase==='gana'){if((g.t-=d)<=0){cqRonda(g.r+1)}}
   else if(g.fase==='copa'||g.fase==='pierde'){if((g.t-=d)<=0){const p=g.total+(g.fase==='copa'?100:0);criq=null;pop();gameOver(p,'criquet',criqNew)}}
  },
  draw(){criqDraw()}}
 push(s)
}
function cqLinea(x,y,a,n,col){for(let i=0;i<n;i++)rect(x+Math.cos(a)*i,y+Math.sin(a)*i,1,1,col)}
function cqPersona(x,y,camisa,casco){rect(x,y,3,3,casco||'#f0c090');rect(x,y+3,3,4,camisa);rect(x,y+7,1,3,camisa);rect(x+2,y+7,1,3,camisa)}
function criqDraw(){
 const g=criq;if(!g)return
 if(g.fase==='intro'){
  paper();center('Ronda '+(g.r+1)+' de 3',3);center('contra '+CQ.rivales[g.r],17,dim,0);center('Meta: '+g.meta+' carreras',31,ink,0);center('en '+CQ.bolas+' bolas',42,dim,0)
  soft('Jugar','Salir');return
 }
 if(g.vista==='campo')cqCampo(g);else cqPista(g)
 if(g.mt>0&&g.msg){const big=/!$/.test(g.msg)&&width(g.msg,1)<94,w=width(g.msg,big?1:0);rect(0,26,96,14,'#fff9ef');rect(0,26,96,1,'#c9b98a');rect(0,39,96,1,'#c9b98a');txt(g.msg,Math.round((96-w)/2),27,ink,big?1:0)}
}
function cqPista(g){
 for(let y=0;y<68;y+=4)rect(0,y,96,4,(y/4&1)?'#4f8a3c':'#56923f')
 rect(42,2,12,64,'#d6c28a');rect(42,2,1,64,'#c4ae74');rect(53,2,1,64,'#c4ae74')
 rect(42,11,12,1,'#fbf6e6');rect(42,52,12,1,'#fbf6e6')
 for(const x of [46,48,50])rect(x,5,1,4,'#efe3bf')
 const b=g.b
 // lanzador: corre y suelta la pelota
 {const y=b&&b.t<0?CQ.y0+b.t*14:CQ.y0,brazo=b&&b.t<0&&b.t>-.25;cqPersona(43,y-9,'#e9eef8');if(brazo)rect(46,y-12,1,4,'#f0c090')}
 // palos del bateador (vuelan si es bolo)
 if(g.bolo&&g.fase==='res'){const k=(1.3-g.t)*14;rect(46-k,55-k*.6,1,5,'#efe3bf');rect(48,55-k,1,5,'#efe3bf');rect(50+k,55-k*.5,1,5,'#efe3bf')}
 else for(const x of [46,48,50]){rect(x,55,1,5,'#efe3bf');rect(x,55,1,1,'#b89a5a')}
 // pelota con su sombra
 if(b&&b.t>=0&&!(b.done&&g.c)){
  const u=clamp(b.t/b.D,0,1.12),y=CQ.y0+(CQ.y1-CQ.y0)*u,x=48+b.L*Math.min(u,1),h=u<b.bote?7*(1-u/b.bote):4*Math.min(1,(u-b.bote)/(1-b.bote))
  rect(x-1,y,2,1,'#a8925c');rect(x-1,y-h-1,2,2,'#c0302a')
 }
 // bateador: el bate gira al golpear
 const px=52+Math.round(g.pos||0);cqPersona(px,46,'#f4f4f4','#1d3a6e')
 {const sw=b&&b.sw&&b.swt<.3,dir=sw?b.sw[1]:0,u=sw?b.swt/.3:0,a=sw?(1.9-u*(2.6+dir*.6)):2.2;cqLinea(px,51,a,7,'#c8a060')}
 // marcador
 txt(g.runs+'/'+g.wk,2,1,white,1);txt('Meta '+g.meta,2,14,'#e8efc9')
 rect(3,29,3,3,'#c0302a');rect(3,29,1,1,'#ff9a8a');txt(String(CQ.bolas-g.n),9,25,'#e8efc9')
 g.hist.forEach((h,i)=>{const x=58+(i%3)*12,y=3+(i/3|0)*11;rect(x,y,10,9,h<0?'#c0392b':h>=4?'#f2c531':'#1d3a2a')
  if(h>=0)txts(h,x+4,y+2,h>=4?ink:white);else for(let j=0;j<5;j++){rect(x+3+j,y+2+j,1,1,white);rect(x+7-j,y+2+j,1,1,white)}})
}
function cqCampo(g){
 rect(0,0,96,68,'#2f5a28')
 for(let y=-31;y<=31;y++){const w=Math.sqrt(Math.max(0,32*32-y*y));rect(CQ.cx-w,CQ.cy+y,2*w,1,((y+32)>>2&1)?'#5d9a46':'#56923f')}
 for(let i=0;i<120;i++){const a=i/120*Math.PI*2;rect(CQ.cx+Math.cos(a)*CQ.R,CQ.cy+Math.sin(a)*CQ.R,1,1,'#f4f1e4')}
 rect(46,29,4,10,'#d6c28a')
 const c=g.c,u=c?Math.min(1,c.t/c.T):0,e=c&&c.air?u:1-(1-u)*(1-u),X=c?CQ.cx+Math.cos(c.ang)*c.stop*e:CQ.cx,Y=c?CQ.cy+Math.sin(c.ang)*c.stop*e:CQ.cy
 g.campo.forEach((f,i)=>{let x=f.x,y=f.y;if(c&&i===c.catcher){x+=(X-x)*u;y+=(Y-y)*u}rect(x-1,y-3,2,2,'#f0c090');rect(x-1,y-1,2,3,'#1d3a6e')})
 rect(47,37,2,2,'#f0c090');rect(47,39,2,3,'#f4f4f4')
 if(c){
  const k=c.stop*e,h=c.air?Math.sin(Math.PI*Math.min(1,k/c.land))*Math.min(10,c.land*.28):0
  rect(X-1,Y,2,1,'#244a20');rect(X-1,Y-h-1,2,2,'#e0402a')
 }
 txt(g.runs+'/'+g.wk,2,1,white,1)
}
function criqMenu(){
 S.best.criquet??=0
 open('Críquet',()=>entries([...criq?[['Continuar',criqPlay]]:[],['Juego nuevo',criqNew],['Récord',()=>toast('Récord: '+S.best.criquet,'criquet',2)],
  ['Ayuda',()=>reader('Ayuda','Batea en una copa de tres rondas. En cada una alcanza la meta antes de gastar las 12 bolas o perder 3 bateadores.\nGolpea justo cuando la pelota llega al bate:\n5: por el suelo.\n2: por el aire, llega más lejos pero te pueden atrapar.\n8: defensa, no da carreras pero te protege.\nSi golpeas temprano la pelota va a la izquierda; tarde, a la derecha.\nCon 4 y 6 mueves al bateador para alcanzar las pelotas abiertas.\nPor el aire fuera del campo son 6; por el suelo hasta la cuerda, 4.\nSi la pelota da en los palos, quedas fuera.')]]))
}
