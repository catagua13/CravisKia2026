/* ---------- Rebote: una pelotita roja que rebota por niveles (juego propio del CRAVIS 1600) ---------- */
// ==MOTOR== física y niveles, sin dibujo: la prueba de niveles carga solo esta parte
const BT=8,BF={g:300,js:112,jb:128,jt:170,jtu:196,vx:46,ac:260,fr:220,caida:230,rs:3.5,rb:7.5}
const bcl=(v,a,b)=>v<a?a:v>b?b:v
/* Leyenda: # piedra  . aire  S salida  O aro de pie (ocupa 2 de alto)  - aro acostado (2 de ancho)
   F bandera  E puerta (2 de alto)  ^ pinchos  v pinchos de techo  T resorte  P inflador  D desinflador
   L vida  H erizo que va y viene  V erizo que sube y baja.  agua: rectángulos [x0,y0,x1,y1] en casillas */
const BOTE_NIVELES=[
 {n:"Primeros botes",m:[
  '################################################',
  '#..............................................#',
  '#..........................................L...#',
  '#........................................O.....#',
  '#..............................................#',
  '#.S...............##..............F.....####...#',
  '#.......O........###...O.........###.........E.#',
  '#...............####.......##.^^.####..........#',
  '################################################']},
 {n:"Aros colgantes",m:[
  '################################################',
  '#...............................##.............#',
  '#...............................##.............#',
  '#...............................##.............#',
  '#.S.............................##.............#',
  '#####...############......####..##......L......#',
  '#...........O.......#.....####..##.............#',
  '#...................#....#####-.##.......O...E.#',
  '#.....................^^.##..........F.........#',
  '################################################']},
 {n:"Resortes",m:[
  '##############################################',
  '#..................####......................#',
  '#..................####..................O..E#',
  '#..................vvvv......................#',
  '#...........O..............O..........########',
  '#............................F...............#',
  '#.........######.......########..............#',
  '#.....-.............-........................#',
  '#............................................#',
  '#............................................#',
  '#.S..........................................#',
  '######TT############TT############TT##########']},
 {n:"El estanque",agua:[[10, 8, 29, 12]],m:[
  '####################################################',
  '#..........................................####....#',
  '#..........................................####....#',
  '#..........................................####....#',
  '#.................................##.......####....#',
  '#.................................##.....O.####.E..#',
  '#.................................##..D............#',
  '#.S...........................######################',
  '##########....................######################',
  '##########....................######################',
  '##########....................######################',
  '##########....O.......O.......######################',
  '##########..F.............P...######################',
  '####################################################']},
 {n:"Erizos",m:[
  '########################################################',
  '#................#######V########.#######..............#',
  '#................#######.########.#######..............#',
  '#................#######.########.#######.......O....L.#',
  '#................#######.########V#######..............#',
  '#................#######.########.#######.....#####....#',
  '#................#######.########.#######..............#',
  '#.........O..................O...............#.......E.#',
  '#.S.#....H.....#..........................F..#..H...#..#',
  '########################################################']},
 {n:"Gran final",agua:[[14, 3, 17, 12]],m:[
  '##################################################',
  '#............#.................vvv......L........#',
  '#............#.............O..................E..#',
  '#............#......F.D............#..H...#......#',
  '#.O..........#....################################',
  '#...F........#....################################',
  '#####........#....################################',
  '#............#....################################',
  '#.....-......#....################################',
  '#............#....################################',
  '#............#....################################',
  '#.........O..#....################################',
  '#.S............P..################################',
  '######TT##########################################']}
]
function boteTile(L,tx,ty){return tx<0||tx>=L.w||ty<0?'#':ty>=L.h?'.':L.g[ty][tx]}
const boteSolido=k=>k==='#'||k==='T'
function boteNivel(i){
 const d=BOTE_NIVELES[i],h=d.m.length,w=Math.max(...d.m.map(r=>r.length))
 const L={i,n:d.n,w,h,g:d.m.map(r=>[...r.padEnd(w,'.')]),agua:d.agua||[],aros:[],flags:[],en:[],puerta:null,ini:null}
 for(let ty=0;ty<h;ty++)for(let tx=0;tx<w;tx++){
  const k=L.g[ty][tx],x=tx*BT,y=ty*BT
  if(k==='S')L.ini={x:x+4,y:y+BT-BF.rs-1e-4}
  else if(k==='O'||k==='-')L.aros.push({tx,ty,x,y,v:k==='O',got:false})
  else if(k==='F')L.flags.push({tx,ty,x,y,got:false})
  else if(k==='E')L.puerta={x,y,open:false}
  else if(k==='H'||k==='V')L.en.push({x:x+4,y:y+4,vx:k==='H'?22:0,vy:k==='V'?22:0})
  else continue
  L.g[ty][tx]='.'
 }
 // Un aro pegado a la pared o al suelo no tiene tope de ese lado: se puede pasar rodando
 for(const a of L.aros){
  if(a.v){const ar=boteSolido(boteTile(L,a.tx,a.ty-1)),ab=boteSolido(boteTile(L,a.tx,a.ty+2))
   a.lo=a.y+(ar?0:2);a.hi=a.y+16-(ab?0:2);a.topes=[...ar?[]:[[a.x+2,a.y,a.x+6,a.y+2]],...ab?[]:[[a.x+2,a.y+14,a.x+6,a.y+16]]]}
  else{const iz=boteSolido(boteTile(L,a.tx-1,a.ty)),de=boteSolido(boteTile(L,a.tx+2,a.ty))
   a.lo=a.x+(iz?0:2);a.hi=a.x+16-(de?0:2);a.topes=[...iz?[]:[[a.x,a.y+2,a.x+2,a.y+6]],...de?[]:[[a.x+14,a.y+2,a.x+16,a.y+6]]]}
 }
 L.falta=L.aros.length
 return L
}
const BQ=[]
function boteMuros(L,x0,y0,x1,y1){ // todo lo sólido que toca la caja
 BQ.length=0
 for(let ty=Math.floor(y0/BT),t1=Math.floor((y1-1e-6)/BT);ty<=t1;ty++)for(let tx=Math.floor(x0/BT),s1=Math.floor((x1-1e-6)/BT);tx<=s1;tx++){
  const k=boteTile(L,tx,ty);if(boteSolido(k))BQ.push([tx*BT,ty*BT,tx*BT+BT,ty*BT+BT,k])}
 for(const a of L.aros)for(const t of a.topes)if(t[0]<x1&&t[2]>x0&&t[1]<y1&&t[3]>y0)BQ.push(t)
 const p=L.puerta;if(p&&!p.open&&p.x+1<x1&&p.x+7>x0&&p.y<y1&&p.y+16>y0)BQ.push([p.x+1,p.y,p.x+7,p.y+16,'E'])
 return BQ
}
function boteAgua(L,b,r){ // parte de la pelota que está bajo el agua (0 a 1)
 let s=0
 for(const w of L.agua){const ox=Math.min(b.x+r,(w[2]+1)*BT)-Math.max(b.x-r,w[0]*BT),oy=Math.min(b.y+r,(w[3]+1)*BT)-Math.max(b.y-r,w[1]*BT);if(ox>0&&oy>0)s+=ox*oy}
 return Math.min(1,s/(4*r*r))
}
function boteTam(L,b,grande){ // inflar o desinflar, buscando lugar si no cabe
 const r=grande?BF.rb:BF.rs,d=grande?-(BF.rb-BF.rs):BF.rb-BF.rs
 for(const [dx,dy] of [[0,d],[0,0],[0,d/2],[-2,d],[2,d],[-3,d-2],[3,d-2],[0,d-3]])
  if(!boteMuros(L,b.x+dx-r,b.y+dy-r,b.x+dx+r,b.y+dy+r).length){b.x+=dx;b.y+=dy;b.big=grande;return true}
 return false
}
// Un paso de física (1/60 s). inp={l,r,u}. Deja en b.ev lo que pasó; no toca el nivel.
function botePaso(L,b,inp,dt){
 const ev=b.ev||(b.ev=[]);ev.length=0
 let r=b.big?BF.rb:BF.rs,f=boteAgua(L,b,r),q
 const want=(inp.r?1:0)-(inp.l?1:0),top=BF.vx*(1-.35*f)
 if(want)b.vx=bcl(b.vx+want*BF.ac*dt,-top,top)
 else{const s=Math.sign(b.vx);b.vx-=s*BF.fr*dt;if(Math.sign(b.vx)!==s)b.vx=0}
 b.vy+=BF.g*(1-(b.big?2.1:.55)*f)*dt
 if(f>0)b.vy*=1-3*f*dt
 b.vy=bcl(b.vy,-200,BF.caida)
 if(b.big&&inp.u&&f>.15&&f<.75&&b.vy>-30){b.vy=-BF.jb*.85;ev.push('salto')} // sale saltando del agua
 b.px=b.x;b.py=b.y;b.suelo=false
 b.x+=b.vx*dt;q=boteMuros(L,b.x-r,b.y-r,b.x+r,b.y+r)
 if(q.length&&b.vx){b.x=b.vx>0?Math.min(...q.map(o=>o[0]))-r-1e-4:Math.max(...q.map(o=>o[2]))+r+1e-4;b.vx=0}
 b.y+=b.vy*dt;q=boteMuros(L,b.x-r,b.y-r,b.x+r,b.y+r)
 if(q.length){
  if(b.vy>=0){
   const o=q.reduce((m,o)=>o[1]<m[1]?o:m),imp=b.vy;b.y=o[1]-r-1e-4;b.suelo=true
   if(o[4]==='T'){b.vy=-(inp.u?BF.jtu:BF.jt);ev.push('boing')}
   else if(inp.u){b.vy=-(b.big?BF.jb:BF.js)*(1-.4*f);ev.push('salto')}
   else if(imp>50){b.vy=-imp*.4;ev.push('bote')}
   else b.vy=0
  }else{b.y=Math.max(...q.map(o=>o[3]))+r+1e-4;b.vy=0}
 }
 // pinchos, infladores y vidas (la caja se achica un poco: tocar de refilón no mata)
 const x0=b.x-r+.7,x1=b.x+r-.7,y0=b.y-r+.7,y1=b.y+r-.7
 for(let ty=Math.floor(y0/BT);ty<=Math.floor(y1/BT);ty++)for(let tx=Math.floor(x0/BT);tx<=Math.floor(x1/BT);tx++){
  const k=boteTile(L,tx,ty),X=tx*BT,Y=ty*BT
  if(k==='^'&&x1>X+1&&x0<X+7&&y1>Y+3||k==='v'&&x1>X+1&&x0<X+7&&y0<Y+5)ev.push('muere')
  else if(k==='P'&&!b.big){if(boteTam(L,b,true))ev.push('infla')}
  else if(k==='D'&&b.big){boteTam(L,b,false);ev.push('desinfla')}
  else if(k==='L')ev.push(['vida',tx,ty])
 }
 r=b.big?BF.rb:BF.rs
 L.aros.forEach((a,i)=>{
  if(a.got)return
  if(a.v){const c=a.x+4;if(b.px!==b.x&&(b.px-c)*(b.x-c)<=0&&b.y-r>=a.lo-.3&&b.y+r<=a.hi+.3)ev.push(['aro',i])}
  else{const c=a.y+4;if(b.py!==b.y&&(b.py-c)*(b.y-c)<=0&&b.x-r>=a.lo-.3&&b.x+r<=a.hi+.3)ev.push(['aro',i])}
 })
 L.flags.forEach((g,i)=>{if(!g.got&&b.x+r>g.x+1&&b.x-r<g.x+7&&b.y+r>g.y&&b.y-r<g.y+BT)ev.push(['flag',i])})
 const p=L.puerta;if(p&&p.open&&b.x+r>p.x+2&&b.x-r<p.x+6&&b.y+r>p.y+2&&b.y-r<p.y+16)ev.push('meta')
 if(b.y-r>L.h*BT)ev.push('muere')
 return ev
}
function boteBichos(L,dt){ // los erizos van y vienen hasta chocar
 for(const e of L.en){
  const nx=e.x+e.vx*dt,ny=e.y+e.vy*dt
  if(boteMuros(L,nx-3.9,ny-3.9,nx+3.9,ny+3.9).length){e.vx=-e.vx;e.vy=-e.vy}else{e.x=nx;e.y=ny}
 }
}
// ==FIN MOTOR==
/* Dibujo: piedra verde sobre cielo de atardecer, burbujas para inflar y desinflar, erizos morados */
const BOTE_ART=(()=>{
 const A=(rows,pal)=>art(rows,pal),P={a:'#27433a',b:'#3f6f5c',c:'#7fb39b'}
 const piedra=[A(['cccccccb','cbbbbbba','cbbbbbba','cbbabbba','cbbbbbba','cbbbbbba','cbbbbbba','baaaaaaa'],P),A(['cccccccb','cbbbbbba','cbbbbbba','cbbbbbba','cbbbbbba','cbbbbaba','cbbbbbba','baaaaaaa'],P)]
 const pin=['........','........','..w...w.','..s...s.','.sss.sss','.sks.sks','skkkskkk','kkkkkkkk'],PP={w:'#ffffff',s:'#9aa6b8',k:'#3c4658'}
 const bur=(c,m)=>A(['..bbbb..','.bbbbbb.',m?'bbbbbbbb':'bbbwwbbb','bwwwwwwb','bwwwwwwb',m?'bbbbbbbb':'bbbwwbbb','.bbbbbb.','..bbbb..'],{b:c,w:'#ffffff'})
 const big=[];for(let y=0;y<15;y++){let r='';for(let x=0;x<15;x++){const d=Math.hypot(x-7,y-7);r+=d>7.4?'.':Math.hypot(x-4.5,y-4.5)<2.2?'k':d>6.2&&x+y>15?'s':'w'}big.push(r)}
 const eriz=[['....k....','.k.....k.','...ppp...','..ppppp..','kkpwpwpkk','..ppppp..','...ppp...','.k.....k.','....k....'],['k.......k','.k..k..k.','...ppp...','..ppppp..','.kpwpwpk.','..ppppp..','...ppp...','.k..k..k.','k.......k']]
 const aro=(c,d)=>{const v=['.oo.',...Array(14).fill('d..o'),'.dd.'];return {v:A(v,{o:c,d}),h:A(v[0].split('').map((_,x)=>v.map(r=>r[x]).join('')),{o:c,d})}}
 return {piedra,pin:A(pin,PP),pinT:A([...pin].reverse(),PP),
  resorte:A(['rrrrrrrr','rwwwwwwr','.k.k.k.k','k.k.k.k.','.k.k.k.k','k.k.k.k.','gggggggg','gggggggg'],{r:'#e2473c',w:'#ffb0a6',k:'#3a3a48',g:'#6d7a86'}),
  infla:bur('#3f8fe0'),desinfla:bur('#f08a24',1),
  grande:A(big,{w:'#e2473c',k:'#ffc6bd',s:'#a92a22'}),vida:A(['.www.','wkwww','wwwww','wwwww','.www.'],{w:'#e2473c',k:'#ffc6bd'}),
  eriz:eriz.map(r=>A(r,{p:'#8b4bb8',w:'#ffffff',k:'#2a1638'})),oro:aro('#f6c33a','#b07a0e'),gris:aro('#c9c2b8','#8a847c')}
})()
let bote=null
function boteNuevo(lv=0){bote={vidas:3,pts:0};boteCarga(lv);boteJuego()}
function boteCarga(lv){
 const g=bote;g.lv=lv;g.L=boteNivel(lv);g.spawn={...g.L.ini};g.pts0=g.pts;g.fase='intro';g.t=1.8;g.acc=0;g.chispa=[];boteSale()
 if(lv>(S.boteMax||0)){S.boteMax=lv;store()}
}
function boteSale(){bote.b={x:bote.spawn.x,y:bote.spawn.y,vx:0,vy:0,big:false,ev:[]}}
function boteMuere(){
 const g=bote;g.vidas--;g.fase='muere';g.t=1.1;g.roto={x:g.b.x,y:g.b.y}
 PIT.mal()
}
function boteFin(){const p=bote.pts;bote=null;pop();gameOver(p,'bote',()=>boteNuevo(0))}
function boteJuego(){
 const s={raw:true,game:true,mute:true,blur(){pop()},
  key(k){if(['rs','ls','*','end'].includes(k))pop();else if(bote?.fase==='intro'&&k==='ok')bote.t=0},
  tick(d){
   const g=bote;if(!g)return
   if(g.fase!=='juego'){
    if((g.t-=d)>0)return
    if(g.fase==='intro')g.fase='juego'
    else if(g.fase==='muere'){if(g.vidas<=0)return boteFin();boteSale();g.fase='juego'}
    else if(g.fase==='meta'){if(g.lv+1<BOTE_NIVELES.length)boteCarga(g.lv+1);else{g.fase='gana';g.t=3;PIT.gran()}}
    else if(g.fase==='gana')boteFin()
    return
   }
   const inp={l:on('4')||on('1')||on('7'),r:on('6')||on('3')||on('9'),u:on('2')||on('1')||on('3')||on('5')||held.has('ok')}
   g.acc=Math.min(g.acc+Math.max(0,d),.1)
   while(g.acc>=1/60&&g.fase==='juego'){
    g.acc-=1/60;boteBichos(g.L,1/60)
    const L=g.L,b=g.b
    for(const e of botePaso(L,b,inp,1/60)){
     if(e==='muere'){boteMuere();break}
     else if(e==='meta'){g.fase='meta';g.t=2;g.pts+=2500;PIT.gran();break}
     else if(e==='boing')PIT.toque()
     else if(e==='infla')PIT.toque()
     else if(e==='desinfla')PIT.toque()
     else if(e[0]==='aro'){const a=L.aros[e[1]];a.got=true;L.falta--;g.pts+=500;g.chispa.push({x:a.x+(a.v?4:8),y:a.y+(a.v?8:4),t:.5})
      PIT.bien()
      if(!L.falta&&L.puerta){L.puerta.open=true}}
     else if(e[0]==='flag'){const f=L.flags[e[1]];f.got=true;g.spawn={x:f.x+4,y:f.y+BT-BF.rs-1e-4};g.pts+=250;PIT.bien()}
     else if(e[0]==='vida'){L.g[e[2]][e[1]]='.';g.vidas=Math.min(5,g.vidas+1);g.pts+=1000;PIT.bien()}
    }
    if(g.fase!=='juego')break
    const r=b.big?BF.rb:BF.rs
    if(L.en.some(e=>Math.abs(e.x-b.x)<r+2.6&&Math.abs(e.y-b.y)<r+2.6))boteMuere()
   }
   for(const p of g.chispa)p.t-=d;g.chispa=g.chispa.filter(p=>p.t>0)
  },
  draw(){
   const g=bote;if(!g)return
   if(g.fase==='intro'){paper();center('Nivel '+(g.lv+1),5);center(g.L.n,21,dim,0);c.drawImage(BOTE_ART.oro.v,36,38);txt('× '+g.L.aros.length,44,40,ink,1);return}
   const L=g.L,b=g.b,A=BOTE_ART,cx=Math.round(bcl(b.x-48,0,L.w*BT-96)),cy=Math.round(bcl(b.y-30,0,L.h*BT-56)),bob=Math.round(Math.sin(T*4))
   shade(0,56,['#fde7c8','#f6c999'])
   c.save();c.beginPath();c.rect(0,0,96,56);c.clip();c.translate(-cx,-cy)
   const tx0=Math.floor(cx/BT),ty0=Math.floor(cy/BT)
   for(let ty=ty0;ty<=ty0+7&&ty<L.h;ty++)for(let tx=tx0;tx<=tx0+12&&tx<L.w;tx++){
    const k=L.g[ty][tx],X=tx*BT,Y=ty*BT
    if(k==='#')c.drawImage(A.piedra[(tx*7+ty*3)%5?0:1],X,Y)
    else if(k==='^')c.drawImage(A.pin,X,Y);else if(k==='v')c.drawImage(A.pinT,X,Y)
    else if(k==='T')c.drawImage(A.resorte,X,Y)
    else if(k==='P')c.drawImage(A.infla,X,Y+bob);else if(k==='D')c.drawImage(A.desinfla,X,Y+bob)
    else if(k==='L')c.drawImage(heart,X,Y+1+bob)
   }
   const p=L.puerta
   if(p){if(p.open){rect(p.x+1,p.y,6,16,'#14101c');if(T%.6<.4)for(let i=0;i<3;i++)rect(p.x+2+((T*7+i*3)|0)%4,p.y+3+i*4,1,1,'#fff4a8');rect(p.x,p.y-1,8,1,'#ffd84a')}
    else{rect(p.x+1,p.y,6,16,'#7a5232');for(let y=p.y+3;y<p.y+16;y+=4)rect(p.x+1,y,6,1,'#5a3a20');rect(p.x+5,p.y+8,1,2,'#ffd84a')}}
   for(const f of L.flags){rect(f.x+2,f.y+1,1,7,'#5b4a3a');const col=f.got?'#46b04a':'#ff7a2e',w=T*5%2<1?0:1;rect(f.x+3,f.y+1,4-w,1,col);rect(f.x+3,f.y+2,3,1,col);rect(f.x+3,f.y+3,2-w,1,col)}
   const aros=(frente)=>{for(const a of L.aros){const im=(a.got?A.gris:A.oro)[a.v?'v':'h'];if(a.v)c.drawImage(im,frente?2:0,0,2,16,a.x+2+(frente?2:0),a.y,2,16);else c.drawImage(im,0,frente?2:0,16,2,a.x,a.y+2+(frente?2:0),16,2)}}
   aros(false)
   for(const e of L.en)c.drawImage(A.eriz[T*6%2<1?0:1],Math.round(e.x-4.5),Math.round(e.y-4.5))
   if(g.fase==='muere'){const k=(1.1-g.t)*18;for(let i=0;i<8;i++)rect(g.roto.x+Math.cos(i*.785)*k-1,g.roto.y+Math.sin(i*.785)*k-1,2,2,i&1?'#e2473c':'#ffc6bd')}
   else if(b.big)c.drawImage(A.grande,Math.round(b.x-7.5),Math.round(b.y-7.5));else c.drawImage(ballS,Math.round(b.x-3.5),Math.round(b.y-3.5))
   aros(true)
   for(const s of g.chispa){const k=(.5-s.t)*14;for(let i=0;i<4;i++)rect(s.x+Math.cos(i*1.57+.78)*k,s.y+Math.sin(i*1.57+.78)*k,1,1,'#fff4a8')}
   for(const w of L.agua){const x=w[0]*BT,y=w[1]*BT,ww=(w[2]-w[0]+1)*BT,hh=(w[3]-w[1]+1)*BT;c.globalAlpha=.5;rect(x,y,ww,hh,'#2f7fd0');c.globalAlpha=1;for(let i=0;i<ww;i+=4)rect(x+i+((T*3|0)%2)*2,y,2,1,'#cfeaff')}
   c.restore()
   rect(0,56,96,12,'#1e2a3a')
   for(let i=0;i<g.vidas;i++)c.drawImage(A.vida,2+i*6,59)
   rect(34,57,2,1,'#f6c33a');rect(33,58,1,9,'#b07a0e');rect(36,58,1,9,'#f6c33a');rect(34,67,2,1,'#b07a0e');txt(L.falta,40,56,L.falta?white:'#9be38f',1)
   const n=String(g.pts).padStart(8,'0');txts(n,94-n.length*4,60,white)
   if(g.fase==='meta'||g.fase==='gana'){rect(0,18,96,20,'#fff9ef');rect(0,18,96,1,ink);rect(0,37,96,1,ink);center(g.fase==='gana'?'¡Lo lograste!':'¡Nivel superado!',22)}
  }}
 push(s)
}
function boteElige(){open('Elegir nivel',()=>BOTE_NIVELES.slice(0,(S.boteMax||0)+1).map((n,i)=>({t:(i+1)+'. '+n.n,do(){pop();boteNuevo(i)}})))}
function boteMenu(){
 S.best.bote??=0
 open('Rebote',()=>entries([...bote?[['Continuar',boteJuego],['Reiniciar nivel',()=>{bote.pts=bote.pts0;boteCarga(bote.lv);boteJuego()}]]:[],['Juego nuevo',()=>boteNuevo(0)],...(S.boteMax||0)>0?[['Elegir nivel',boteElige]]:[],
  ['Récord',()=>toast('Récord: '+S.best.bote,'bote',2)],
  ['Ayuda',()=>reader('Ayuda','Mueve la pelota con 4 y 6 o las flechas. Salta con 2, 5 o la flecha de arriba; si la mantienes, sigue saltando.\nPasa por todos los aros para abrir la puerta.\nLas banderas guardan dónde reapareces. Los pinchos y los erizos la revientan.\nLa burbuja azul la infla: flota en el agua y salta más, pero no cabe por los aros ni por los pasillos bajos. La naranja la desinfla.\nLos resortes lanzan alto; con 2, más.\nLos corazones dan una vida.')]]))
}
