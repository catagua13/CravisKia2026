
/* ================= DADOS (versión propia del CRAVIS) =================
   Dos juegos: Generala contra el CRAVIS (5 dados, 3 tiros por turno, 11 casillas)
   y Mayor o menor (adivina si la próxima suma de dos dados será mayor o menor). */
const DADO_PIPS={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}
function dado(x,y,s,v,o={}){
 const borde=o.borde||'#3a3550'
 rect(x+1,y,s-2,s,borde);rect(x,y+1,s,s-2,borde);rect(x+1,y+1,s-2,s-2,o.cara||'#fffdf4');rect(x+1,y+s-2,s-2,1,'#d9d4c4')
 if(!v){txt('?',Math.round(x+s/2-2),Math.round(y+s/2-6),'#8a86a0');return}
 const p=s<20?2:3,m=s<20?3:5,st=(s-2*m-p)/2
 for(const [i,j] of DADO_PIPS[v])rect(x+m+i*st,y+m+j*st,p,p,v===1?'#d23a3a':'#1c1021')
}
const d6=()=>1+(rnd()*6|0)
const dSnd={cae:PIT.toque,guarda:PIT.toque,anota:PIT.toque,bien:PIT.bien,mal:PIT.mal,igual:PIT.toque,gran:PIT.gran,rueda:PIT.nada} // pocos pitidos secos

/* ---------- Generala ---------- */
const GN_NOMBRE=['Unos','Doses','Treses','Cuatros','Cincos','Seises','Escalera','Full','Póker','Generala','Doble generala']
function gnPuntos(d,i,primero,hoja){
 const c=[0,0,0,0,0,0,0];d.forEach(v=>c[v]++);const s=c.slice(1).sort((a,b)=>b-a)
 if(i<6)return c[i+1]*(i+1)
 const esc=[[1,2,3,4,5],[2,3,4,5,6],[3,4,5,6,1]].some(r=>r.every(v=>c[v]===1))
 if(i===6)return esc?(primero?25:20):0
 if(i===7)return s[0]===3&&s[1]===2?(primero?35:30):0
 if(i===8)return s[0]>=4?(primero?45:40):0
 if(i===9)return s[0]===5?50:0
 return s[0]===5&&hoja[9]===50?100:0
}
const gnTotal=h=>h.reduce((a,b)=>a+(b||0),0)
let gnJ=null
function gnNew(){gnJ={d:[0,0,0,0,0],keep:[0,0,0,0,0],tiros:0,quien:0,ronda:1,hoja:[[],[]],anim:0,cpu:null,msg:'',mt:0,fase:'tirar',gana:-1,cur:0};gnPlay()}
function gnTira(g){if(g.tiros>=3||g.keep.every(Boolean)&&g.tiros)return;g.fase='rueda';g.anim=.55;g.rt=0}
function gnCae(g){
 g.d=g.d.map((v,i)=>g.keep[i]&&g.tiros?v:d6());g.tiros++;dSnd.cae()
 if(g.tiros===1&&g.d.every(v=>v===g.d[0])){g.gana=g.quien;g.fase='fin';g.t=2.6;g.msg='¡Generala servida!';g.mt=2.6;if(!g.quien)g.hoja[0][9]=50;dSnd.gran();return}
 g.fase=g.quien?'cpu':'tirar'
}
function gnAnota(p,i){
 const g=gnJ,v=gnPuntos(g.d,i,g.tiros===1,g.hoja[p]);g.hoja[p][i]=v
 g.msg=(p?'CPU: ':'')+(i===10?'Doble':GN_NOMBRE[i])+' '+v;g.mt=1.6;v?dSnd.anota():beep(220,.08)
 g.keep=[0,0,0,0,0];g.tiros=0 // los dados quedan a la vista mientras se lee lo anotado
 if(p){g.ronda++;if(g.ronda>11){const a=gnTotal(g.hoja[0]),b=gnTotal(g.hoja[1]);g.gana=a>b?0:a<b?1:-1;g.fase='fin';g.t=2.6;g.msg=a>b?'¡Ganaste!':a<b?'Gana el CRAVIS':'Empate';g.mt=2.6;return}g.quien=0;g.fase='tirar'}
 else{g.quien=1;g.fase='cpu';g.cpu={t:1.7}}
}
// El CRAVIS: guarda lo que más se repite (o la escalera si está cerca) y anota donde más le conviene
function gnGuarda(d,h){
 const c=[0,0,0,0,0,0,0];d.forEach(v=>c[v]++)
 if(h[6]===undefined)for(const r of [[1,2,3,4,5],[2,3,4,5,6],[3,4,5,6,1]])if(r.filter(v=>c[v]).length>=4){const u=new Set;return d.map(v=>r.includes(v)&&!u.has(v)&&u.add(v)?1:0)}
 const o=[1,2,3,4,5,6].sort((a,b)=>c[b]-c[a]||b-a)
 if(h[7]===undefined&&c[o[0]]===3&&c[o[1]]===2)return [1,1,1,1,1]
 if(c[o[0]]===1){const v=[6,5,4].find(v=>h[v-1]===undefined);return d.map(x=>x===v?1:0)}
 return d.map(x=>x===o[0]?1:0)
}
const GN_CERO={10:1,0:2,1:4,9:6,2:7,6:8,8:9,7:10,3:12,4:14,5:16} // qué casilla tachar primero si no queda otra
function gnElige(d,h,primero){
 let best=-1,bv=-1e9
 for(let i=0;i<11;i++){if(h[i]!==undefined)continue;const p=gnPuntos(d,i,primero,h),v=p?(i<6?p-2.5*(i+1):p):-GN_CERO[i];if(v>bv){bv=v;best=i}}
 return best
}
function gnCpu(g,d){
 if(g.fase!=='cpu')return
 if((g.cpu.t-=d)>0)return
 const h=g.hoja[1],listo=g.tiros&&[9,8,7,6].some(i=>h[i]===undefined&&gnPuntos(g.d,i,g.tiros===1,h)>0)
 if(g.tiros)g.keep=gnGuarda(g.d,h)
 if(g.tiros<3&&!listo&&!(g.tiros&&g.keep.every(Boolean))){g.cpu.t=.9;gnTira(g)}
 else{g.cpu.t=1.7;gnAnota(1,gnElige(g.d,h,g.tiros===1))}
}
function gnPlay(){
 const s={raw:true,game:true,mute:true,hint:'generala',blur(){pop()},
  key(k){
   const g=gnJ;if(!g)return
   if(k==='end'||k==='*')return pop()
   if(k==='0'||k==='#')return gnHoja()
   if(g.quien||g.fase!=='tirar')return
   const elige=g.tiros>0&&g.tiros<3 // entre tiros: 4 y 6 mueven la flecha, 5 guarda o suelta ese dado
   if(k==='ls'||k==='call'||!elige&&(k==='5'||k==='ok')){if(g.tiros<3)gnTira(g);return}
   if(k==='rs'){if(g.tiros)gnAnotar();else pop();return}
   const m={4:-1,left:-1,6:1,right:1}[k];if(m&&elige){g.cur=(g.cur+m+5)%5;dSnd.guarda();return}
   if((k==='5'||k==='ok')&&elige){g.keep[g.cur]^=1;dSnd.guarda(g.keep[g.cur])}
  },
  tick(d){
   const g=gnJ;if(!g)return
   if(g.mt>0)g.mt-=d
   if(g.fase==='rueda'){g.anim-=d;g.rt-=d;if(g.rt<=0){g.rt=.06;dSnd.rueda()}if(g.anim<=0)gnCae(g)}
   else if(g.fase==='cpu')gnCpu(g,d)
   else if(g.fase==='fin'&&(g.t-=d)<=0){const p=gnTotal(g.hoja[0]);gnJ=null;pop();gameOver(p,'generala',gnNew)}
  },
  draw(){
   const g=gnJ;if(!g)return
   shade(0,68,['#1f6b45','#185a3a'])
   const a=gnTotal(g.hoja[0]),b=gnTotal(g.hoja[1])
   txt('Tú '+a,2,0,g.quien?'#8fbfa2':white);{const t='CPU '+b;txt(t,94-width(t),0,g.quien?white:'#8fbfa2')}
   {const r=Math.min(g.ronda,11)+'/11';txts(r,47-r.length*2,4,'#cfe8d8')}
   for(let i=0;i<5;i++){
    const x=3+i*18,k=g.keep[i]&&g.tiros,y=k?13:16,oculto=!g.tiros&&g.mt<=0&&g.fase!=='rueda'&&g.fase!=='fin',v=g.fase==='rueda'&&!(g.keep[i]&&g.tiros)?d6():oculto?0:g.d[i]
    dado(x,y,15,v,{borde:k?'#c98a0a':'#3a3550',cara:k?'#fff4cf':'#fffdf4'})
    if(k)rect(x+3,y+17,9,2,'#f2c531')
    if(!g.quien&&g.tiros>0&&g.tiros<3&&g.fase==='tirar'&&i===g.cur){ // flecha bajo el dado elegido
     const c=T*3%2<1.6?white:'#9fc9b0';rect(x-1,y-1,17,1,c);rect(x-1,y+15,17,1,c);rect(x-1,y,1,15,c);rect(x+15,y,1,15,c)
     for(let j=0;j<3;j++)rect(x+7-j,35+j,1+2*j,1,c)}
   }
   const msg=g.mt>0?g.msg:g.fase==='fin'?g.msg:g.quien?'Juega el CRAVIS':g.fase==='rueda'?'':!g.tiros?'Tira los dados':g.tiros<3?'Tiro '+g.tiros+' de 3':'Elige dónde anotar'
   if(msg)center(msg,41,white,0)
   if(!g.quien&&g.fase==='tirar')soft(g.tiros<3?'Tirar':'',g.tiros?'Anotar':'Salir')
  }}
 push(s)
}
function gnAnotar(){
 const g=gnJ
 open('Anotar',()=>GN_NOMBRE.map((t,i)=>({t,i})).filter(o=>g.hoja[0][o.i]===undefined).map(o=>({t:o.t,r:String(gnPuntos(g.d,o.i,g.tiros===1,g.hoja[0])),do(){pop();gnAnota(0,o.i)}})),{left:'Anotar'})
}
function gnHoja(){
 const g=gnJ,f=v=>v===undefined?'-':v
 open('Tú / CPU',()=>[...GN_NOMBRE.map((t,i)=>({t,r:f(g.hoja[0][i])+' / '+f(g.hoja[1][i])})),{t:'Total',r:gnTotal(g.hoja[0])+' / '+gnTotal(g.hoja[1])}],{left:' '})
}

/* ---------- Mayor o menor ---------- */
let mmJ=null
const mmProb=(s,mayor)=>{let n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(mayor?a+b>s:a+b<s)n++;return n/36}
function mmNew(){mmJ={d:[d6(),d6()],racha:0,pts:0,fase:'elige',t:0,rt:0,msg:'',mt:0,ap:null};mmPlay()}
function mmElige(g,mayor){
 if(g.fase!=='elige')return
 const s=g.d[0]+g.d[1],p=mmProb(s,mayor)
 if(!p){g.msg=mayor?'Es la más alta':'Es la más baja';g.mt=1.2;dSnd.mal();return}
 g.ap={mayor,s,p};g.fase='rueda';g.t=.6;g.rt=0
}
function mmPlay(){
 const s={raw:true,game:true,mute:true,hint:'mayor',blur(){pop()},
  key(k){
   const g=mmJ;if(!g)return
   if(k==='end'||k==='*')return pop()
   if(k==='ls'||k==='2'||k==='up')mmElige(g,true);else if(k==='rs'||k==='8'||k==='down')mmElige(g,false)
  },
  tick(d){
   const g=mmJ;if(!g)return
   if(g.mt>0)g.mt-=d
   if(g.fase==='rueda'){
    g.rt-=d;if(g.rt<=0){g.rt=.06;dSnd.rueda()}
    if((g.t-=d)<=0){
     g.d=[d6(),d6()];const n=g.d[0]+g.d[1],{mayor,s,p}=g.ap;dSnd.cae()
     if(n===s){g.msg='Igual: sigues';g.mt=1.2;g.fase='elige';dSnd.igual()}
     else if(n>s===mayor){const v=Math.max(10,Math.round(10/p));g.racha++;g.pts+=v;g.msg='¡Bien! +'+v;g.mt=1.2;g.fase='elige';dSnd.bien()}
     else{g.msg='Fallaste';g.mt=1.8;g.fase='fin';g.t=1.8;dSnd.mal()}
    }
   }
   else if(g.fase==='fin'&&(g.t-=d)<=0){const p=g.pts;mmJ=null;pop();gameOver(p,'mayor',mmNew)}
  },
  draw(){
   const g=mmJ;if(!g)return
   shade(0,68,['#1f6b45','#185a3a'])
   txt('Racha '+g.racha,2,0,'#cfe8d8');{const t=String(g.pts);txt(t,94-width(t,1),0,white,1)}
   const v=i=>g.fase==='rueda'?d6():g.d[i]
   dado(20,13,24,v(0));dado(52,13,24,v(1))
   center(g.mt>0?g.msg:g.fase==='rueda'?'...':'Suma '+(g.d[0]+g.d[1]),40,white,0)
   if(g.fase==='elige')soft('Mayor','Menor')
  }}
 push(s)
}
function dadosMenu(){
 S.best.generala??=0;S.best.mayor??=0
 open('Dados',()=>entries([...gnJ?[['Seguir generala',gnPlay]]:[],['Generala',gnNew],['Mayor o menor',mmNew],
  ['Récords',()=>reader('Récords','Generala: '+S.best.generala+'\nMayor o menor: '+S.best.mayor)],
  ['Ayuda',()=>reader('Ayuda','GENERALA\nJuegas contra el CRAVIS: 11 turnos y 3 tiros por turno. Tira con la tecla izquierda. Entre tiros, elige un dado con 4 y 6 y guárdalo o suéltalo con 5; luego vuelve a tirar.\nAnota en una casilla libre: Unos a Seises suman esos dados; Escalera 20, Full 30, Póker 40, Generala 50 y Doble generala 100 (5 más si salen en el primer tiro).\nGenerala en el primer tiro gana al instante. Con 0 ves la planilla.\nMAYOR O MENOR\nCon 2 o Mayor, 8 o Menor, adivina si la próxima suma será mayor o menor. Lo difícil da más puntos; si sale igual, sigues.')]]))
}
