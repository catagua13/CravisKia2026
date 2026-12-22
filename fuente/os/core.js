/* ================= EL TELÉFONO =================
   Menús, orden y aspecto tomados de las fotos de la reseña del Nokia 1600 de mobile-review.com:
   carrusel de iconos en los dos primeros niveles, listas de texto en el resto. */
// Tildes (letra base + bits por columna) y signos que el juego no usaba
for(let [k,b,...v] of [['á','a',0,0,2,1],['é','e',0,0,2,1],['ó','o',0,0,2,1],['ú','u',0,0,2,1],['ü','u',0,2,0,2],['ñ','n',2,1,2,1],['Á','A',0,0,0,0,1],['É','E',0,0,0,1],['Í','I',1],['Ó','O',0,0,0,1],['Ú','U',0,0,0,1],['Ñ','N',0,1,1,1]])glyph[k]=glyph[b].map((x,i)=>x|(v[i]||0))
Object.entries({'í':'3fa001',',':'400300',';':'400310','?':'0040022c202201c','¿':'1c022021a200100','¡':'3f6','(':'1fc202',')':'2021fc',"'":'00e','"':'00e00000e','%':'3060c6070318306','$':'11c2227ff2221c4','@':'1f82042f22922f22040f8','=':'090090090090','<':'020050088','>':'088050020','×':'1100a00400a0110','÷':'040040150040040','_':'400400400400','♥':'01803c0780f007803c018','♪':'1803c03c01fe00600c','°':'00c01200c','~':'020010020010'}).forEach(([k,g])=>glyph[k]=g.match(/.../g).map(v=>parseInt(v,16)))
const tiny='0:75557 1:26227 2:71747 3:71717 4:55711 5:74717 6:74757 7:71122 8:75757 9:75717 K:55655 M:57755 .:00002 ,:00024 /:11244 ::02020'.split(' ').reduce((o,g)=>(o[g[0]]=[...g.slice(2)].map(Number),o),{})
function txts(s,x,y,col=white){for(let k of String(s)){tiny[k]?.forEach((r,j)=>{for(let i=0;i<3;i++)if(r>>(2-i)&1)rect(x+i,y+j,1,1,col)});x+=4}}
function txt2(s,x,y,col,b=0,k=2){for(let q of String(s)){let g=glyph[q];if(!g){x+=4*k;continue}for(let v of g){for(let j=0;j<12;j++)if(v>>j&1)rect(x,y+j*k,k+b,k,col);x+=k}x+=k+b}}
const width2=(s,b=0,k=2)=>[...String(s)].reduce((n,q)=>n+(glyph[q]?glyph[q].length*k+k+b:4*k),-k)

/* ---------- Iconos: se dibujan con formas y se rasterizan a píxeles con contorno ---------- */
const icons={}
function raster(id,size=24,edge=true){
 let key=id+size+edge;if(icons[key])return icons[key]
 let s=size/24,px=new Array(size*size).fill(null),only=false
 const put=(inside,col)=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++){let X=(x+.5)/s,Y=(y+.5)/s;if((!only||px[y*size+x])&&inside(X,Y))px[y*size+x]=typeof col==='function'?col(X,Y):col}}
 const g={
  r:(x,y,w,h,c)=>put((X,Y)=>X>=x&&X<x+w&&Y>=y&&Y<y+h,c),
  d:(x,y,r,c,q=r)=>put((X,Y)=>((X-x)/r)**2+((Y-y)/q)**2<=1,c),
  l:(x,y,u,v,w,c)=>put((X,Y)=>{let k=clamp(((X-x)*(u-x)+(Y-y)*(v-y))/((u-x)**2+(v-y)**2||1),0,1);return Math.hypot(X-x-k*(u-x),Y-y-k*(v-y))<=w/2},c),
  p:(a,c)=>put((X,Y)=>{let o=false;for(let i=0,j=a.length-1;i<a.length;j=i++){let [x,y]=a[i],[u,v]=a[j];if(y>Y!==v>Y&&X<(u-x)*(Y-y)/(v-y)+x)o=!o}return o},c),
  b:(x,y,w,h,r,c)=>put((X,Y)=>{let u=Math.max(x+r-X,0,X-x-w+r),v=Math.max(y+r-Y,0,Y-y-h+r);return Math.hypot(u,v)<=r&&X>=x&&X<=x+w&&Y>=y&&Y<=y+h},c),
  only:v=>only=v}
 DRAW[id](g)
 let a=sheet(size+2,size+2),o=a.getContext('2d'),at=(x,y)=>x>=0&&y>=0&&x<size&&y<size&&px[y*size+x]
 for(let y=-1;y<=size;y++)for(let x=-1;x<=size;x++){
  let k=at(x,y)||(edge&&(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1))?ink:0);if(k){o.fillStyle=k;o.fillRect(x+1,y+1,1,1)}
 }
 return icons[key]=a
}
const stamp=(id,x,y,size=24,edge=true)=>c.drawImage(raster(id,size,edge),Math.round(x)-1,Math.round(y)-1)
const steel='#a3adc4',blue='#2f8fe0',sky='#a9dcf8',red='#e0485c',green='#4fb54a',gold='#f2c531',wood='#a8703c',skin1='#f3b98f'
const WR=g=>{g.l(14,21,19,15.5,3,'#c8cfde');g.d(20,14.5,3.6,'#c8cfde');g.d(21.6,12.8,1.5,ink)}
const HS=(g,c,x=0,y=0)=>{g.l(6+x,7+y,7+x,12+y,4,c);g.l(7+x,12+y,12+x,17+y,4,c);g.l(12+x,17+y,17+x,18+y,4,c);g.d(7.5+x,6+y,3,c);g.d(18+x,16.5+y,3,c)}
const ENV=g=>{g.r(1,5,20,14,'#e8c493');g.l(1,5,11,13,1.5,wood);g.l(21,5,11,13,1.5,wood);g.l(1,19,8,12,1,'#c99c64');g.l(21,19,14,12,1,'#c99c64')}
const PAPER=(g,c='#fffdf4')=>{g.r(3,2,14,19,c);for(let y of [6,9,12,15])g.r(5,y,10,1,'#9a93b8')}
const ARR=(g,x,y,k,c)=>k>0?(g.r(x-1.5,y-5,3,6,c),g.p([[x-5,y],[x+5,y],[x,y+6]],c)):(g.r(x-1.5,y,3,6,c),g.p([[x-5,y+1],[x+5,y+1],[x,y-5]],c))
const CLK=(g,x=12,y=12,r=10)=>{g.d(x,y,r,'#2f6fc0');g.d(x,y,r*.76,white);g.l(x,y,x,y-r*.55,1.5,ink);g.l(x,y,x+r*.42,y+r*.12,1.5,red)}
const BELL=g=>{g.d(10,9,6.5,gold,7);g.r(3.5,9,13,7,gold);g.r(2,15,16,2.6,'#d09a22');g.d(10,19,2,'#8a5a16')}
const SQ=(g,c)=>g.b(1,1,22,22,5,c)
const TRASH=g=>{g.p([[4,7],[19,7],[17.5,22],[5.5,22]],steel);g.r(3,4,17,3,'#7c87a3');g.r(9,2,5,2,'#7c87a3');g.only(true);for(let x of [8,11,14])g.r(x,9,1.4,11,'#6f7994');g.only(false)}
const HEAD=(g,hair,shirt,o={})=>{
 if(o.long)g.r(4,8,16,12,hair)
 g.b(2,18.5,20,8,4,shirt);g.r(10,16,4,4,o.skin||skin1);g.d(12,11,6.6,o.skin||skin1,7.6)
 g.only(true);g.r(4,0,16,o.bald?4:7,hair);g.p([[4,0],[12,0],[4,11]],hair);g.only(false);if(!o.bald)g.d(12,5.5,7.4,hair,3.6);if(o.cap){g.d(12,6,7.6,o.cap,4);g.r(11,6.5,12,2,o.cap)}
 g.r(8.4,10.5,1.6,2,ink);g.r(14,10.5,1.6,2,ink);g.l(10,15,14,15,1.2,'#b8483c');if(o.beard){g.only(true);g.r(5,14,14,5,hair);g.only(false);g.r(10,15,4,1.2,'#fbe3d2')}
 if(o.glass){g.r(7,10,4,.9,ink);g.r(13,10,4,.9,ink);g.r(7,13,4,.9,ink);g.r(13,13,4,.9,ink);g.r(11,11,2,.9,ink)}
}
const DRAW={
 // Menú principal
 env:ENV,
 card:g=>{g.b(2,2,17,20,2,blue);g.d(10.5,9,3.6,white,4);g.b(4.5,14,12,6,3,white);g.r(19,4,3,4,gold);g.r(19,10,3,4,green);g.r(19,16,3,4,red)},
 log:g=>{g.p([[1,11],[11,11],[11,14.5],[17,8.5],[11,2.5],[11,6],[1,6]],green);g.p([[23,13],[13,13],[13,9.5],[7,15.5],[13,21.500],[13,18],[23,18]],blue)},
 tools:g=>{g.l(4,20,15,9,4.4,steel);g.d(17,7,5.4,steel);g.p([[17,7],[18,0],[24,0],[24,6]],null);g.l(5,4,13,12,2,'#7c87a3');g.l(13,12,20,19,4.6,red)},
 clock:g=>CLK(g),
 memo:g=>{g.b(4,3,16,19,1,'#fff3c2');g.r(4,3,16,4,red);for(let x of [7,11.500,16])g.r(x,1,1.600,4,steel);for(let y of [10,13,16])g.r(7,y,10,1,'#9a93b8')},
 ball:g=>{g.d(12,12,10.5,white);g.only(true);g.p([[12,7.5],[16.500,10.600],[14.800,15.600],[9.200,15.600],[7.500,10.600]],ink);for(let a=0;a<5;a++){let u=-Math.PI/2+a*Math.PI*.4;g.d(12+Math.cos(u)*10.8,12+Math.sin(u)*10.8,3.4,ink);g.l(12+Math.cos(u)*5,12+Math.sin(u)*5,12+Math.cos(u)*8,12+Math.sin(u)*8,1,ink)}g.only(false)},
 bag:g=>{g.b(8,3,8,6,2,'#6d4526');g.r(10,5,4,3,null);g.b(1,7,22,14,2,wood);g.r(1,12.5,22,1.8,'#6d4526');g.r(10,11.500,4,4,gold)},
 apps:g=>{g.b(2,2,9,9,2,'#ff5a3c');g.b(13,2,9,9,2,'#4b3fbf');g.b(2,13,9,9,2,'#1e6fd9');g.b(13,13,9,9,2,'#e91e63');g.p([[5,4],[9,6.500],[5,9]],white);g.d(17.500,6.500,2,white);g.d(6.500,17.500,2.400,white);g.r(16,16,3,3,white)},
 // Mensajes
 write:g=>{PAPER(g);g.l(20,6,12,17,3.6,'#f2a531');g.l(21,4.500,20,6,3.6,red);g.l(11.300,18,10.600,19.500,1.500,ink)},
 inbox:g=>{ENV(g);ARR(g,17,15,1,blue)},outbox:g=>{ENV(g);ARR(g,17,16,-1,green)},
 draft:g=>{PAPER(g);g.d(17,17,5.5,gold);g.r(14,16.2,1.6,1.6,ink);g.r(16.6,16.2,1.6,1.6,ink);g.r(19.2,16.2,1.6,1.6,ink)},
 read:g=>{g.p([[1,10],[11,2],[21,10]],'#c99c64');g.r(4,6,14,12,'#fffdf4');for(let y of [8,10.5])g.r(6,y,10,1,'#9a93b8');g.p([[1,10],[11,16],[21,10],[21,21],[1,21]],'#e8c493');g.l(1,21,9,14.5,1,wood);g.l(21,21,13,14.5,1,wood)},
 tpl:g=>{g.r(6,1,14,18,'#d9dcee');g.r(2,4,14,18,'#fffdf4');for(let y of [8,11,14,17])g.r(4,y,10,1,'#9a93b8')},
 trash:TRASH,
 // Contactos
 find:g=>{g.l(15,15,21,21,4,wood);g.d(10,10,8.500,'#5b6c8f');g.d(10,10,6,sky);g.l(7,9,9.500,6.500,1.300,white)},
 add:g=>{g.d(9,8,5,skin1,5.500);g.d(9,5,5.4,'#7a4a26',3);g.b(1,14,16,9,4,blue);g.r(16,9,3,9,green);g.r(13,12,9,3,green)},
 speed:g=>{g.b(2,2,14,20,2,steel);g.only(true);for(let y of [5,10,15])for(let x of [4.200,8,11.800])g.r(x,y,2.600,3,white);g.only(false);g.p([[17,6],[11,15],[15,15],[13,22],[22,11],[17,11],[20,6]],gold)},
 sim:g=>{g.p([[4,2],[16,2],[20,6],[20,22],[4,22]],'#e9edf7');g.b(7,9,10,9,1,gold);g.r(7,13,10,1,wood);g.r(11.500,9,1,9,wood)},
 // Registro
 lost:g=>{PAPER(g);HS(g,red,4,4);g.l(13,2,18,7,2,red);g.l(18,2,13,7,2,red)},
 got:g=>{PAPER(g);HS(g,blue,4,4);ARR(g,17,6,1,blue)},
 made:g=>{PAPER(g);HS(g,green,4,4);ARR(g,17,6,-1,green)},
 time:g=>{HS(g,steel,-3,2);CLK(g,16,8,7.500)},
 // Ajustes
 prof:g=>{g.d(10,10,9,blue);g.only(true);g.r(10,0,12,10,'#e6e9f2');g.r(0,10,10,12,'#e6e9f2');g.only(false);WR(g)},
 tones:g=>{BELL(g);WR(g)},
 disp:g=>{g.b(1,2,19,15,1,'#4a5270');g.r(3,4,15,4,red);g.r(3,8,15,4,blue);g.r(3,12,15,3,'#f6f3ee');WR(g)},
 clockset:g=>{CLK(g,10,10,9);WR(g)},callset:g=>{HS(g,blue,-2,-2);WR(g)},
 phone:g=>{g.b(3,0,13,23,3,steel);g.r(5,4,9,7,sky);for(let y of [13,16,19])for(let x of [5,8.500,12])g.r(x,y,2,1.500,white);WR(g)},
 reset:g=>{g.d(12,12,9.500,green);g.d(12,12,5.500,null);g.r(12,0,12,9,null);g.p([[11,-1],[11,10],[20,5]],green)},
 // Reloj
 alarm:g=>{g.d(5,5,4,gold);g.d(19,5,4,gold);g.l(6,20,4,23,2.400,steel);g.l(18,20,20,23,2.400,steel);CLK(g,12,13,9)},
 speak:g=>{CLK(g,10,10,9);g.d(17,18,5.500,white,4.500);g.p([[12,17],[11,24],[17,21]],white);g.r(14,17,1.500,1.500,ink);g.r(16.600,17,1.500,1.500,ink);g.r(19.200,17,1.500,1.500,ink)},
 // Juegos
 bote:g=>{g.b(1,1,22,22,4,'#f9d6a8');g.r(1,17,22,6,'#3f6f5c');g.r(1,17,22,1.6,'#7fb39b');g.d(17,10,2.8,'#f6c33a',6.8);g.d(17,10,1.2,'#f9d6a8',4.8);g.d(8,12,4.8,'#e2473c');g.d(6.5,10.3,1.5,'#ffc6bd')},
 carrom:g=>{g.b(1,1,22,22,2,'#6b3d1c');g.r(3.5,3.5,17,17,'#ecd39c');for(const [x,y] of [[5.5,5.5],[18.5,5.5],[5.5,18.5],[18.5,18.5]])g.d(x,y,2,'#1b120c');g.d(12,11,2.3,'#e0405a');g.d(8.6,9.2,2.1,'#f8f2de');g.d(15.4,9.2,2.1,'#3e3631');g.d(9.4,14,2.1,'#3e3631');g.d(14.6,14,2.1,'#f8f2de');g.d(12,18.2,2.5,'#5b8fe0')},
 criquet:g=>{g.b(1,1,22,22,4,'#56923f');for(const x of [14.5,17.5,20])g.r(x,6,1.6,13,'#efe3bf');g.r(14,5,7.5,1.3,'#b89a5a');g.l(4,20.5,11,8,3.4,'#c8a060');g.l(11,8,13.5,4.5,1.5,'#5a3a1a');g.d(7.5,7.5,2.5,'#c0302a');g.d(6.8,6.8,.8,'#ff9a8a')},
 dados:g=>{g.b(10,2,12,12,2.5,'#e0485c');for(const [x,y] of [[13,5],[19,11],[16,8]])g.d(x,y,1.1,'#fffdf4');g.b(2,9,13,13,2.5,'#fffdf4');for(const [x,y] of [[5.5,12.5],[11.5,12.5],[5.5,18.5],[11.5,18.5],[8.5,15.5]])g.d(x,y,1.2,'#1c1021')},
 trivia:g=>{g.b(2,2,20,15,4,'#2f8fe0');g.p([[6,16],[5,22],[12,16]],'#2f8fe0');g.l(9,8,10.5,5.5,2.2,'#fffdf4');g.l(10.5,5.5,13.5,5.5,2.2,'#fffdf4');g.l(13.5,5.5,15,7.8,2.2,'#fffdf4');g.l(15,7.8,12,10.5,2.2,'#fffdf4');g.l(12,10.5,12,11.8,2.2,'#fffdf4');g.d(12,14.4,1.3,'#fffdf4')},
 roll:g=>{g.r(1,1,22,22,'#4f86c9');g.p([[1,1],[5,6],[9,1],[12,6],[15,1],[19,6],[23,1]],white);g.r(3,17,18,3,'#1d3f7c');g.d(12,12,4.600,red);g.d(10.500,10.500,1.300,'#ffb3ad')},
 worm:g=>{g.l(4,20,14,20,5,'#4f8f3c');g.l(14,20,17,16,5,'#4f8f3c');g.l(17,16,8,12,5,'#63a84c');g.l(8,12,8,7,5,'#63a84c');g.d(11,5.500,5,'#63a84c',4);g.r(12,3,2,2.500,ink);g.l(16,6,21,7,1.200,red);for(let [x,y] of [[6,20],[11,20],[15,15],[11,13]])g.d(x,y,1,'#d9e58a')},
 // Extras
 note:g=>{g.d(6,18,4.200,'#5b5f95',3.400);g.d(18,16,4.200,'#5b5f95',3.400);g.r(8.600,4,2.200,14,'#5b5f95');g.r(20,2,2.200,14,'#5b5f95');g.p([[8.600,4],[22.200,1],[22.200,6],[8.600,9]],'#5b5f95')},
 calc:g=>{g.b(4,1,16,22,2,'#5b6c8f');g.r(6,3,12,5,'#cfe8c8');for(let y of [10,14,18])for(let x of [6,10.500,15])g.r(x,y,3,3,x>14?red:white)},
 conv:g=>{g.b(1,1,12,9,1,sky);g.b(11,14,12,9,1,'#ffd9a0');g.p([[15,3],[18,3],[18,9],[22,9],[16.500,13.500],[12,9],[15,9]],green);g.p([[9,21],[6,21],[6,15],[2,15],[7.500,11],[12,15],[9,15]],green)},
 timer:g=>{g.r(4,1,16,3,wood);g.r(4,20,16,3,wood);g.p([[6,4],[18,4],[13,12],[18,20],[6,20],[11,12]],sky);g.only(true);g.p([[8,8],[16,8],[12,13]],gold);g.p([[12,15],[17,20],[7,20]],gold);g.only(false)},
 watch:g=>{g.r(10,0,4,4,steel);g.l(18,5,21,3,3,steel);CLK(g,12,14,9.500)},
 demo:g=>{g.b(1,3,22,16,2,'#4a5270');g.r(3,5,18,12,sky);g.p([[9,6.500],[16,11],[9,15.500]],white);g.r(8,20,8,2.500,steel)},
 // Apps
 // CravisTok: una C con un botón de reproducir, en degradado naranja a fucsia
 tiktok:g=>{let k=(x,y)=>{let v=(x+y)/48;return v<.38?'#ff9a1f':v<.56?'#ff5a3c':v<.74?'#f0287a':'#b81f9e'};SQ(g,k);g.d(12,12,8,white);g.d(12,12,5.3,k);g.r(16.6,9.6,6,4.8,k);g.p([[10,8.8],[10,15.2],[15.2,12]],white)},
 // CravisGram: una foto instantánea con sol y montañas, en verde azulado
 insta:g=>{SQ(g,(x,y)=>y<12?'#19b5a5':'#0f8f83');g.b(5,3.5,14,17,1.5,white);g.r(7,5.5,10,9.5,'#bfe9f5');g.d(14.300,8.300,1.700,'#ffc93c');g.p([[7,15],[10.500,9.800],[14,15]],'#2e8b57');g.p([[11.500,15],[14.200,11.600],[17,15]],'#1f6e45')},
 // CravisBook: dos amigos, en añil
 face:g=>{SQ(g,'#4b3fbf');g.only(true);g.d(15.600,8.800,3,'#bdb5ff');g.d(15.600,20.500,5.800,'#bdb5ff',5.200);g.d(9,10,3.300,white);g.d(9,22.500,6.600,white,6);g.only(false)},
 // CravisApp: dos globos de chat con puntos suspensivos, en azul
 whats:g=>{SQ(g,(x,y)=>y<12?'#2a86ea':'#1559b8');g.b(9,3.500,12,9,3,'#9cc8ff');g.p([[16,11.500],[19.500,15.500],[12.500,11.500]],'#9cc8ff');g.b(3,8,14,10,3.500,white);g.p([[5,16.500],[3.500,21],[9.500,17.500]],white);for(let x of [6.800,10,13.200])g.d(x,13,1.300,'#1559b8')},
 // CravisTube: un televisor antiguo con antena, en naranja
 tube:g=>{SQ(g,(x,y)=>y<12?'#ff9a2e':'#f06a00');g.l(8.500,3.500,12,7.500,1.300,white);g.l(15.500,3.500,12,7.500,1.300,white);g.b(3.500,7.500,17,12,2.500,white);g.b(5.500,9.500,10.500,8,1.500,'#3a2a5a');g.p([[9.200,11.200],[9.200,15.800],[13,13.500]],'#ffb347');g.d(18.200,11.500,1,'#f06a00');g.d(18.200,15,1,'#f06a00')},
 // CravisFy: unos audífonos, en rosado
 spot:g=>{let k=(x,y)=>x+y<24?'#ff4f8b':'#d81b60';SQ(g,k);g.d(12,13.500,8.500,white);g.d(12,13.500,6.300,k);g.r(2,13.500,20,9,k);g.b(3.300,12,5,8,2.200,white);g.b(15.700,12,5,8,2.200,white)},
 // CravisX: un megáfono amarillo sobre azul noche
 equis:g=>{SQ(g,'#1b2240');g.p([[6.500,9.500],[15,5],[15,19],[6.500,14.500]],'#f5b301');g.r(14.500,5,2.200,14,'#ffd54f');g.r(3.800,9.500,3.200,5,'#f5b301');g.l(8.500,14.500,10,19,2.200,'#f5b301');g.l(18.500,12,21,12,1.400,white);g.l(18.300,8.800,20.500,7,1.400,white);g.l(18.300,15.200,20.500,17,1.400,white)},
 // Caras
 f0:g=>HEAD(g,'#5a3320','#c94f8a',{long:1}),f1:g=>HEAD(g,'#4a4a55','#3a5fa8',{bald:1,beard:1}),f2:g=>HEAD(g,'#e4e2ea','#8f6fc0',{glass:1,long:0}),f3:g=>HEAD(g,'#2b1d1a','#d23b3b',{cap:'#d23b3b'}),
 f4:g=>HEAD(g,'#d9822b','#3fae7a',{long:1}),f5:g=>HEAD(g,'#2b1d1a','#f2a531',{skin:'#b97a50'}),f6:g=>HEAD(g,'#2b2b38','#44485c',{glass:1,skin:'#e0a37c'}),f7:g=>HEAD(g,'#1f1a22','#2f8fe0',{long:1,skin:'#8f5a3a'}),
 pizza:g=>{g.p([[2,5],[22,5],[12,23]],'#f5cf62');g.b(1,2,22,5,2.500,'#c98a42');g.d(9,10,2,red);g.d(15,9.500,2,red);g.d(12,15.500,2,red)},
 // Fotos y personajes
 dog:g=>{g.d(5,9,3,'#7a4a26',6);g.d(19,9,3,'#7a4a26',6);g.d(12,10,7,'#d99a55',7.500);g.d(12,14.500,4.500,'#fbe9cf',4);g.r(8,8,2,2.500,ink);g.r(14,8,2,2.500,ink);g.d(12,12.500,1.900,ink,1.400);g.r(11,17,2.500,3.500,'#f0718a')},
 cat:g=>{g.p([[4,10],[4,1],[11,6]],'#6d7086');g.p([[20,10],[20,1],[13,6]],'#6d7086');g.d(12,12,8.500,'#8d90a8',8);g.d(8.500,11,1.800,'#c9f27b');g.d(15.500,11,1.800,'#c9f27b');g.r(8,10,1.200,3,ink);g.r(15,10,1.200,3,ink);g.p([[10.500,14.500],[13.500,14.500],[12,16.200]],'#f0718a');g.l(2,14,6,15,.8,white);g.l(22,14,18,15,.8,white)},
 coffee:g=>{g.d(18,13,4.500,white);g.d(18,13,2.300,null);g.b(3,7,15,13,4,white);g.d(10.500,8,7.400,'#7a4a26',2.600);g.d(10.500,8,3,'#f1d9b8',1.300);g.d(10.500,21,10,'#d9dcee',1.800)},
 burger:g=>{g.d(12,9,10,'#dd9a45',7);g.r(1,10,22,12,null);g.r(1,11,22,2.500,green);g.r(2,13.500,20,3.500,'#6d3a1e');g.r(1,12.800,22,1.400,gold);g.b(2,17,20,5,2,'#dd9a45');for(let [x,y] of [[8,5],[13,4],[17,7],[5,8]])g.r(x,y,1.400,1.400,'#fff1cf')},
 cake:g=>{g.b(3,11,18,11,1,'#f7b7cf');g.r(3,15,18,2,white);g.r(11,4,2,7,blue);g.d(12,3,1.600,gold,2.200);g.b(3,10,18,3,1.400,white)},
 plant:g=>{g.p([[6,15],[18,15],[16,23],[8,23]],'#c96f3f');g.d(8,8,3,green,6);g.d(16,8,3,'#3c9440',6);g.d(12,6,3,'#63c65d',6)},
 shoe:g=>{g.p([[2,7],[9,7],[13,12],[21,14],[22,19],[2,19]],red);g.r(1,18,22,3,white);g.l(10,9,8,12,1.200,white);g.l(12.500,11.500,10.500,14.500,1.200,white)},
 car:g=>{g.b(1,10,22,8,2.500,red);g.p([[5,10],[8,5],[16,5],[20,10]],sky);g.r(12,5,1.200,5,red);g.d(6.500,18,3,ink);g.d(17.500,18,3,ink);g.d(6.500,18,1.200,steel);g.d(17.500,18,1.200,steel)}}

/* ---------- Música: partituras "bpm:notas" al estilo de los tonos de la época ---------- */
const SEMI={c:0,'c#':1,d:2,'d#':3,e:4,f:5,'f#':6,g:7,'g#':8,a:9,'a#':10,b:11},freq=(n,o)=>440*2**((SEMI[n]-9)/12+o-4)
function score2(s){ // duración, nota, octava y puntillo: 4c#6.   p = silencio, k s h = batería
 let [bpm,body]=s.split(':'),whole=240/bpm
 return body.trim().split(/\s+/).map(w=>{let m=w.match(/^(\d*)([a-g]#?|[pksh])(\d?)(\.?)$/);return {l:whole/(+m[1]||8)*(m[4]?1.5:1),n:m[2],f:/[pksh]/.test(m[2])?0:freq(m[2],+m[3]||5)}})
}
let noise
function drum(k,at,v,out){
 if(!audio)return
 let s=audio.currentTime+at,g=audio.createGain(),d=k==='k'?.13:k==='s'?.1:.035;g.gain.setValueAtTime(v*(k==='h'?.5:1.4),s);g.gain.exponentialRampToValueAtTime(.0004,s+d);g.connect(out)
 if(k==='k'){let o=audio.createOscillator();o.frequency.setValueAtTime(150,s);o.frequency.exponentialRampToValueAtTime(45,s+d);o.connect(g);o.start(s);o.stop(s+d);return}
 if(!noise){noise=audio.createBuffer(1,4410,44100);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=rnd()*2-1}
 let b=audio.createBufferSource();b.buffer=noise;b.connect(g);b.start(s);b.stop(s+d)
}
// Dos reproductores: el timbre interrumpe la música y luego la deja seguir
const deck={bell:null,music:null}
function sing(slot,parts,o={}){
 cut(slot);parts=[].concat(parts).map((s,i)=>({a:score2(s),i:0,at:0,w:i===0?o.wave||'square':i===1?'triangle':'square',v:i===1?1.8:1}))
 let out=audio&&audio.createGain();if(out)out.connect(audio.destination)
 return deck[slot]={parts,out,pos:0,vol:.035,len:Math.max(...parts.map(p=>p.a.reduce((n,x)=>n+x.l,0))),...o}
}
function cut(slot){let s=deck[slot];if(s?.out)s.out.gain.value=0;deck[slot]=null}
function playing(d){
 let slot=deck.bell?'bell':'music',s=deck[slot];if(!s||s.paused)return
 s.pos+=d
 for(let p of s.parts)while(p.i<p.a.length&&p.at<=s.pos+.05){
  let n=p.a[p.i++],at=Math.max(0,p.at-s.pos);p.at+=n.l;if(p.at<s.pos-.1)continue
  if(n.f)tone(n.f,n.l*.92,at,s.vol*p.v*.8,p.w,s.out||undefined);else if(n.n!=='p')drum(n.n,at,s.vol*1.6,s.out||audio?.destination)
 }
 if(s.pos>=s.len){if(s.loop){s.pos-=s.len;for(let p of s.parts)p.i=p.at=0}else{deck[slot]=null;s.end?.()}}
}
const RINGS=[
 ['Gran Vals','225: 8e6 8d6 4f#5 4g#5 8c#6 8b5 4d5 4e5 8b5 8a5 4c#5 4e5 2a5 4p'],
 ['Timbre','400: 16e6 16c6 16e6 16c6 16e6 16c6 16e6 16c6 16e6 16c6 16e6 16c6 2p'],
 ['Para Elisa','125: 16e6 16d#6 16e6 16d#6 16e6 16b5 16d6 16c6 8a5 16p 16c5 16e5 16a5 8b5 16p 16e5 16g#5 16b5 8c6 16p 16e5 16e6 16d#6 16e6 16d#6 16e6 16b5 16d6 16c6 8a5 16p 16c5 16e5 16a5 8b5 16p 16e5 16c6 16b5 4a5 4p'],
 ['Alegría','140: 4e5 4e5 4f5 4g5 4g5 4f5 4e5 4d5 4c5 4c5 4d5 4e5 4e5. 8d5 2d5 4e5 4e5 4f5 4g5 4g5 4f5 4e5 4d5 4c5 4c5 4d5 4e5 4d5. 8c5 2c5'],
 ['Marcha turca','125: 16b5 16a5 16g#5 16a5 8c6 8p 16d6 16c6 16b5 16c6 8e6 8p 16f6 16e6 16d#6 16e6 16b6 16a6 16g#6 16a6 16b6 16a6 16g#6 16a6 4c7 4p'],
 ['La cucaracha','130: 16c5 16c5 16c5 8f5. 8a5 16c5 16c5 16c5 8f5. 8a5 8p 8f5 16f5 16e5 16e5 16d5 16d5 4c5 8p'],
 ['Guillermo Tell','140: 16g5 16g5 8g5 16g5 16g5 8g5 16g5 16g5 8c6 8d6 8e6 16g5 16g5 8g5 16g5 16g5 8c6 16e6 16e6 8d6 8b5 8g5 4p'],
 ['Cascabeles','170: 4e5 4e5 2e5 4e5 4e5 2e5 4e5 4g5 4c5. 8d5 1e5 4f5 4f5 4f5. 8f5 4f5 4e5 4e5 8e5 8e5 4e5 4d5 4d5 4e5 2d5 2g5'],
 ['Cumbia',['100: 8a4 16c5 16e5 8a5 16e5 16c5 8g4 16b4 16d5 8g5 16d5 16b4 8f4 16a4 16c5 8f5 16c5 16a4 8e4 16g#4 16b4 8e5 8p','100: 4a2 8e3 8e3 4g2 8d3 8d3 4f2 8c3 8c3 4e2 8b2 8b2','100: 8k 16h 16h 8s 16h 16h 8k 16h 16h 8s 16h 16h 8k 16h 16h 8s 16h 16h 8k 16h 16h 8s 16h 16h']],
 ['Bip','240: 16c7 8p 16c7 2p']]
const ALERTS=[['Bip bip','240: 16a6 16p 16a6'],['Campana','200: 16e7 16c7 8g6'],['Gota','300: 16c6 16g6 16c7'],['Especial','260: 16g6 16p 16g6 16p 16g6 8p 8g6 16p 8g6 8p 16g6 16p 16g6 16p 16g6']]
