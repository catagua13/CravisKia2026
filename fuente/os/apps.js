
/* ================= APPS DE HOY EN PANTALLA DE 96x68 =================
   Apps propias de CRAVIS con contenido inventado. */
Object.assign(DRAW,{
 pan:g=>{g.l(12,12,24,22,3.4,'#2b2c36');g.d(11,11,10.5,'#32343f');g.d(11,11,8.6,'#565a6c')},
 egg:g=>{g.d(12,12,10,'#fffdf6',7.5);g.d(8,9,6,'#fffdf6');g.d(16,15,6,'#fffdf6',5);g.d(13,11.5,4,'#ffb02b');g.d(11.8,10.2,1.2,'#ffe0a0')},
 palm:g=>{g.l(12,10,9,24,2.4,'#6d4526');for(let [x,y] of [[2,8],[4,2],[12,1],[20,3],[23,9]])g.l(12,9,x,y,2.6,'#2f7a44')},
 phones:g=>{g.d(3,13,3,red,4);g.d(21,13,3,red,4);for(let a=0;a<=18;a++){let u=Math.PI+a*Math.PI/18;g.d(12+Math.cos(u)*9.5,12+Math.sin(u)*10,1.2,red)}}})
const CUMBIA=RINGS[8][1],x2=(s,n=2)=>Array(n).fill(s).join(' ')
const TRACK={cumbia:CUMBIA,
 lofi:['76: 4e5 8g5 8b5 4a5 8g5 8e5 4d5 8f5 8a5 2g5','76: 2a2 2e3 2d3 2g2','76: '+x2('8k 8h 8s 8h 8k 8h 8s 8h')],
 regue:['96: 8a5 8e5 8a5 8c6 8a5 8f5 8a5 8c6 8g5 8e5 8g5 8c6 8b5 8g5 8d5 8g5','96: 4a2 4a2 4f2 4f2 4c3 4c3 4g2 4g2','96: '+x2('16k 16p 16h 16s 16k 16p 16s 16p',4)],
 synth:['100: 4a5 8e5 8a5 4b5 8g5 8b5 4c6 8a5 8e5 2d5','100: '+['a2','g2','f2','g2'].map(n=>x2('8'+n,4)).join(' '),'100: '+x2('8k 8h 8s 8h',4)],
 balada:['70: 4g5 4e5 4c5 4e5 4a5 2g5 4p','70: 2c3 2e3 2f3 2g3'],
 salsa:['180: 8c5 8e5 8g5 8c6 8p 8g5 8c6 8g5 8b4 8d5 8g5 8b5 8p 8g5 8b5 8g5','180: 4p 4c3 2g2 4p 4g2 2d3','180: '+x2('8h 8p 8h 8h 8s 8h 8h 8k')],
 tekno:['126: 8a5 8p 8a5 8c6 8p 8a5 8g5 8p 8f5 8p 8f5 8a5 8p 8g5 8e5 8p','126: '+['a','a','f','e'].map(n=>x2(`16${n}2 16${n}3`,4)).join(' '),'126: '+x2('8k 8h',8)]}
const tune_=k=>sing('music',TRACK[k],{vol:VOL[S.media]*.8,loop:true,id:k})

/* ---------- Escenas animadas para los videos ---------- */
const hsl=(h,s,l)=>`hsl(${((h%360)+360)%360} ${s}% ${l}%)`
function ray(x,y,u,v,w,col){let n=Math.ceil(Math.hypot(u-x,v-y)*1.5)||1;for(let i=0;i<=n;i++)rect(x+(u-x)*i/n-w/2+.5,y+(v-y)*i/n-w/2+.5,w,w,col)}
const SCENE={
 dog(t){
  let k=Math.floor(t*3.3),b=t*3.3%1;for(let y=0;y<4;y++)for(let x=0;x<6;x++)rect(x*16,y*17,16,17,hsl(x*47+y*71+k*83,55,(x+y+k)&1?38:52))
  c.fillStyle='#ffffff22';c.beginPath();c.moveTo(20+k%3*28,0);c.lineTo(8+k%3*24,68);c.lineTo(44+k%3*20,68);c.fill()
  rect(28,61,30,3,'#0004');c.save();if(k&1){c.translate(87,0);c.scale(-1,1)}stamp('dog',26,22-Math.round(Math.abs(Math.sin(b*Math.PI))*6),36);c.restore();for(let i=0;i<3;i++)txt('♪',8+i*28+Math.sin(t*3+i)*3,(50-(t*18+i*23)%60)|0,white)
 },
 cat(t){
  rect(0,0,96,68,'#272b45');rect(5,5,50,40,'#8a6a4a');rect(7,7,46,36,'#4a5d86');for(let i=0;i<22;i++){let x=(i*37)%44,y=(i*23+t*60*(1+i%3*.3))%34;rect(8+x,8+y,1,3,'#a9c4ea')}rect(29,7,2,36,'#8a6a4a');rect(7,24,46,2,'#8a6a4a')
  rect(0,56,96,12,'#5d4030');rect(0,56,96,1,'#8a6248');stamp('plant',4,40,18);let y=24+Math.round(Math.sin(t*4.8)*1.4);stamp('cat',44,y,36);stamp('phones',44,y-2,36,false)
 },
 egg(t){
  t%=9;for(let i=0;i<7;i++)rect(0,i*10,96,10,i&1?'#b96f3a':'#c67b43');stamp('pan',14,2,62)
  let n=Math.min(36,t<1?0:Math.round(12+(t-1)*12));if(t<1)stamp('egg',34,-14+t*36,12);else{stamp('egg',42-n/2,31-n/2,n);for(let i=0;i<10;i++){let a=i*.63+Math.floor(t*9)*1.7;rect(42+Math.cos(a)*(n/2+2),31+Math.sin(a)*(n/2),1,1,'#ffe9a8')}}
  if(t>4.5&&t<6.5)for(let i=0;i<9;i++)rect(30+(i*13)%26,(t*50+i*9)%26+4,1,1,white);if(t>2)for(let i=0;i<3;i++)for(let j=0;j<8;j++)rect(30+i*11+Math.sin(j*.8+t*4+i)*2,14-j-(t*6%4),1,1,'#fff8')
 },
 goal(t){
  t%=3.6;for(let i=0;i<5;i++)rect(0,14+i*12,96,12,grass[i&1]);rect(0,0,96,14,'#3b4468');for(let i=0;i<60;i++)rect((i*29)%96,1+(i*7)%11,2,2,hsl(i*57,50,55))
  rect(24,12,48,1,white);rect(24,12,1,18,white);rect(71,12,1,18,white);for(let y=14;y<30;y+=3)for(let x=26;x<71;x+=3)rect(x,y,1,1,'#e8ecd8')
  let k=clamp((t-.7)/.9,0,1),kx=48+(k>.35?(k-.35)*18:0),s=k?1:0;c.drawImage(sprite(kits.GER,'dn'),kx-4,23);for(let i=0;i<3;i++)c.drawImage(sprite(kits.CHN,'up'),34+i*7,37-(k>.1&&k<.5?3:0));c.drawImage(sprite(kits.BRA,'up',t<.7?1+(t*8|0)%2:0),58+(t<.7?(.7-t)*14:0),55)
  let x=58-26*Math.sin(k*Math.PI*.62)+k*4,y=58-42*k;if(k===1){x=34;y=24}c.drawImage(orb,Math.round(x)-2,Math.round(y)-2);if(t>1.6){let w=width2('¡GOOOL!',1);txt2('¡GOOOL!',(96-w)/2,15+Math.sin(t*14)*2,ink,1);txt2('¡GOOOL!',(96-w)/2-1,14+Math.sin(t*14)*2,'#ffe23a',1)}
 },
 road(t){
  shade(0,38,['#1a0b3a','#5a1a6a','#d23c7a','#ff9a5a']);for(let y=0;y<26;y++)if(y<14||y%4>1){let w=Math.sqrt(169-(y-13)**2);rect(48-w,9+y,w*2,1,y<12?'#ffe27a':'#ff8a5c')}
  rect(0,36,96,32,'#170a30');for(let i=-9;i<10;i++)ray(48+i*5,36,48+i*26,68,1,'#b12fa0');for(let i=0;i<7;i++){let k=((i+t*1.6)%7)/7;rect(0,36+k*k*32,96,1,'#ff4fb4')}
  stamp('car',32+Math.round(Math.sin(t*1.3)*8),38+(t*9%2|0),28)
 },
 beach(t){
  shade(0,40,['#f7a24b','#fb7d62','#f3c08a']);for(let y=-12;y<=12;y++){let w=Math.sqrt(144-y*y);rect(52-w,28+y,w*2,1,'#fff0b0')}
  shade(38,20,['#c9657a','#5a6fa8','#3f88b8']);for(let i=0;i<26;i++){let y=39+i%9*2;rect(52+Math.sin(i*9+t*1.5)*(4+y-38)-3,y,5-(i%3),1,'#ffe3a0')}
  let w=54+Math.sin(t*1.2)*3;rect(0,w,96,14,'#e6c48a');rect(0,w,96,1,white);rect(0,w+2,96,1,'#f6e4bd');stamp('palm',-2,20,40)
 },
 dance(t){
  let k=Math.floor(t*3.2);rect(0,0,96,68,hsl(k*67,70,62));for(let i=0;i<6;i++)rect(0,i*12+(k&1)*6,96,5,'#ffffff30');rect(0,60,96,8,'#0003')
  const man=(x,p,col)=>{let [ax,ay,bx,by,lx,rx,h]=[[-9,-12,9,-12,-5,5,0],[-11,2,8,-13,-7,4,2],[-8,-13,11,2,-4,7,2],[-10,-5,10,-5,-8,8,4]][p],y=32+h;ray(x,y-6,x,y+9,5,col);rect(x-3,y-17,7,8,col);ray(x,y-5,x+ax,y+ay,3,col);ray(x,y-5,x+bx,y+by,3,col);ray(x,y+8,x+lx,60,3,col);ray(x,y+8,x+rx,60,3,col)}
  man(30,k%4,'#1c1021');man(66,(k+2)%4,'#1c1021')
 },
 balls(t){rect(0,0,96,68,'#14121f');for(let i=0;i<14;i++){let x=48+Math.cos(t*(.9+i*.05))*(38),y=5+i*4.3;rect(8,y+1,80,1,'#2b2842');rect(x-2,y,4,3,hsl(i*26,85,62));rect(x-1,y-1,2,5,hsl(i*26,85,62))}}
}
const PHOTO={coffee:['#f3d9b8','#b98a60'],cake:['#d8f0f6','#f7c6d8'],burger:['#ffe08a','#f2a23a'],shoe:['#c8d4f4','#7f8fd0'],plant:['#f6efdc','#c8dcb8'],cat:['#f7d0dc','#b99ad8'],dog:['#bfe6f7','#8ac68a'],pizza:['#ffd0b0','#e0685a']}
function photo(id,x,y,w,h){
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
 if(SCENE[id]){c.translate(x,y-(68-h>>1)-({cat:9,road:9}[id]||0));SCENE[id](2.9)}else{shade(y,h,PHOTO[id],x,w);let n=Math.min(h-6,38);rect(x+w/2-n/2,y+h-5,n,2,'#0002');stamp(id,x+(w-n)/2,y+(h-n)/2-1,n)}
 c.restore()
}

/* ---------- Piezas comunes ---------- */
const few=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e3?(n/1e3).toFixed(n<1e4?1:0).replace('.0','')+'K':String(n)
const liked=k=>!!S.like[k],like=k=>{if(liked(k))delete S.like[k];else{S.like[k]=1;good()}store()}
const heartO=bmp('.ww.ww./w..w..w/w.....w/w.....w/.w...w./..w.w../...w...',white),heartD=bmp('.ww.ww./w..w..w/w.....w/w.....w/.w...w./..w.w../...w...',ink),bubble=bmp('.wwwww./w.....w/w.k.k.w/w.....w/.wwwww./.ww..../.w.....',white,white),bubbleD=bmp('.wwwww./w.....w/w.k.k.w/w.....w/.wwwww./.ww..../.w.....',ink,ink),thumb=bmp('...w..../..ww..../..w...../wwwwwww./w.wwwwww/w.wwwww./wwwwwww./w.wwww..',white),again_=bmp('.w...../wwwwww./.w...w./.w...w./.wwwwww/.....w.')
const mark=(k,x,y,dark)=>c.drawImage(liked(k)?heart:dark?heartD:heartO,x,y)
function brand(col,s,ic,n=''){rect(0,0,96,12,col);let x=2;if(ic){stamp(ic,1,1,10,false);x=13}line(s,x,0,94-x-(n?n.length*4+2:0),white,false,0);if(n)txts(n,95-n.length*4,4,'#fffc')}
function launch(ic,col,f){push({raw:true,draw(){rect(0,0,96,68,col);stamp(ic,32,14-Math.round(Math.max(0,.25-this.age)*40),32,false);for(let i=0;i<3;i++)rect(41+i*6,56,2,2,(T*5|0)%3===i?white:'#fff6')},key(k){if(k==='rs')pop()},tick(){if(this.age>.8){pop();f()}}})}
function web(u){url='https://www.'+u;toast('Abriendo '+u,'apps',1.2)}
let banner=null
function notify(ic,text){banner={ic,text,t:3.4};alertTone();idle=0}
const APPS=[['CravisTok','tiktok','#2a0e2e',()=>tiktok()],['CravisGram','insta','#0f8f83',()=>insta()],['CravisBook','face','#4b3fbf',()=>facebook()],['CravisApp','whats','#1559b8',()=>whatsapp()],
 ['CravisTube','tube','#fff3e6',()=>youtube()],['CravisFy','spot','#2a0f1c',()=>spotify()],['CravisX','equis','#1b2240',()=>equis()]]
const apps=()=>shelf(APPS.map(([t,ic,col,f])=>({t,ic,do:()=>launch(ic,col,f)})))
const comments=(key,a)=>()=>open('Comentarios',()=>[{t:'Comentar...',do:()=>editor({title:'Comentar',max:60,ok:'Publicar',done(v){(S.chat['#'+key]??=[]).push(v);store();pop();toast('Publicado','write',.9)}})},...(S.chat['#'+key]||[]).map(m=>'Tú: '+m).concat(a).map(m=>({t:m,do:()=>reader('Comentario',m)}))])

/* ---------- CravisTok ---------- */
const VIDEOS=[
 ['firulais_ok','Cuando suena la cumbia en la casa','dog','cumbia',482000,['El mejor bailarín','Mi perro viendo esto: ya mismo','Le falta el sombrero','Jajaja no puedo']],
 ['gato.lofi','POV: llueve y no hay tarea','cat','lofi',91300,['Paz mental','¿Dónde compro los audífonos?','Yo a las 3 am']],
 ['cocina_en_1','Huevo frito perfecto en 9 segundos','egg','salsa',1300000,['El mío se quema','Con arroz es vida','Le faltó sal']],
 ['golazos.24','Tiro libre por encima de la barrera','goal','tekno',765000,['Golazo','El arquero ni se movió','Yo en el Soccer League']],
 ['los_pasos','Reto: hazlo con tu primo','dance','regue',228000,['Mi primo se cayó','Parte 2 por favor','Me dolió la espalda']],
 ['retro.ola','Manejando en 2005 con tonos polifónicos','road','synth',54100,['Qué recuerdos','Pásame el tono por infrarrojo','Nivel nostalgia: 100']],
 ['playa.ya','Necesito vacaciones urgente','beach','balada',17800,['Llévame','Yo en la oficina viendo esto','Se siente el calor']],
 ['satisfactorio','No puedes dejar de mirar','balls','synth',2100000,['Llevo 20 minutos aquí','Hipnótico','Mi batería: 1%']]]
function tiktok(){
 let i=0,t0=0,slide=0,burst=0
 const show=n=>{i=(n+VIDEOS.length)%VIDEOS.length;t0=0;s.still=0;tune_(VIDEOS[i][3])},key=()=>'tt'+VIDEOS[i][0]
 const s={raw:true,mute:true,open:()=>show(0),back:()=>tune_(VIDEOS[i][3]),quit:()=>cut('music'),
  tick(d){t0+=d;burst-=d;slide-=Math.sign(slide)*Math.min(Math.abs(slide),d*5)},
  draw(){
   let y=Math.round(slide*68),v=VIDEOS[i];c.save()
   if(y){c.translate(0,y);SCENE[v[2]](t0);c.translate(0,-Math.sign(y)*68);SCENE[VIDEOS[(i-Math.sign(y)+VIDEOS.length)%VIDEOS.length][2]](2)}else SCENE[v[2]](t0)
   c.restore();if(y)return
   c.globalAlpha=.75;shade(38,30,['#0000','#000b','#000']);c.globalAlpha=1
   let r=(a,y,n)=>{c.drawImage(a,86,y);n=few(n);txts(n,96-n.length*4,y+9,ink);txts(n,95-n.length*4,y+8,white)}
   r(liked(key())?heart:heartO,14,v[4]+liked(key()));r(bubble,32,Math.round(v[4]/61)+(S.chat['#'+key()]?.length||0))
   let shadow=(q,y)=>{line(q,3,y+1,80,ink,true,0);line(q,2,y,80,white,true,0)};shadow('@'+v[0]+(S.follow[v[0]]?' °':''),44);shadow(v[1],55)
   if(burst>0){let k=Math.round(3-burst*3);txt2('♥',40-k,14-k*4,red,1,3)}rect(0,67,96*(t0%12)/12,1,white)
  },
  key(k){
   if(k==='down'||k==='8'){show(i+1);slide=1}else if(k==='up'||k==='2'){show(i-1);slide=-1}
   else if(k==='ok'||k==='5'||k==='0'){if(!liked(key()))burst=.9;like(key())}
   else if(k==='rs')pop();else if(k==='right'||k==='6')comments(key(),VIDEOS[i][5])()
   else if(k==='ls'){let u=VIDEOS[i][0];open('CravisTok',()=>entries([[liked(key())?'Quitar me gusta':'Me gusta',()=>{pop();like(key())}],['Comentarios',comments(key(),VIDEOS[i][5])],[S.follow[u]?'Dejar de seguir':'Seguir',()=>{S.follow[u]=!S.follow[u];store();pop();toast(S.follow[u]?'Siguiendo a '+u:'Ya no sigues a '+u,'tiktok',1.1)}],['Salir',()=>pop(2)]]))}
  }}
 push(s)
}

/* ---------- CravisGram ---------- */
const FOTOS=[['andrea.foto','coffee','Café y lunes',128,4],['viaje.y.mar','beach','Sin filtro',3402,'palm'],['carlos10','goal','Golazo de ayer, quedó grabado',96,3],['cocina.mama','cake','Para el cumple de la abuela',211,0],['michi.oficial','cat','Modo lunes activado',15800,'cat'],['burger.loca','burger','Hoy 2x1 hasta las 8',742,'burger'],['leo_sk8','shoe','Estreno!',154,5],['plantitas','plant','Se llama Ramona',503,'plant']]
function insta(){
 let i=0;const all=()=>[...S.fotos.map(f=>['tu_usuario',f.p,f.m,f.l,7,f.t]),...FOTOS],key=p=>'ig'+(p[5]||p[0])
 const post=()=>pickPhoto(p=>editor({title:'Texto',max:60,ok:'Publicar',menu(e){let f={p,m:e.txt.trim()||' ',l:0,t:Date.now()};S.fotos.unshift(f);S.fotos.length=Math.min(S.fotos.length,12);store();pop();i=1;toast('Foto publicada','insta',1.1);[6,11,19,30].forEach(q=>later(q,()=>{f.l+=1+(rnd()*9|0);store()}));later(12,()=>notify('insta',pick(S.contacts.map(q=>q.n).concat('andrea.foto'))+': le gustó tu foto'))}}))
 const s={raw:true,
  draw(){
   let a=all();i=clamp(i,0,a.length);rect(0,0,96,54,white)
   if(!i){
    brand('#0f8f83','CravisGram','insta');for(let j=0;j<4;j++){let x=2+j*23.5,on=j>0&&!S.follow['h'+j];for(let k=0;k<44;k++)rect(x+10+Math.cos(k/7)*10.5,26+Math.sin(k/7)*10.5,2,2,on?hsl(150+k*2,70,44):'#c9c6dc');stamp(j?faceId(FOTOS[[0,0,2,6][j]][4]):'f7',x+3,19,15,false)}
    txt('Historias',2,40,dim);let n=a.length+' fotos';txt(n,85-width(n),40,dim);for(let k=0;k<4;k++)rect(87+k,45+k,7-k*2,1,dim)
   }else{
    let p=a[i-1];photo(p[1],0,11,96,43);rect(0,0,96,11,white);stamp(faceId(p[4]),1,0,10,false);line(p[0],13,-1,66,ink,true,0);txts(i+'/'+a.length,96-(i+'/'+a.length).length*4,4,dim)
    c.globalAlpha=.6;rect(0,43,96,11,ink);c.globalAlpha=1;mark(key(p),2,45);let n=few(p[3]+liked(key(p)));txts(n,11,46,white);line(p[2],14+n.length*4,43,80-n.length*4,white,true,0)
   }
   soft('Opciones',i?'Atrás':'Salir')
  },
  key(k){
   let a=all(),p=a[i-1]
   if(k==='down'||k==='8'||k==='right'){i=Math.min(a.length,i+1);s.still=0}else if(k==='up'||k==='2'||k==='left'){i=Math.max(0,i-1);s.still=0}
   else if(k==='ok'||k==='5')p?like(key(p)):stories()
   else if(k==='rs'){if(i)i=0;else pop()}
   else if(k==='ls')open('CravisGram',entries([...(p?[[liked(key(p))?'Quitar me gusta':'Me gusta',()=>{pop();like(key(p))}],['Comentarios',comments(key(p),['Qué lindo!','Yo quiero','Jajaja'])]]:[]),['Ver historias',()=>{pop();stories()}],['Publicar foto',()=>{pop();post()}],...(p?.[5]?[['Borrar foto',()=>{S.fotos=S.fotos.filter(f=>f.t!==p[5]);store();pop()}]]:[]),['Salir',()=>pop(2)]]))
  }}
 push(s)
}
const ROLLO=['dog','cat','coffee','pizza','burger','cake','plant','shoe','beach','road','dance','goal']
function pickPhoto(done){let s=grid('',12,4,me=>{let r=me>7?4:0;ROLLO.slice(r,r+8).forEach((f,j)=>{let x=j%4*24,y=(j/4|0)*27;if(j+r===me)rect(x,y,24,27,tint[0]);if(SCENE[f])mini_(f,x+2,y+2,20,23);else photo(f,x+2,y+2,20,23)})},i=>done(ROLLO[i]));return s}
const minis={}
function mini_(id,x,y,w,h){let k=id;if(!minis[k]){let a=sheet(96,68),was=c;c=a.getContext('2d');SCENE[id](2.9);c=was;minis[k]=a}c.imageSmoothingEnabled=false;let r=Math.min(96/w,68/h),sw=w*r,sh=h*r;c.drawImage(minis[k],(96-sw)/2,(68-sh)/2,sw,sh,x,y,w,h)}
function stories(){
 let a=[['andrea.foto','coffee','Buenos días'],['carlos10','dance','Ensayando'],['leo_sk8','road','Camino al torneo']],i=0
 const s={raw:true,tick(){if(s.age>3.2){s.age=0;s.still=0;S.follow['h'+(i+1)]=1;if(++i>=a.length){i--;pop()}}},draw(){let p=a[i];SCENE[p[1]]?SCENE[p[1]](s.age):photo(p[1],0,0,96,68);a.forEach((q,j)=>{rect(2+j*31,1,29,2,'#fff6');rect(2+j*31,1,29*(j<i?1:j>i?0:s.age/3.2),2,white)});txt(p[0],3,4,ink);txt(p[0],2,3,white);let w=width(p[2],1);rect(46-w/2,50,w+5,12,ink);mid(p[2],50,white,1)},
  key(k){if(k==='rs'||k==='up')pop();else if(k==='left'||k==='4'){i=Math.max(0,i-1);s.age=0}else s.age=99}}
 push(s)
}

/* ---------- Muro de textos: CravisBook y CravisX ---------- */
function wall(o){
 let i=0,y=0;const key=p=>o.id+(p.t||p.m)
 const s={raw:true,
  draw(){
   let a=o.get(),p=a[i=clamp(i,0,a.length-1)],l=wrap(p.m,92,0);brand(o.col,p.w,faceId(p.f),i+1+'/'+a.length);rect(0,12,96,42,o.dark?'#15151d':white)
   c.save();c.beginPath();c.rect(0,12,96,31);c.clip();l.slice(y,y+3).forEach((q,j)=>txt(q,2,12+j*10,o.dark?white:ink));c.restore();if(l.length>3)rect(95,13+y*8,1,28-8*Math.min(3,l.length-3),o.col)
   rect(0,43,96,11,o.dark?'#22222e':'#eceaf3');let k=liked(key(p)),n=few((p.l||0)+k),col=o.dark?white:ink;c.save();if(o.id==='fb'){rect(1,44,9,9,k?'#4b3fbf':'#8a86a8');c.drawImage(thumb,2,44)}else c.drawImage(k?heart:o.dark?heartO:heartD,2,45);txts(n,12,46,col)
   c.drawImage(o.dark?bubble:bubbleD,36,45);txts(few((p.c||0)+(S.chat['#'+key(p)]?.length||0)),45,46,col);if(o.id==='x'){c.drawImage(again_,66,45);txts(few(Math.round((p.l||0)/7)),75,46,col)}c.restore();soft('Opciones','Atrás')
  },
  key(k){
   let a=o.get(),p=a[i],l=wrap(p.m,92,0).length
   if(k==='down'||k==='8'){if(y<l-3)y++;else if(i<a.length-1){i++;y=0}}else if(k==='up'||k==='2'){if(y)y--;else if(i){i--;y=0}}
   else if(k==='right'||k==='6'){i=Math.min(a.length-1,i+1);y=0}else if(k==='left'||k==='4'){i=Math.max(0,i-1);y=0}
   else if(k==='ok'||k==='5')like(key(p));else if(k==='rs')pop()
   else if(k==='ls')open(o.name,entries([[liked(key(p))?'Quitar me gusta':'Me gusta',()=>{pop();like(key(p))}],['Comentarios',comments(key(p),p.r||['Jajaja','Totalmente','Cierto!'])],['Publicar',()=>{pop();i=y=0;o.post()}],...(p.t?[['Borrar',()=>{S.posts=S.posts.filter(q=>q!==p);store();pop()}]]:[]),['Salir',()=>pop(2)]]))
  }}
 return push(s)
}
const publish=(id,ic,max)=>()=>editor({title:'Publicar',max,ok:'Publicar',done(m){let p={id,w:'Tú',f:7,m,l:0,c:0,t:Date.now()};S.posts.unshift(p);store();pop();toast('Publicado',ic,1);[5,13,24].forEach(q=>later(q,()=>{p.l+=1+(rnd()*6|0);store()}));later(10,()=>{let w=pick(S.contacts)?.n||'Andrea';(S.chat['#'+id+p.t]??=[]).push(w+': '+answer(w,m));p.c=0;store();notify(ic,w+' comentó tu publicación')})}})
const mine=id=>S.posts.filter(p=>p.id===id)
const MURO=[{w:'Andrea',f:4,m:'¿Alguien más guarda su primer celular en un cajón? El mío todavía prende.',l:87,c:23},{w:'Mamá',f:0,m:'Buenos días familia. Que tengan un lindo día. Bendiciones.',l:41,c:12,r:['Abuela: Amén','Papá: ¿Qué hay de almuerzo?']},{w:'Carlos',f:3,m:'Busco arquero para hoy a las 6. No importa si es malo, igual vamos a ganar.',l:19,c:31,r:['Leo: Yo pero llego tarde','Andrea: El de la semana pasada renunció?']},{w:'Primo Leo',f:5,m:'Récord en Snake: 2.048 puntos. Pruebas en mi perfil.',l:64,c:8},{w:'Abuela',f:2,m:'como se busca una receta aqui',l:152,c:40,r:['Mamá: Mami eso es el muro','Leo: La amo']},{w:'Pizzería',f:'pizza',m:'Martes de 2x1. Escríbenos por mensaje, todavía leemos SMS.',l:230,c:17}]
const TRINOS=[{w:'@cosasde2005',f:6,m:'Nadie habla de la ansiedad de escribir un SMS de 161 caracteres.',l:12400,c:382},{w:'@bateria_eterna',f:3,m:'Cargué el celular el lunes. Es viernes. No entiendo a los jóvenes.',l:8700,c:215},{w:'@el_tiempo_hoy',f:1,m:'Hoy: sol. Mañana: también, pero con opinión de todos.',l:930,c:44},{w:'@andrea',f:4,m:'hilo de por qué el 1600 es mejor que tu teléfono: 1. se cae y se rompe el piso',l:5100,c:167},{w:'@golazos24',f:5,m:'FINAL: Brasil 3, China 1. Qué partidazo en 96 x 68 píxeles.',l:21000,c:910}]
function facebook(){
 const asks=[['Profe Martha',2],['Vecino Raúl',1],['Compa del cole',6]],col='#4b3fbf'
 open('CravisBook',()=>entries([['Muro',()=>wall({id:'fb',name:'CravisBook',col,url:'facebook.com',get:()=>[...mine('fb'),...MURO],post:publish('fb','face',120)})],['¿Qué piensas?',publish('fb','face',120)],
  ['Solicitudes',()=>open('Solicitudes',()=>asks.filter(([n])=>!S.follow['fb'+n]).map(([n,f])=>({t:n,ic:'f'+f,do:()=>open(n,entries([['Confirmar',()=>{S.follow['fb'+n]=1;store();pop();toast('Ahora son amigos','f'+f)}],['Eliminar',()=>{S.follow['fb'+n]=2;store();pop();toast('Eliminada','trash')}]]))})),{empty:'Sin solicitudes'})],
  ['Toques',()=>open('Toques',()=>S.contacts.slice(0,5).map(p=>({t:p.n,ic:faceId(p.f),do(){toast('Le diste un toque a '+p.n,faceId(p.f),1.2);later(7,()=>notify('face',p.n+' te devolvió el toque'))}})),{left:'Tocar'})],
  ['Cumpleaños',()=>reader('Cumpleaños','Hoy cumple años Carlos. Mándale un mensaje!',{left:'Escribir',ls:()=>write('Feliz cumpleaños!',byName('Carlos')?.num||'')})]]))
}
const equis=()=>wall({id:'x',name:'CravisX',col:'#1b2240',dark:true,url:'x.com',get:()=>[...mine('x'),...TRINOS],post:publish('x','equis',140)})

/* ---------- CravisApp ---------- */
const chatOf=n=>S.chat[n]??=({Andrea:[{m:'Viste el video del perro??'}],Carlos:[{m:'Hoy a las 6 en la cancha'}],'Mamá':[{m:'Avisa cuando llegues'}]}[n]||[])
let typing='',viewing=''
function cappChats(){open('CravisApp',()=>[...S.contacts.filter(p=>p.f!=='pizza').sort((a,b)=>(chatOf(b.n).at(-1)?.t||0)-(chatOf(a.n).at(-1)?.t||0)||chatOf(b.n).length-chatOf(a.n).length).map(p=>({t:p.n,ic:faceId(p.f),r:S.follow['wa'+p.n]?String(S.follow['wa'+p.n]):'',do:()=>chatWith(p)})),{t:'Mi número',ic:'whats',do:cappPerfil}],{left:'Abrir'})}

/* ---------- Registro del número de CravisApp ----------
   Lo decide el servidor (servidor.js) con PostgreSQL: el número no se repite, uno por teléfono, sin VPN. */
const CAPP={vpn:'Detectamos una VPN o proxy. Desactívala para crear tu número.',ubicacion:'La hora de tu teléfono no coincide con la ubicación de tu red. Si usas una VPN, desactívala.',
 dispositivo:'Este teléfono ya tiene un número de CravisApp.',numero:'Ese número ya está registrado. Escribe otro.',
 verificar:'No pudimos verificar tu red. Intenta más tarde.',muchos:'Demasiados intentos. Espera unos minutos.',pais:'CravisApp todavía no está disponible en tu país.',
 sinred:'Sin conexión con el servidor de CravisApp. Abre el teléfono desde el servidor: npm start y luego localhost:8080'}
const zonaTel=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return ''}}
function cappId(){
 S.capp??={}
 if(!S.capp.disp){let b=new Uint8Array(16);try{crypto.getRandomValues(b)}catch{b=b.map(()=>rnd()*256|0)}b[6]=b[6]&15|64;b[8]=b[8]&63|128
  let h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');S.capp.disp=[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');store()}
 return S.capp.disp
}
// Huella: rasgos del navegador y de la pantalla, que no cambian aunque se borren los datos
function cappHuella(){
 let p=[zonaTel()]
 try{const n=navigator,s=screen;p.push(n.userAgent,n.language,(n.languages||[]).join(),n.platform,n.hardwareConcurrency,n.deviceMemory,n.maxTouchPoints,s.width+'x'+s.height+'x'+s.colorDepth,devicePixelRatio)
  const k=document.createElement('canvas');k.width=150;k.height=24;const g=k.getContext('2d');g.textBaseline='top';g.font='14px Arial';g.fillStyle='#f60';g.fillRect(90,1,50,18);g.fillStyle='#069';g.fillText('CRAVIS 1600 ñ',2,3);p.push(k.toDataURL())}catch{}
 let a=0x811c9dc5,b=0x9747b28c;for(const ch of p.join('|')){const c=ch.codePointAt(0);a=Math.imul(a^c,16777619);b=Math.imul(b^c,2246822507)^(b>>>13)}
 return [a,b,Math.imul(a^b,2654435761),Math.imul(b,a|1)].map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')
}
function cappPide(ruta,datos){
 if(typeof fetch!=='function'||typeof location==='undefined'||!/^https?:$/.test(location.protocol))return Promise.reject(new Error('sinred'))
 return fetch('/api/cravisapp/'+ruta,{method:datos?'POST':'GET',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Dispositivo':cappId(),'X-Huella':cappHuella(),'X-Zona':zonaTel()},body:datos?JSON.stringify(datos):undefined})
  .then(r=>r.json().catch(()=>({})).then(j=>r.ok||j.error?j:{error:'verificar'}))
}
function cappEspera(texto,promesa,luego){
 const w={raw:true,mute:true,draw(){paper();stamp('whats',36,5,24,false);center(texto,34,ink,0);for(let i=0;i<3;i++)rect(41+i*6,48,2,2,(T*5|0)%3===i?'#1559b8':'#c9c6dc');soft('','Cancelar')},key(k){if(k==='rs')pop()}}
 push(w)
 const fin=v=>{if(top()!==w)return;pop();luego(v||{})}
 promesa.then(fin,()=>fin({error:'sinred'}))
}
function cappGuarda(j){S.capp??={};Object.assign(S.capp,{num:j.numero,pre:j.prefijo,lugar:[j.ciudad,j.pais].filter(Boolean).join(', '),desde:j.creado});store()}
function cappFmt(n=S.capp?.num||'',pre=S.capp?.pre||''){
 if(!pre||!n.startsWith(pre))return n
 const d=n.slice(pre.length);return pre+' '+(pre==='+593'&&d.length===9?d.slice(0,2)+' '+d.slice(2,5)+' '+d.slice(5):d.replace(/(\d{3})(?=\d)/g,'$1 '))
}
function cappPerfil(){reader('Mi número',cappFmt().replace(' ','\n')+'\n'+(S.capp?.lugar||'')+(S.capp?.desde?'\nDesde el '+new Date(S.capp.desde).toLocaleDateString('es'):''))}
function whatsapp(){
 if(S.capp?.num)return cappChats()
 cappEspera('Conectando',cappPide('yo'),j=>{
  if(j.registrado){cappGuarda(j);cappChats();return toast('Hola de nuevo','whats',1.3)}
  const no=j.error||j.bloqueo
  if(no||!j.lugar)return reader('CravisApp',CAPP[no]||j.mensaje||CAPP.verificar)
  ask('Bienvenido a CravisApp. Verifica tu número.',()=>cappNumero(j.lugar),'Aceptar','Salir')
 })
}
function cappNumero(l){
 let d='';const ec=l.prefijo==='+593'
 const ver=()=>ec?d.replace(/^(\d{2})(\d{1,3})?(\d{1,4})?(\d*)$/,(m,...g)=>g.slice(0,4).filter(Boolean).join(' ')):d.replace(/(\d{3})(?=\d)/g,'$1 ')
 const s={raw:true,type:true,draw(){
   paper();head('Tu número');center([l.ciudad,l.pais].filter(Boolean).join(', '),14,dim,0)
   rect(2,27,92,15,'#b9b5d2');rect(3,28,90,13,white);rect(3,28,26,13,'#e9e7f3');txt(l.prefijo,5,29,ink)
   const v=ver();txt(v,32,29,ink);if(T*2%2<1)rect(33+width(v),30,1,9,'#1559b8')
   center(ec?'Ej: 99 123 4567':'Escribe tu celular',45,dim,0);soft(d?'Aceptar':'',d?'Borrar':'Atrás')
  },key(k){
   if(k.startsWith('c:'))k=k.slice(2)
   if(/^\d$/.test(k)){if(ec&&!d&&k==='0')return;if(d.length<(ec?9:12))d+=k} // con +593 delante sobra el 0 inicial
   else if(k==='rs'){if(d)d=d.slice(0,-1);else pop()}
   else if((k==='ls'||k==='ok')&&d)ask('¿Es correcto '+l.prefijo+' '+ver()+'?',()=>cappEnviar(d,s))
  },hold(k){if(k==='rs')d=''}}
 push(s)
}
function cappEnviar(d,s){
 cappEspera('Verificando',cappPide('registro',{numero:d,dispositivo:cappId(),huella:cappHuella(),zona:zonaTel()}),j=>{
  if(j.ok){cappGuarda(j);if(top()===s)pop();cappChats();return toast('Listo: '+cappFmt(),'whats',2.4)}
  if(j.error==='numero'||j.error==='formato')return toast(j.mensaje||CAPP[j.error],'',2.6) // sigue en la pantalla del número
  if(top()===s)pop()
  reader('CravisApp',CAPP[j.error]||j.mensaje||CAPP.verificar)
 })
}
function chatWith(p){
 let up=0;const n=p.n,a=chatOf(n)
 const s={raw:true,type:true,open(){viewing=n;delete S.follow['wa'+n];store()},back(){viewing=n},quit(){viewing=''},
  draw(){
   rect(0,0,96,68,'#e7ded4');for(let i=0;i<40;i++)rect((i*31)%96,12+(i*17)%42,2,1,'#dcd1c4')
   let y=53+up
   for(let i=a.length-1;i>=0&&y>0;i--){
    let q=a[i],l=wrap(q.m,70,0),w=Math.max(...l.map(r=>width(r)))+(q.me?13:5),h=l.length*10+2,x=q.me?94-w:2;y-=h+2;if(y>54)continue
    rect(x,y,w,h,q.me?'#d5f5bd':white);rect(x,y+h,w,1,'#b9ada0');l.forEach((r,j)=>txt(r,x+2,y+j*10,ink))
    if(q.me){let k=q.st>1?'#2f9be8':'#8d8a80',u=x+w-9,v=y+h-6;for(let o of q.st?[0,3]:[0]){rect(u+o,v+2,1,1,k);rect(u+1+o,v+3,1,1,k);rect(u+2+o,v+2,1,1,k);rect(u+3+o,v+1,1,1,k);rect(u+4+o,v,1,1,k)}}
   }
   if(!a.length)center('Escribe el primero',28,dim,0);brand('#1559b8',typing===n?'escribiendo'+'.'.repeat(1+(T*3|0)%3):n,faceId(p.f));soft('Escribir','Atrás')
  },
  key(k){
   if(k.startsWith('c:')||/^[0-9]$/.test(k)||k==='ls'||k==='ok'){
    let e=editor({title:n,max:140,ok:'Enviar',done(m){pop();up=0;let q={me:1,m,t:Date.now(),st:0};a.push(q);if(a.length>40)a.shift();store();beep_(900);later(.9,()=>q.st=1);later(2.4,()=>{q.st=2;typing=n});later(4.5+rnd()*2,()=>{typing='';a.push({m:answer(n,m),t:Date.now()});store();if(viewing===n)beep_(1300);else{S.follow['wa'+n]=(+S.follow['wa'+n]||0)+1;notify('whats',n+': '+a.at(-1).m)}})}})
    if(k!=='ls'&&k!=='ok')e.key(k)
   }else if(k==='up')up=Math.min(up+12,Math.max(0,a.length*18-30));else if(k==='down')up=Math.max(0,up-12);else if(k==='rs')pop();else if(k==='call')dial(p.num)
  }}
 push(s)
}
const beep_=f=>{if(P().vol)tone(f,.06,0,VOL[2])}

/* ---------- CravisTube ---------- */
const TUBES=[['Perro baila cumbia 1 HORA','dog','cumbia','Firulais TV','4,8M'],['Los mejores tiros libres','goal','tekno','Golazos 24','12M'],['Cómo hacer un huevo frito','egg','salsa','Cocina en 1','980K'],['Lofi con gato para estudiar','cat','lofi','Gato Lofi','31M'],['Viaje al atardecer','beach','balada','Playa Ya','210K'],['Aprende este baile','dance','regue','Los Pasos','6M'],['Nostalgia 2005 mix','road','synth','Retro Ola','1,1M']]
function youtube(){
 let i=0;const n=TUBES.length
 const s={raw:true,draw(){
   rect(0,0,96,68,white);brand('#23232c','CravisTube','tube',i+1+'/'+n);let t0=clamp(i,0,n-2)
   for(let j=0;j<2;j++){let v=TUBES[t0+j],y=12+j*21,me=t0+j===i;if(me)rect(0,y,96,21,'#f7d5d9');mini_(v[1],1,y+1,28,19);line(v[0],31,y-1,64,ink,me,0);line(v[3]+' '+v[4],31,y+9,64,dim,false,0)}soft('Ver','Atrás')
  },key(k){if(k==='down'||k==='8'){i=(i+1)%n;s.still=0}else if(k==='up'||k==='2'){i=(i+n-1)%n;s.still=0}else if(k==='rs')pop();else if(k==='ok'||k==='5')watchTube(i);else if(k==='ls')open('CravisTube',entries([['Ver video',()=>{pop();watchTube(i)}],['Comentarios',comments('yt'+i,['Primero!','¿Quién lo ve en un 1600?','Temazo'])]]))}}
 push(s)
}
function watchTube(i){
 let v=TUBES[i],len=60+i*17,p=0,on=true,bar_=3
 const s={raw:true,mute:true,open:()=>tune_(v[2]),quit:()=>cut('music'),tick(d){bar_-=d;if(on)p+=d;if(p>len){p=0;on=false;deck.music&&(deck.music.paused=true);bar_=9}},
  draw(){SCENE[v[1]](p);if(bar_>0||!on){c.globalAlpha=.6;rect(0,0,96,12,ink);rect(0,54,96,14,ink);c.globalAlpha=1;line(v[0],2,0,92,white,true,0);let q=(a=>(a/60|0)+':'+pad2(a%60|0));txts(q(p)+' / '+q(len),3,58,white);on?(rect(86,57,2,7,white),rect(90,57,2,7,white)):c.drawImage(play,87,57);if(!on){rect(38,26,20,15,'#e0243a');for(let k=0;k<5;k++)rect(45+k,29+k*.8,1,9-k*1.6,white)}}rect(0,66,96,2,'#fff6');rect(0,66,96*p/len,2,'#ff2038')},
  key(k){bar_=3;if(k==='rs')pop();else if(k==='left'||k==='4')p=Math.max(0,p-10);else if(k==='right'||k==='6')p=Math.min(len,p+10);else if(k==='up'||k==='down')volume(k);else{on=!on;if(deck.music)deck.music.paused=!on;else if(on)tune_(v[2])}}}
 push(s)
}
function volume(k){S.media=clamp(S.media+(k==='up'?1:-1),0,5);store();if(deck.music)deck.music.vol=VOL[S.media]*.8}

/* ---------- CravisFy: sigue sonando al salir ---------- */
const DISCO=[['Cumbia del 1600','Los Polifónicos','cumbia','dog'],['Lluvia y tarea','Gato Lofi','lofi','cat'],['Perreo infrarrojo','DJ Cravis','regue','shoe'],['Medianoche 2005','Retro Ola','synth','car'],['Sin saldo','Balada Móvil','balada','coffee'],['Batería llena','Sonora 1600','salsa','cake'],['Modo vibrador','Tekno Bip','tekno','pizza'],['Para Elisa','Beethoven','elisa','note'],['Gran Vals','F. Tárrega','vals','bell_']]
TRACK.elisa=RINGS[2][1];TRACK.vals=RINGS[0][1];DRAW.bell_=BELL
function spotify(){open('CravisFy',()=>[...DISCO.map((d,i)=>({t:d[0],ic:d[3],r:deck.music?.id===d[2]&&!deck.music.paused?'♪':'',do:()=>player(i)}))],{left:'Tocar',i:Math.max(0,DISCO.findIndex(d=>d[2]===deck.music?.id))})}
function player(i){
 let vol_=0;const start=()=>{if(deck.music?.id!==DISCO[i][2])tune_(DISCO[i][2]);else deck.music.paused=false},skip=n=>{i=(i+n+DISCO.length)%DISCO.length;s.still=0;start()}
 const s={raw:true,mute:true,open:start,tick(d){vol_-=d},draw(){
   let d=DISCO[i],m=deck.music,on=m&&!m.paused;shade(0,68,[hsl(i*47+100,35,34),'#15151b','#0e0e12']);rect(4,4,30,30,hsl(i*47+100,45,62));stamp(d[3],7,7,24);line(d[0],38,4,56,white,true);line(d[1],38,16,56,'#b9b7c4',true,0)
   for(let k=0;k<14;k++){let h=on?2+Math.abs(Math.sin(T*(5+k%5)+k*1.7))*8:1;rect(38+k*4,36-h,3,h,'#ff4f8b')}
   let len=m?.len||1,q=m?(m.pos%len)/len:0;rect(4,42,88,2,'#4a4a56');rect(4,42,88*q,2,white);rect(4+88*q-1,41,4,4,white)
   if(vol_>0){txt('Vol',4,52,white);for(let k=1;k<=5;k++)rect(28+k*10,62-k*2,7,k*2,k<=S.media?'#ff4f8b':'#4a4a56')}
   else{for(let [x,r] of [[24,1],[72,0]]){for(let k=0;k<5;k++)rect(r?x-k:x+k,53+k,1,9-k*2,white);rect(r?x-6:x+5,53,2,9,white)}rect(41,50,14,14,white);on?(rect(45,53,2,8,ink),rect(49,53,2,8,ink)):c.drawImage(play,46,53)}
  },key(k){if(k==='rs')pop();else if(k==='left'||k==='4')skip(-1);else if(k==='right'||k==='6')skip(1);else if(k==='up'||k==='down'){volume(k);vol_=1.5}else if(deck.music)deck.music.paused=!deck.music.paused;else start()}}
 push(s)
}
