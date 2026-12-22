const fs=require('fs'),vm=require('vm');const h=fs.readFileSync(process.argv[2],'utf8'),src=h.match(/<script>([\s\S]*)<\/script>/)[1]
const any=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='width'||k==='height'?100:any(),set:()=>true,apply:()=>any(),construct:()=>any()})
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},append(){},getContext:()=>any(),getBoundingClientRect:()=>({left:0,top:0,width:200,height:150}),set innerHTML(v){},get lastChild(){return el()}})
const ctx={document:{querySelector:el,createElement:el,body:el()},window:{},localStorage:{},requestAnimationFrame(){},devicePixelRatio:1,innerWidth:600,innerHeight:700,console,Math,JSON,Object,Set,String,Array}
vm.createContext(ctx);vm.runInContext(src,ctx)
vm.runInContext(`
function match(lv,bot,opts={}){
 level=lv;team='BRA';enemy='CHN';cup=false;start();let log={shots:[0,0],saves:0,kinds:{},poss:[0,0],steals:0,maxHold:0};let lastp=null,n=0,same=0
 const sh=shoot;let guard=0
 while((scene==='walk'||scene==='play')&&guard++<90*400){
  if(scene==='play'&&pause<=0&&bot)bot(1/90)
  const before=note;tick(1/90);if(note&&note!==before)log.kinds[note]=(log.kinds[note]||0)+1
  if(ball.p)log.poss[ball.p.s]++
  if(ball.shot&&!log.f){log.f=1;log.shots[ball.last?.s??ball.touch]++}if(!ball.shot)log.f=0
  for(const p of players)if(!isFinite(p.x+p.y+ball.x+ball.y))throw Error('NaN')
  const key=Math.round(ball.x)+','+Math.round(ball.y);same=key===lastp?same+1:0;lastp=key;if(same>log.maxHold)log.maxHold=same
 }
 held.clear();return {score:[...score],...log,guard,scene}
}
let bt=0
// Jugador simulado: avanza, esquiva un poco, pasa si lo presionan y tira según el cursor.
function human(d){
 bt-=d;if(bt>0)return;bt=.18;held.clear()
 const b=ball,m=players.filter(o=>o.s),g=players[11]
 if(b.p===sel&&sel.i){
  const near=Math.min(...m.map(o=>dist(o,sel))),far=b.y
  if(far<38&&Math.abs(aimX()-g.x)>8){kick(true);return}
  if(near<8&&rnd()<.35){held.add('2');kick(false);return}
  held.add('2');const lane=m.filter(o=>o.y<sel.y&&o.y>sel.y-22&&Math.abs(o.x-sel.x)<9&&o.i)[0]
  if(lane)held.add(lane.x>sel.x?'4':'6');else if(far<60)held.add(sel.x>60?'4':sel.x<48?'6':'2')
 }else if(b.p===sel){if(rnd()<.2)kick(false)}
 else if(b.p?.s===1||!b.p&&!b.q){
  const dx=b.x-sel.x,dy=b.y-sel.y;if(dy<-3)held.add('2');if(dy>3)held.add('8');if(dx<-3)held.add('4');if(dx>3)held.add('6')
  if(b.p&&dist(sel,b)<8&&rnd()<.4)kick(false)
 }
}
`,ctx)
const N=+process.argv[3]||20
for(const lv of [0,1,2])for(const bot of ['null','human']){
 const r=vm.runInContext(`Array.from({length:${N}},()=>match(${lv},${bot}))`,ctx)
 const avg=f=>(r.reduce((n,x)=>n+f(x),0)/N).toFixed(1),k={};r.forEach(x=>Object.entries(x.kinds).forEach(([a,b])=>k[a]=(k[a]||0)+b/N))
 console.log(['Easy','Normal','Hard'][lv].padEnd(7),bot.padEnd(6),'goles',avg(x=>x.score[0]),'-',avg(x=>x.score[1]),' tiros',avg(x=>x.shots[0]),'-',avg(x=>x.shots[1]),' pos',avg(x=>100*x.poss[0]/(x.poss[0]+x.poss[1])),'% V/E/D',r.filter(x=>x.score[0]>x.score[1]).length,r.filter(x=>x.score[0]===x.score[1]).length,r.filter(x=>x.score[0]<x.score[1]).length,' seg',avg(x=>x.guard/90),' parada máx',avg(x=>x.maxHold/90),Object.entries(k).map(([a,b])=>a+b.toFixed(1)).join(' '),r.every(x=>x.scene==='result')?'':'NO TERMINA')
}
