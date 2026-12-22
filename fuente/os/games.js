
/* ---------- Juegos ---------- */
const games=()=>shelf([{t:'Soccer League',ic:'ball',big:icon,do:playSoccer},{t:'Rebote',ic:'bote',do:boteMenu},{t:'Rapid Roll',ic:'roll',small:beast,do:rollMenu},{t:'Snake Xenzia',ic:'worm',small:snake,do:wormMenu},{t:'Carrom',ic:'carrom',do:carromMenu},{t:'Críquet',ic:'criquet',do:criqMenu},{t:'Dados',ic:'dados',do:dadosMenu},{t:'Trivia',ic:'trivia',do:trivMenu}])
function playSoccer(){
 push({raw:true,game:true,soccer:true,mute:true,open(){go('intro')},draw(){draw()},tick(d){tick(d)},blur(){if(scene==='play')go('pause')},
  key(k){play1(ARROW[k]||{ls:'ok',rs:'back',call:'5'}[k]||k)},
  quit(){if(scene==='result')advance();if(scene==='walk')kickoff(0,1.6);if(scene!=='home'&&scene!=='intro')go('home')}})
}
function gameOver(points,key,again){
 let best=points>S.best[key];if(best){S.best[key]=points;store()}
 if(sound)best?PIT.gran():notes([392,262],.08,.1)
 push({draw(){paper();center('Fin del juego',3);center('Puntos: '+points,18,ink,0);center(best?'¡Nuevo récord!':'Récord: '+S.best[key],33,best?tint[1]:dim,0);soft('Otra vez','Salir')},key(k){if(k==='ls'){pop();again()}else if(k==='rs')pop()}})
}

/* Snake Xenzia: campo de 21x9 casillas de 4 px, como en la foto */
const MAZES=['Sin laberinto','Caja','Túnel','Molino','Rieles','Apartamento'],CW=21,CH=9
let worm=null
function mazeCells(m){
 let s=new Set,h=(x,y,n)=>{for(let i=0;i<n;i++)s.add(x+i+y*CW)},v=(x,y,n)=>{for(let i=0;i<n;i++)s.add(x+(y+i)*CW)}
 if(m===2){h(0,0,4);h(17,0,4);h(0,8,4);h(17,8,4);v(0,0,3);v(20,0,3);v(0,6,3);v(20,6,3);h(6,2,9);h(6,6,9)}
 if(m===3){v(7,0,4);v(13,5,4);h(14,3,7);h(0,5,7)}
 if(m===4){h(0,2,8);h(13,2,8);h(0,6,8);h(13,6,8)}
 if(m===5){v(6,0,3);v(6,6,3);v(14,0,3);v(14,6,3);h(0,3,4);h(17,5,4);h(9,2,3);h(9,6,3)}
 return s
}
const sand=sheet(CW*4,CH*4);{let g=sand.getContext('2d');for(let y=0;y<CH*4;y++)for(let x=0;x<CW*4;x++){let v=rnd();g.fillStyle=v<.1?'#8d8266':v<.24?'#b3a883':v<.4?'#ddd3b4':'#cdc2a0';g.fillRect(x,y,1,1)}}
function wormNew(){
 worm={b:[7,6,5,4].map(x=>x+4*CW),dir:1,turns:[],fat:new Set,walls:mazeCells(S.worm.maze),box:S.worm.maze===1,score:0,eaten:0,bonus:null,wait:.8,dead:0};wormFood();wormPlay()
}
function wormFood(){let free=[];for(let i=0;i<CW*CH;i++)if(!worm.b.includes(i)&&!worm.walls.has(i)&&!worm.bonus?.at.includes(i))free.push(i);worm.food=pick(free)}
function wormPlay(){
 const DIRS=[[0,-1],[1,0],[0,1],[-1,0]]
 const s={raw:true,game:true,mute:true,blur(){pop()},
  key(k){
   let d={up:0,right:1,down:2,left:3,2:0,6:1,8:2,4:3}[k]
   if(d!==undefined){let l=worm.turns.at(-1)??worm.dir;if(d%2!==l%2&&worm.turns.length<3)worm.turns.push(d)}
   else if(['rs','ls','*','ok','end'].includes(k)&&!worm.dead)pop()
  },
  tick(d){
   if(worm.dead){if((worm.dead-=d)<=0){let p=worm.score;worm=null;pop();gameOver(p,'worm',wormNew)}return}
   if(worm.bonus&&(worm.bonus.t-=d)<=0){worm.bonus=null;SFX.sePremio()}
   if((worm.wait-=d)>0)return
   worm.wait+=.36-.034*S.worm.lv
   if(worm.turns.length)worm.dir=worm.turns.shift()
   let h=worm.b[0],x=h%CW+DIRS[worm.dir][0],y=(h/CW|0)+DIRS[worm.dir][1],hit=x<0||y<0||x>=CW||y>=CH
   x=(x+CW)%CW;y=(y+CH)%CH;let n=x+y*CW
   if(hit&&worm.box||worm.walls.has(n)||worm.b.slice(0,-1).includes(n)){worm.dead=1.3;SFX.choque();return}
   worm.b.unshift(n)
   if(n===worm.food){
    worm.score+=S.worm.lv;worm.eaten++;worm.fat.add(n);SFX.come();wormFood()
    if(worm.eaten%5===0){let f=[];for(let i=0;i<CW*CH;i++)if(i%CW<CW-1&&[i,i+1].every(q=>q!==worm.food&&!worm.b.includes(q)&&!worm.walls.has(q)))f.push(i);if(f.length){let i=pick(f);worm.bonus={at:[i,i+1],t:7,k:rnd()*3|0};SFX.premio()}}
   }else{
    let o=worm.b.pop();worm.fat.delete(o)
    if(worm.bonus?.at.includes(n)){worm.score+=S.worm.lv*5+Math.ceil(worm.bonus.t)*2;worm.bonus=null;SFX.vida()}
   }
  },
  draw(){
   if(!worm)return
   rect(0,0,96,68,'#cfc7b4')
   // muro de ladrillo con Caja; borde abierto en los demás laberintos
   if(worm.box)for(let y=0;y<51;y+=3)for(let x=-((y/3&1)*3);x<96;x+=6){rect(x,y,5,2,'#2d4474');rect(x,y+2,6,1,'#111a33');rect(x+5,y,1,2,'#111a33')}else{rect(4,4,88,40,'#8d8266');rect(0,44,96,7,'#cfc7b4')}
   c.drawImage(sand,6,6)
   const px=i=>[6+i%CW*4,6+(i/CW|0)*4],k='#1d2027'
   worm.walls.forEach(i=>{let [x,y]=px(i);rect(x,y,4,4,'#2d4474');rect(x,y+3,4,1,'#111a33');rect(x+3,y,1,4,'#111a33')})
   {let [x,y]=px(worm.food);rect(x+1,y,2,4,'#1c74d8');rect(x,y+1,4,2,'#1c74d8');rect(x+1,y+1,1,1,'#bfe2ff')}
   if(worm.bonus){let [x,y]=px(worm.bonus.at[0]),q=['#b3261e','#1f7a35','#7a2fa0'][worm.bonus.k];rect(x+1,y,6,3,q);rect(x,y+1,8,1,q);for(let i of [1,3,6])rect(x+i,y+3,1,1,q);rect(x+6,y+1,1,1,white)}
   if(!worm.dead||T*6%2<1){
    worm.b.forEach((i,n)=>{
     if(!n)return
     let [x,y]=px(i),[u,v]=px(worm.b[n-1]),last=n===worm.b.length-1,o=last?1:0,w=last?1:3
     rect(x+o,y+o,w,w,k);if(Math.abs(u-x)+Math.abs(v-y)===4)rect(Math.min(x,u)+o,Math.min(y,v)+o,u===x?w:4+w,v===y?w:4+w,k)
     if(worm.fat.has(i))rect(x-1,y-1,5,5,k)
    })
    worm.b.forEach((i,n)=>{let [x,y]=px(i);if(n&&n&1&&n<worm.b.length-1)rect(x+1,y+1,1,1,'#6f7a86')})
    let [x,y]=px(worm.b[0]),[a,b]=DIRS[worm.dir],[fx,fy]=px(worm.food),f=a+b>0?3:-1
    if(a){rect(x,y-1,3,5,k);rect(x+f,y,1,3,k);rect(x+1,y,1,1,white)}else{rect(x-1,y,5,3,k);rect(x,y+f,3,1,k);rect(x,y+1,1,1,white);rect(x+2,y+1,1,1,white)}
    if(Math.abs(fx-x)+Math.abs(fy-y)<9)rect(a?x+f:x+1,a?y+1:y+f,1,1,'#cdc2a0')
   }
   let t='#1c1021';txt(String(worm.score).padStart(4,'0'),4,54,t,1);if(worm.bonus){rect(42,57,50,5,'#9a93b8');rect(42,57,Math.round(worm.bonus.t/7*50),5,'#2f5fae')}else txt('Nivel '+S.worm.lv,92-width('Nivel '+S.worm.lv),54,'#5f5848')
  }}
 push(s)
}
function wormMenu(){open('Snake Xenzia',()=>entries([...(worm?[['Continuar',wormPlay]]:[]),['Juego nuevo',wormNew],['Nivel',()=>gauge('Nivel',S.worm.lv,8,v=>S.worm.lv=Math.max(1,v))],['Laberintos',()=>pickOne('Laberintos',MAZES,S.worm.maze,i=>{S.worm.maze=i;worm=null})],['Récord',()=>toast('Récord: '+S.best.worm,'worm',2)],['Ayuda',()=>reader('Ayuda','Come para crecer. No choques con los muros ni contigo.\n2 4 6 8 o flechas: girar.\nCada 5 bocados sale un bicho que vale más.')]]))}

/* Rapid Roll: la bola cae y las plataformas suben */
let roll=null
function rollNew(){roll={x:48,y:26,on:null,v:11,score:0,lives:3,plats:[{x:36,y:40,w:24}],gap:0,bad:0,last:36,safe:1.2};for(let y=54;y<74;y+=13)rollPlat(y);rollPlay()}
function rollPlat(y){ // cada plataforma segura queda al alcance de la anterior
 let sp=roll.bad<1&&rnd()<.28,x=roll.last+(rnd()<.5?-1:1)*(13+rnd()*22);if(x<7||x>67)x=2*roll.last-x;x=clamp(x,7,67)
 if(sp){roll.bad=1;x=clamp(x+(x>roll.last?18:-18),7,67)}else{roll.bad=0;roll.last=x}
 roll.plats.push({x,y,w:20+rnd()*4,sp,h:!sp&&rnd()<.06})
}
function rollPlay(){
 const s={raw:true,game:true,mute:true,blur(){pop()},key(k){if(['rs','ls','*','ok','end'].includes(k))pop()},
  tick(d){
   let r=roll,dx=dir()[0];if(!r)return
   if(r.over){if((r.over-=d)<=0){let p=r.score|0;roll=null;pop();gameOver(p,'roll',rollNew)}return}
   if(r.hurt>0){if((r.hurt-=d)<=0){let p=r.plats.filter(q=>!q.sp&&q.y>30&&q.y<56)[0]||(r.plats.push({x:36,y:46,w:24}),r.plats.at(-1));r.on=p;r.x=p.x+p.w/2;r.y=p.y-3;r.safe=1.2;SFX.aparece()}return}
   r.safe-=d;r.v=Math.min(28,r.v+d*.11);r.score+=d*r.v*.9
   for(let p of r.plats)p.y-=r.v*d
   if((r.gap+=r.v*d)>13){r.gap-=13;rollPlat(70)}
   r.plats=r.plats.filter(p=>p.y>15)
   r.x=clamp(r.x+dx*56*d,8,88)
   if(r.on&&(!r.plats.includes(r.on)||r.x<r.on.x-1.5||r.x>r.on.x+r.on.w+1.5))r.on=null
   if(r.on)r.y=r.on.y-3
   else{
    let y0=r.y;r.y+=(27+r.v*.6)*d
    for(let p of r.plats)if(r.x>p.x-1.5&&r.x<p.x+p.w+1.5&&y0+3<=p.y+r.v*d+.6&&r.y+3>=p.y){if(p.sp&&r.safe<=0)return s.hurt('pincho');r.on=p;r.y=p.y-3;SFX.plataforma();break}
   }
   if(r.on?.h){r.on.h=false;r.lives=Math.min(9,r.lives+1);SFX.vida()}
   if(r.y<19)s.hurt('pincho');else if(r.y>70)s.hurt('caida')
  },
  hurt(k){let r=roll;r.lives--;r.on=null;k==='caida'?SFX.caida():SFX.pinchazo();if(r.lives<=0)r.over=1.2;else r.hurt=.9},
  draw(){
   let r=roll;if(!r)return
   shade(0,68,['#5fa3cf','#4b8fc4','#3f7fb8'])
   for(let p of r.plats){let x=Math.round(p.x),y=Math.round(p.y);if(p.sp){for(let i=0;i<p.w-2;i+=3){rect(x+i,y+1,3,2,'#26355c');rect(x+i+1,y-1,1,2,'#e9eef8')}}else{rect(x,y,p.w,3,'#1f4a94');rect(x,y,p.w,1,'#7db4ee')}if(p.h)c.drawImage(heart,x+(p.w/2|0)-3,y-7)}
   let x=Math.round(r.x)-3,y=Math.round(r.y)-3
   if(r.hurt>0||r.over>0){let k=(r.over?1.2-r.over:.9-r.hurt)*16;for(let i=0;i<8;i++)rect(r.x+Math.cos(i*.785)*k,clamp(r.y,18,64)+Math.sin(i*.785)*k,2,2,i&1?'#e2473c':'#ffc6bd')}
   else if(r.safe<=0||T*10%2<1.4)c.drawImage(ballS,x,y)
   for(let i=0;i<96;i+=4){rect(i,12,4,1,'#26355c');rect(i+1,13,2,1,'#e9eef8');rect(i+1,14,1,2,'#e9eef8')}
   for(let w of [0,91]){rect(w,12,5,56,'#c5793a');for(let q=12;q<68;q+=6){rect(w,q,5,1,'#6f3c17');rect(w+((q/6&1)?1:3),q,1,6,'#6f3c17')}}
   rect(0,0,96,12,'#16325f');c.drawImage(heart,2,3);txt('×',11,0,white);txt(r.lives,19,0,white,1);let n=String(r.score|0).padStart(8,'0');txt(n,94-width(n,1),0,white,1)
  }}
 push(s)
}
const heart=bmp('.ww.ww./wkwwwww/wwwwwww/wwwwwww/.wwwww./..www../...w...','#f04a5c','#ffd0d4'),ballS=bmp('..www../.wkwww./wkwwwww/wwwwwww/wwwwwww/.wwwww./..www..','#e2473c','#ffc6bd')
function rollMenu(){open('Rapid Roll',()=>entries([...(roll?[['Continuar',rollPlay]]:[]),['Juego nuevo',rollNew],['Récord',()=>toast('Récord: '+S.best.roll,'roll',2)],['Ayuda',()=>reader('Ayuda','Rueda con 4 y 6 o las flechas. Baja de plataforma en plataforma sin tocar los picos ni caer al vacío.\nLos corazones dan vidas.')]]))}
