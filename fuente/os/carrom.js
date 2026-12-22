
/* ================= CARROM (versión propia del CRAVIS) =================
   Fichas de mesa contra el teléfono: tú las blancas, el CRAVIS las negras y la reina roja vale más.
   Tablero de 60 px con cuatro bolsas; el disco se mueve por su línea de base, se apunta y se da fuerza. */
const CR={a:4,b:64,rc:2.4,rs:3.2,hole:4.4,fr:115,e:.9,wall:.7,base:[55,13],x0:18,x1:50,mid:34,err:.06,errF:.12} // pulso del CRAVIS: error al apuntar (rad) y en la fuerza
const CR_BOLSAS=[[7.5,7.5],[60.5,7.5],[7.5,60.5],[60.5,60.5]]
const crSnd={golpe:PIT.toque,bolsa:PIT.alto,falta:PIT.mal,reina:PIT.bien,no:()=>beep(200,.05),choque:PIT.nada,muro:PIT.nada,vuelve:PIT.nada,listo:PIT.nada} // pocos pitidos secos
let carrom=null
function carromNew(){
 const p=[],add=(x,y,k)=>p.push({x,y,vx:0,vy:0,r:CR.rc,m:1,k,in:false})
 add(CR.mid,CR.mid,'r')
 for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;add(CR.mid+Math.cos(a)*5,CR.mid+Math.sin(a)*5,i%2?'n':'b')}
 for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;add(CR.mid+Math.cos(a)*10,CR.mid+Math.sin(a)*10,i%2?'b':'n')}
 carrom={p,s:{x:CR.mid,y:CR.base[0],vx:0,vy:0,r:CR.rs,m:1.7,k:'s',in:false},turno:0,fase:'mover',ang:-Math.PI/2,pow:0,pt:0,acc:0,clk:0,reina:-1,debe:-1,msg:'',mt:0,shot:null,cpu:null}
 crMsg('Tu turno');carromPlay()
}
const crMsg=(m,t=1.3)=>{carrom.msg=m;carrom.mt=t}
// ¿Cabe un disco de radio r en (x,y) sin pisar ninguna ficha?
const crLibre=(g,x,y,r,sin)=>g.p.every(b=>b.in||b===sin||Math.hypot(b.x-x,b.y-y)>=r+b.r+.1)
function crCentro(g,b){ // devuelve una ficha al centro, al lugar libre más cercano
 for(let d=0;d<20;d+=1)for(let i=0;i<(d?12:1);i++){const a=i/12*Math.PI*2,x=CR.mid+Math.cos(a)*d,y=CR.mid+Math.sin(a)*d
  if(crLibre(g,x,y,b.r,b)){b.x=x;b.y=y;b.vx=b.vy=0;b.in=false;return}}
}
function crPonerDisco(g){
 const s=g.s,y=CR.base[g.turno];s.in=false;s.vx=s.vy=0;s.y=y;s.x=CR.mid
 for(let d=0;d<=16;d+=1)for(const x of [CR.mid+d,CR.mid-d])if(crLibre(g,x,y,CR.rs)){s.x=x;g.ang=g.turno?Math.PI/2:-Math.PI/2;return}
 g.ang=g.turno?Math.PI/2:-Math.PI/2
}
// Un paso de la física: deslizar con roce, rebotar en los bordes, chocar entre fichas y caer en las bolsas
function crStep(g,dt){
 const all=[...g.p,g.s].filter(b=>!b.in),ev=[]
 for(const b of all){
  b.x+=b.vx*dt;b.y+=b.vy*dt
  const v=Math.hypot(b.vx,b.vy);if(v>0){const n=Math.max(0,v-CR.fr*dt)/v;b.vx*=n;b.vy*=n}
  if(b.x<CR.a+b.r){b.x=CR.a+b.r;b.vx=Math.abs(b.vx)*CR.wall;ev.push('muro')}
  if(b.x>CR.b-b.r){b.x=CR.b-b.r;b.vx=-Math.abs(b.vx)*CR.wall;ev.push('muro')}
  if(b.y<CR.a+b.r){b.y=CR.a+b.r;b.vy=Math.abs(b.vy)*CR.wall;ev.push('muro')}
  if(b.y>CR.b-b.r){b.y=CR.b-b.r;b.vy=-Math.abs(b.vy)*CR.wall;ev.push('muro')}
 }
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
  const A=all[i],B=all[j],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy),m=A.r+B.r
  if(d>=m||d===0)continue
  const nx=dx/d,ny=dy/d,ia=1/A.m,ib=1/B.m,t=ia+ib,o=m-d
  A.x-=nx*o*ia/t;A.y-=ny*o*ia/t;B.x+=nx*o*ib/t;B.y+=ny*o*ib/t
  const vn=(B.vx-A.vx)*nx+(B.vy-A.vy)*ny
  if(vn<0){const J=-(1+CR.e)*vn/t;A.vx-=J*ia*nx;A.vy-=J*ia*ny;B.vx+=J*ib*nx;B.vy+=J*ib*ny;ev.push('choca')}
 }
 for(const b of all)for(const [x,y] of CR_BOLSAS)if(Math.hypot(b.x-x,b.y-y)<CR.hole){b.in=true;b.vx=b.vy=0;ev.push(['bolsa',b]);break}
 return ev
}
const crQuieto=g=>[...g.p,g.s].every(b=>b.in||Math.hypot(b.vx,b.vy)<1.2)
function crTiro(g,pow){
 const v=70+pow*250;g.s.vx=Math.cos(g.ang)*v;g.s.vy=Math.sin(g.ang)*v;g.fase='rueda';g.acc=0;g.shot={metidas:[]};crSnd.golpe()
}
// Reglas al quedar todo quieto: quien mete una propia sigue; la reina se cubre con una propia; meter el disco es falta
function crResolver(g){
 for(const b of [...g.p,g.s])b.vx=b.vy=0
 const me=g.turno,mio=me?'n':'b',met=g.shot.metidas,propias=met.filter(b=>b.k===mio).length,reina=met.some(b=>b.k==='r')
 const devolverReina=()=>{const r=g.p.find(b=>b.k==='r');if(r.in)crCentro(g,r)}
 let sigue=false,m=''
 if(g.s.in){
  let n=propias+1
  for(const b of g.p)if(n>0&&b.in&&b.k===mio){crCentro(g,b);n--}
  if(reina||g.debe===me)devolverReina()
  g.debe=-1;m='¡Falta!';crSnd.falta()
 }else{
  if(reina){if(propias){g.reina=me;m=me?'Reina del CRAVIS':'¡Reina cubierta!';crSnd.reina()}else{g.debe=me;m=me?'Reina en juego':'Cubre la reina';crSnd.reina()}sigue=true}
  else if(g.debe===me){if(propias){g.reina=me;m=me?'Reina del CRAVIS':'¡Reina cubierta!';crSnd.reina()}else{devolverReina();m='La reina vuelve';crSnd.vuelve();if(me)g.vuelve=(g.vuelve||0)+1}g.debe=-1}
  if(propias){sigue=true;if(me)g.vuelve=0}
 }
 const quedan=k=>g.p.filter(b=>!b.in&&b.k===k).length,qb=quedan('b'),qn=quedan('n')
 if(!qb||!qn){g.gana=!qb&&!qn?me:qb?1:0;g.fase='fin';g.s.in=true;crMsg(g.gana?'Gana el CRAVIS':'¡Ganaste!',2.2);return}
 g.turno=sigue?me:1-me
 if(!m)m=sigue?(me?'Sigue el CRAVIS':'¡Sigues tú!'):(g.turno?'Turno del CRAVIS':'Tu turno')
 crMsg(m);crPonerDisco(g)
 if(g.turno){g.fase='cpu';g.cpu={plan:crPlan(g),x:g.s.x,ang:Math.PI/2,pow:0,t:0,x0:g.s.x}}else{g.fase='mover';g.pow=0}
}
// ¿Pasa algo de radio r por el segmento (x1,y1)-(x2,y2)? (sin contar las fichas de "sin")
function crTapa(g,x1,y1,x2,y2,r,sin){
 const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1
 return g.p.some(b=>{if(b.in||sin.includes(b))return false;const k=clamp(((b.x-x1)*dx+(b.y-y1)*dy)/l2,0,1);return Math.hypot(b.x-x1-k*dx,b.y-y1-k*dy)<r+b.r-.4})
}
// Tiros candidatos del CRAVIS: a cada ficha suya (o la reina) con camino limpio a una bolsa, directo o rebotando el disco en una banda
function crCandidatos(g){
 const y=CR.base[1],v0=Math.sqrt(2*CR.fr),obj=g.p.filter(b=>!b.in&&(b.k==='n'||b.k==='r'&&g.reina<0&&g.debe<0))
 const izq=CR.a+CR.rs,der=CR.b-CR.rs,mejor=new Map()
 obj.forEach((c,ci)=>CR_BOLSAS.forEach(([px,py],pi)=>{
  const dx=px-c.x,dy=py-c.y,dl=Math.hypot(dx,dy),ux=dx/dl,uy=dy/dl,gx=c.x-ux*(CR.rc+CR.rs),gy=c.y-uy*(CR.rc+CR.rs)
  if(gx<izq-.5||gx>der+.5||gy<CR.a+CR.rs-.5||gy>CR.b-CR.rs+.5)return
  if(crTapa(g,c.x,c.y,px,py,CR.rc,[c]))return
  for(let x=CR.x0;x<=CR.x1;x+=1){
   if(!crLibre(g,x,y,CR.rs))continue
   for(const banda of [0,-1,1]){ // 0: directo; -1 y 1: rebote en la banda izquierda o derecha
    const mx=banda<0?2*izq-gx:banda>0?2*der-gx:gx,vx=mx-x,vy=gy-y,vl=Math.hypot(vx,vy);if(vy<3)continue
    let ex=gx,ey=gy
    if(banda){const wx=banda<0?izq:der,k=(wx-x)/vx;if(k<=0||k>=1)continue;const by=y+vy*k;if(crTapa(g,x,y,wx,by,CR.rs,[c])||crTapa(g,wx,by,gx,gy,CR.rs,[c]))continue;ex=gx-wx;ey=gy-by}
    else{if(crTapa(g,x,y,gx,gy,CR.rs,[c]))continue;ex=gx-x;ey=gy-y}
    const el=Math.hypot(ex,ey),cos=(ex*ux+ey*uy)/el;if(cos<.35)continue
    const sc=cos*2-(vl+dl)/70+(c.k==='r'?.4:0)-(banda?.5:0),clave=ci+','+pi+','+banda
    if(!mejor.has(clave)||sc>mejor.get(clave).sc){const vc=v0*Math.sqrt(dl+6)*1.15/(1.2*cos),pierde=banda?1/CR.wall:1,v=Math.sqrt(vc*vc*pierde*pierde+2*CR.fr*vl);mejor.set(clave,{sc,x,ang:Math.atan2(vy,vx),pow:clamp((v-70)/250,.15,1)})}
   }
  }
 }))
 return [...mejor.values()].sort((a,b)=>b.sc-a.sc)
}
// Prueba un tiro con la misma física del juego, sobre una copia de la mesa
function crSimula(g,x,ang,pow){
 const c={p:g.p.map(b=>({...b})),s:{...g.s,x,y:CR.base[1],in:false}},v=70+pow*250,met=[]
 c.s.vx=Math.cos(ang)*v;c.s.vy=Math.sin(ang)*v
 for(let i=0;i<2400;i++){for(const e of crStep(c,1/240))if(e[0]==='bolsa')met.push(e[1].k);if(i%4===3&&crQuieto(c))break}
 return {met,c}
}
// Cuánto le conviene un tiro al CRAVIS (negras): meter las suyas y la reina, sin falta ni regalar blancas
function crValor(g,r){
 const n=r.met.filter(k=>k==='n').length,b=r.met.filter(k=>k==='b').length
 if(r.met.includes('s'))return -3-n
 if(b&&b>=g.p.filter(q=>!q.in&&q.k==='b').length)return -20 // meter la última blanca le da el juego al rival
 let v=n*2-b*1.2
 if(r.met.includes('r'))v+=n?2.5:(g.vuelve>=2?-.6:1) // si la reina ya volvió dos veces, mejor no insistir
 if(g.debe===1)v+=n?1:-.8
 let lejos=0;for(const q of r.c.p)if(!q.in&&q.k==='n')lejos+=Math.min(...CR_BOLSAS.map(([x,y])=>Math.hypot(q.x-x,q.y-y)))
 return v-lejos*.004 // desempate: dejar las propias cerca de las bolsas
}
// El CRAVIS elige: arma tiros candidatos, los prueba en una copia de la mesa y se queda con el mejor.
// Piensa de a poco (unos milisegundos por cuadro) para no congelar la pantalla.
function crPlan(g){
 const y=CR.base[1],libres=[];for(let x=CR.x0;x<=CR.x1;x+=1)if(crLibre(g,x,y,CR.rs))libres.push(x)
 if(!libres.length)libres.push(g.s.x)
 const pruebas=[],propias=g.p.filter(b=>!b.in&&b.k==='n')
 for(const c of crCandidatos(g).slice(0,8))for(const f of [.85,1,1.2])pruebas.push({x:c.x,ang:c.ang,pow:clamp(c.pow*f,.15,1)})
 for(let i=0;i<14;i++){ // y algunos tiros a ojo, para abrir el montón o sacar fichas pegadas a la banda
  const x=libres[rnd()*libres.length|0],c=propias[rnd()*propias.length|0],a=c&&c.y>y+3&&rnd()<.7?Math.atan2(c.y-y,c.x-x)+(rnd()-.5)*.3:.2+rnd()*(Math.PI-.4)
  pruebas.push({x,ang:clamp(a,.12,Math.PI-.12),pow:.3+rnd()*.7})
 }
 return {pruebas,i:0,best:null}
}
function crPiensa(g,P,ms){ // true cuando ya decidió; deja el tiro en P.res
 const fin=Date.now()+ms
 do{
  const t=P.pruebas[P.i++];let v=0
  for(const da of [-.012,0,.012])v+=crValor(g,crSimula(g,t.x,t.ang+da,t.pow))
  if(!P.best||v>P.best.v)P.best={...t,v}
 }while(P.i<P.pruebas.length&&Date.now()<fin)
 if(P.i<P.pruebas.length)return false
 const b=P.best;P.res={x:b.x,ang:clamp(b.ang+(rnd()-.5)*CR.err,.12,Math.PI-.12),pow:clamp(b.pow*(1+(rnd()-.5)*CR.errF),.15,1),limpio:b.v/3>=1}
 return true
}
function crDisc(x,y,r,col){
 const R=r+.15,n=Math.ceil(R)
 for(let dy=-n;dy<=n;dy++){const w=Math.sqrt(Math.max(0,R*R-dy*dy));if(w<.5)continue;const x0=Math.round(x-w),x1=Math.round(x+w);rect(x0,Math.round(y)+dy,x1-x0,1,col)}
}
const CR_COL={b:['#8a7650','#f8f2de','#ffffff'],n:['#120e0c','#3e3631','#7a6e66'],r:['#7a1424','#e0405a','#ff9aa8']}
function crFicha(x,y,k){const [o,f,h]=CR_COL[k];crDisc(x,y,2.8,o);crDisc(x,y,1.8,f);rect(Math.round(x)-1,Math.round(y)-1,1,1,h)}
// La cruz de la mira: de a un punto por toque; siempre delante del disco
const CR_MIRA={2:[0,-1],up:[0,-1],8:[0,1],down:[0,1],4:[-1,0],left:[-1,0],6:[1,0],right:[1,0],1:[-1,-1],3:[1,-1],7:[-1,1],9:[1,1]}
function crMira(g,dx,dy){
 const m=g.mira;m.x=clamp(m.x+dx,CR.a+1,CR.b-1);m.y=clamp(m.y+dy,CR.a+1,g.s.y-5)
 g.ang=clamp(Math.atan2(m.y-g.s.y,m.x-g.s.x),-Math.PI+.12,-.12)
}
function carromPlay(){
 const s={raw:true,game:true,mute:true,hint:'carrom',blur(){pop()},
  key(k){
   const g=carrom;if(!g)return
   if(['ls','rs','*','end'].includes(k))return pop()
   const ok=k==='5'||k==='ok',atras=k==='0'||g.fase!=='apuntar'&&(k==='8'||k==='down'),lado=(k==='6'||k==='right')-(k==='4'||k==='left')
   if(lado&&g.fase==='mover')g.s.x=clamp(g.s.x+lado*.5,CR.x0,CR.x1) // un toque mueve poquito; mantener, rápido
   if(g.fase==='apuntar'&&CR_MIRA[k])crMira(g,...CR_MIRA[k]) // la cruz se mueve de a un punto
   if(g.fase==='mover'&&ok){if(crLibre(g,g.s.x,g.s.y,CR.rs)){g.fase='apuntar';g.mira={x:CR.mid,y:CR.mid};crMira(g,0,0);crSnd.listo()}else{crMsg('Ahí hay una ficha',.9);crSnd.no()}}
   else if(g.fase==='apuntar'){if(ok){g.fase='fuerza';g.pt=0;crSnd.listo()}else if(atras)g.fase='mover'}
   else if(g.fase==='fuerza'){if(ok)crTiro(g,g.pow);else if(atras)g.fase='apuntar'}
  },
  tick(d){
   const g=carrom;if(!g)return
   if(g.mt>0)g.mt-=d
   g.clk-=d
   if(g.fase==='fin'){if(g.mt<=0){const blancas=g.p.filter(b=>b.in&&b.k==='b').length,negras=g.p.filter(b=>!b.in&&b.k==='n').length
     const p=blancas*10+(g.reina===0?30:0)+(g.gana===0?50+negras*10:0);carrom=null;pop();gameOver(p,'carrom',carromNew)}return}
   const lado=on('6')-on('4'),mx=g.fase==='apuntar'?clamp(lado+on('3')+on('9')-on('1')-on('7'),-1,1):lado,my=g.fase==='apuntar'?clamp(on('8')-on('2')+on('7')+on('9')-on('1')-on('3'),-1,1):0
   g.ht=mx||my?(g.ht||0)+d:0;const rapido=g.ht>.25
   if(g.fase==='mover'&&rapido)g.s.x=clamp(g.s.x+lado*28*d,CR.x0,CR.x1)
   else if(g.fase==='apuntar'&&rapido)crMira(g,mx*30*d,my*30*d)
   else if(g.fase==='fuerza'){g.pt+=d;const u=g.pt/1.1%2;g.pow=u<1?u:2-u}
   else if(g.fase==='cpu'){
    const P=g.cpu
    if(P.plan){if(!crPiensa(g,P.plan,6))return;Object.assign(P,P.plan.res);P.plan=null;P.t=0}
    P.t+=d
    if(P.t<.8)g.s.x=P.x0+(P.x-P.x0)*Math.min(1,P.t/.6)
    else if(P.t<1.5)g.ang=Math.PI/2+(P.ang-Math.PI/2)*Math.min(1,(P.t-.8)/.5)
    else if(P.t<2.1)g.pow=P.pow*Math.min(1,(P.t-1.5)/.45)
    else{g.s.x=P.x;g.ang=P.ang;crTiro(g,P.pow)}
   }
   else if(g.fase==='rueda'){
    g.acc=Math.min(g.acc+Math.max(0,d),.1)
    while(g.acc>=1/240){g.acc-=1/240
     for(const e of crStep(g,1/240)){
      if(e==='choca'){if(g.clk<=0){crSnd.choque();g.clk=.05}}
      else if(e==='muro'){if(g.clk<=0){crSnd.muro();g.clk=.05}}
      else{g.shot.metidas.push(e[1]);e[1].k==='s'?crSnd.falta():crSnd.bolsa()}
     }
    }
    if(crQuieto(g))crResolver(g)
   }
  },
  draw(){carromDraw()}}
 push(s)
}
function carromDraw(){
 const g=carrom;if(!g)return
 const linea='#8a5a2c'
 rect(0,0,68,68,'#5e3418');rect(1,1,66,66,'#8a5428');rect(3,3,62,62,'#4a2a12');rect(CR.a,CR.a,60,60,'#ecd39c')
 for(let i=0;i<60;i+=6)rect(CR.a+i,CR.a,1,60,'#e6cb92')
 for(const [x,y,w,h] of [[18,52,32,1],[18,58,32,1],[18,10,32,1],[18,16,32,1],[10,18,1,32],[16,18,1,32],[52,18,1,32],[58,18,1,32]])rect(x,y,w,h,linea)
 for(const [x,y] of [[18,55],[50,55],[18,13],[50,13],[13,18],[13,50],[55,18],[55,50]]){crDisc(x,y,2.9,linea);crDisc(x,y,1.9,'#c8463c')}
 for(let i=0;i<56;i++){const a=i/56*Math.PI*2;rect(CR.mid+Math.cos(a)*12.5,CR.mid+Math.sin(a)*12.5,1,1,linea)}
 for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){for(let i=14;i<21;i++)rect(CR.mid+sx*i,CR.mid+sy*i,1,1,linea);rect(CR.mid+sx*20-sx,CR.mid+sy*20,1,1,linea);rect(CR.mid+sx*20,CR.mid+sy*20-sy,1,1,linea)}
 for(const [x,y] of CR_BOLSAS){crDisc(x,y,4.4,'#1b120c');rect(x-2,y-2,2,1,'#3a2618')}
 for(const b of g.p)if(!b.in)crFicha(b.x,b.y,b.k)
 const s=g.s
 if(!s.in){
  const mal=g.fase==='mover'&&!crLibre(g,s.x,s.y,CR.rs)
  crDisc(s.x,s.y,3.5,'#16305e');crDisc(s.x,s.y,2.6,mal&&T*6%2<1?'#e05a5a':'#5b8fe0');crDisc(s.x,s.y,1.1,'#b9d4fb')
  if(['apuntar','fuerza'].includes(g.fase)||g.fase==='cpu'&&g.cpu.t>=.8){ // mira: una cruz «+» y la línea punteada desde el disco
   const ux=Math.cos(g.ang),uy=Math.sin(g.ang);let L=6,hx,hy
   if(g.turno===0&&g.mira){hx=g.mira.x;hy=g.mira.y;L=Math.hypot(hx-s.x,hy-s.y)}
   else{for(;L<70;L+=.5){const x=s.x+ux*L,y=s.y+uy*L;if(x<CR.a+CR.rs||x>CR.b-CR.rs||y<CR.a+CR.rs||y>CR.b-CR.rs||!crLibre(g,x,y,CR.rs))break}hx=s.x+ux*L;hy=s.y+uy*L}
   for(let i=6;i<L-3;i+=2)rect(s.x+ux*i,s.y+uy*i,1,1,'#1d1a3a')
   const cx=Math.round(hx),cy=Math.round(hy);rect(cx-3,cy,7,1,'#d0142c');rect(cx,cy-3,1,7,'#d0142c')
  }
  if(g.fase==='mover'&&T*3%2<1.5)for(const q of [-1,1]){const x=s.x+q*6;rect(x,s.y-1,1,3,'#16305e');rect(x+q,s.y,1,1,'#16305e')}
 }
 // Panel: fichas metidas de cada lado, la reina y de quién es el turno
 shade(0,68,['#2c3557','#1d2440'],68,28)
 const metidas=k=>g.p.filter(b=>b.in&&b.k===k).length
 crFicha(73,7,'b');txt(metidas('b')+'/6',78,1,white)
 crFicha(73,19,'n');txt(metidas('n')+'/6',78,13,white)
 crFicha(73,31,'r');txt(g.reina===0?'Tú':g.reina===1?'CPU':g.debe>=0?'¿?':'-',78,25,white)
 rect(69,39,26,12,g.turno?'#8a3442':'#2f7a44');{const t=g.turno?'CPU':'Tú';txt(t,Math.round(82-width(t,1)/2),39,white,1)}
 if(g.fase==='fuerza'||g.fase==='cpu'&&g.cpu.t>=1.5){rect(70,55,24,7,'#0d1222');rect(71,56,Math.round(22*g.pow),5,g.pow>.75?'#e0485c':g.pow>.4?'#f2c531':'#4fb54a')}
 else if(!g.turno&&(g.fase==='mover'||g.fase==='apuntar')){ // pista de teclas: flechas para mover o un arco para apuntar
  const k='#b9c2e0'
  if(g.fase==='mover')for(const q of [-1,1]){const x=82+q*8;for(let i=0;i<4;i++)rect(x-q*i,58-i,1,1+2*i,k)}
  else{rect(78,59,9,1,k);rect(82,55,1,9,k);for(const [x,y] of [[75,59],[89,59],[82,52],[82,66]])rect(x,y,1,1,k)}
 }
 if(g.mt>0&&g.msg){const w=width(g.msg);rect(0,27,96,13,'#fff9ef');rect(0,27,96,1,'#c9b98a');rect(0,39,96,1,'#c9b98a');txt(g.msg,Math.round((96-w)/2),28,ink)}
}
function carromMenu(){
 S.best.carrom??=0
 open('Carrom',()=>entries([...carrom?[['Continuar',carromPlay]]:[],['Juego nuevo',carromNew],['Récord',()=>toast('Récord: '+S.best.carrom,'carrom',2)],
  ['Ayuda',()=>reader('Ayuda','Juegas con las fichas blancas contra el CRAVIS, que tiene las negras.\nMueve el disco con 4 y 6 y pulsa 5. Aparece una cruz (+) en el centro: muévela con 2, 4, 6 y 8 (o 1, 3, 7 y 9 en diagonal) hasta donde quieres golpear y pulsa 5. Un toque la mueve poquito; mantener, rápido. Pulsa 5 otra vez cuando la barra tenga la fuerza que quieres. Con 0 vuelves atrás.\nSi metes una ficha tuya, sigues tirando. La reina roja vale 30: después de meterla debes meter una tuya para cubrirla.\nSi el disco cae en una bolsa es falta y devuelves una ficha.\nGana quien mete primero sus 6 fichas.')]]))
}
