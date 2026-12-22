const fs=require('fs'),vm=require('vm');const s=fs.readFileSync(__dirname+'/sim.js','utf8')
const head=s.slice(s.indexOf('const any='),s.indexOf('const ctx='));eval(head.replace(/const (any|el)=/g,'var $1='))
const src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1]
exports.boot=(store={})=>{const c={document:{querySelector:el,createElement:el,body:el()},window:{},localStorage:store,requestAnimationFrame(){},matchMedia:()=>({matches:false}),devicePixelRatio:1,innerWidth:600,innerHeight:700,console,Math,JSON,Object,Set,Map,String,Array,Date};vm.createContext(c);vm.runInContext(src,c,{filename:'juego.js'});c.$=x=>vm.runInContext(x,c);return c}
if(require.main===module){
 const N=+process.argv[3]||60000,seen=new Map,bad=new Map
 for(let run=0;run<4;run++){
  const g=exports.boot();g.seen=seen;g.bad=bad
  g.$(`{const t0=txt;txt=function(s,x,y,col,b){for(const q of String(s))if(q!==' '&&!glyph[q])bad.set(q,s);seen.set(String(s),1);return t0(s,x,y,col,b)}}`)
  const keys=['up','down','left','right','ls','ls','ls','ok','rs','rs','call','end','0','1','2','3','4','5','6','7','8','9','*','#','c:a','c:ñ','c:7','c:+','c:,'],w=[6,14,5,14,12,4,2,5,7,4,1,.25,1,1,1,1,1,2,1,1,1,1,.7,.7,1,1,1,1,1],W=w.reduce((a,b)=>a+b)
  const hist=[];g.K='';let shut=0
  try{for(let i=0;i<N;i++){
   let r=Math.random()*W,j=0;while((r-=w[j])>0)j++
   const k=keys[j];hist.push(k);if(hist.length>40)hist.shift();g.K=k
   g.$("phone.key(K)");if(Math.random()<.02)g.$("if(K!=='end'||Math.random()<.1)phone.hold(K)");if(Math.random()<.004)g.$('phone.blur()')
   const n=1+(Math.random()*4|0);for(let q=0;q<n;q++)g.$('phone.tick('+(Math.random()<.1?.9:.07)+');phone.draw()')
   if(g.$('isFinite(T_())'.replace('T_()','1'))&&i%2000===0&&g.$('phone.isOff'))g.$("phone.key('ok')")
  }}catch(e){console.log('FALLO corrida',run,'\n',e.stack.split('\n').slice(0,7).join('\n'),'\nteclas:',hist.join(' '));process.exit(1)}
 }
 console.log('textos distintos',seen.size,'| letras sin glifo',[...bad].map(([a,b])=>JSON.stringify(a)+' en '+b));fs.writeFileSync(__dirname+'/seen.txt',[...seen.keys()].join('\n'))
}
