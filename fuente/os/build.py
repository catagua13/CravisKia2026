import sys,io,os
here=os.path.dirname(os.path.abspath(__file__))
R=lambda n:io.open(os.path.join(here,n),encoding='utf8',newline='').read().replace('\r\n','\n')
s=R('../base.html')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new=''):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# --- página
sub('<title>Soccer League</title>','<title>CRAVIS 1600</title>')
sub('<canvas aria-label="Soccer League"></canvas>','<canvas aria-label="Pantalla del teléfono"></canvas>')
cut('<footer>','<script>','<footer></footer>\n')
sub(".tap,.zoom .pc{display:none}@media(pointer:coarse){.pc{display:none}.tap{display:block}}\n","canvas{transition:filter .5s}.dim canvas{filter:brightness(.5)}.off canvas{filter:none}\n.buzz{animation:buzz .07s linear infinite}@keyframes buzz{25%{translate:.7% 0}75%{translate:-.7% .2%}}\n")
# --- juego dentro del teléfono
sub("/* Medidas tomadas del video","/* ================= SOCCER LEAGUE =================\n   Medidas tomadas del video")
sub("let scene='games',idx=0","let scene='home',idx=0")
sub("""function beep(f=600,d=.06,at=0){if(!sound||!audio)return;let o=audio.createOscillator(),g=audio.createGain(),s=audio.currentTime+at;o.type='square';o.frequency.value=f;g.gain.value=.035;o.connect(g).connect(audio.destination);o.start(s);o.stop(s+d)}""",
"""function tone(f,d,at=0,v=.035,type='square',out){
 if(!audio||v<=0)return
 let o=audio.createOscillator(),g=audio.createGain(),s=audio.currentTime+at;o.type=type;o.frequency.value=f
 g.gain.setValueAtTime(v,s);g.gain.setValueAtTime(v,s+d*.8);g.gain.linearRampToValueAtTime(0,s+d);o.connect(g).connect(out||audio.destination);o.start(s);o.stop(s+d)
}
let gameVol=.06 // volumen de los juegos: lo pone el teléfono según el perfil (0 en Silencio)
const beep=(f=600,d=.06,at=0)=>sound&&tone(f,d,at,gameVol)
const notes=(a,d=.06,gap=d)=>a.forEach((f,i)=>f&&beep(f,d,i*gap))
// Sonidos de los juegos: pocos pitidos cortos y secos, como los celulares de 2006 (sin melodías ni barridos)
const PIT={
 toque:()=>beep(1000,.02),             // golpe, patada, tiro
 alto:()=>beep(1500,.03),              // comer, meter una ficha
 bien:()=>notes([1175,1568],.04,.06),  // premio, acierto
 mal:()=>beep(150,.2),                 // choque, vida perdida, error
 gran:()=>notes([1047,1319,1568],.05,.07),
 nada:()=>{}}
const SFX={
 patada:PIT.toque,silbato:(n=1)=>{for(let i=0;i<n;i++)beep(1900,.13,i*.22)},gol:d=>d?PIT.gran():notes([392,262],.08,.1),
 come:PIT.alto,premio:PIT.nada,sePremio:PIT.nada,vida:PIT.bien,choque:PIT.mal,
 plataforma:PIT.nada,pinchazo:PIT.mal,caida:PIT.mal,aparece:PIT.nada,salto:PIT.nada}
let flySilent=false""")
sub("function go(s,i=0){scene=s;idx=i;age=0}","function go(s,i=0){if(s==='games')return phone.pop();scene=s;idx=i;age=0}")
sub(" case 'games':go('intro');break\n","")
sub(" go({home:'games',intro:'games',games:'games',team","  go({home:'games',intro:'games',team".replace('  go',' go'))
cut("const held=new Set,buttons={}","/* ---------- Formaciones","""const held=new Set,ARROW={up:'2',down:'8',left:'4',right:'6'}
function play1(k){ // una tecla dentro del juego
 if(k==='#'){sound=!sound;save();beep();return}
 if(k==='back'||k==='*')return back()
 if(scene==='play'){if(k==='5'||k==='ok')kick(false);if(k==='0')kick(true);return}
 beep()
 let a=menu()
 if(a&&'2846'.includes(k))idx=(idx+('24'.includes(k)?-1:1)+a.length)%a.length
 else if(scene==='help'&&'28'.includes(k))idx=clamp(idx+(k==='2'?-1:1),0,help.length-3)
 else if(['5','ok','0'].includes(k))choose()
}
const on=k=>held.has(k)||held.has({2:'up',8:'down',4:'left',6:'right'}[k])
function dir(){let h=s=>+[...s].some(on),x=h('369')-h('147'),y=h('789')-h('123'),l=Math.hypot(x,y)||1;return [x/l,y/l]}

""")
# --- pantalla
sub("const lcd=sheet(96,68),c=lcd.getContext('2d'),","let c;const lcd=sheet(96,68),")
sub("gc=ghost.getContext('2d')\n","gc=ghost.getContext('2d');c=lcd.getContext('2d')\n")
sub("function paper(){shade(0,68,['#fffdf9','#f3eff2','#ebe7f1'])}","""let skin=null,tint=['#e0485c','#c32740'] // tema y esquema de color elegidos en Ajustes
function paper(){if(skin)c.drawImage(skin,0,0);else shade(0,68,['#fffdf9','#f3eff2','#ebe7f1'])}
function bar(y,h,stops){c.globalAlpha=skin?.74:1;shade(y,h,stops);c.globalAlpha=1}""")
sub("""function soft(a='Select',b='Back'){
 shade(54,14,""","""const snug=(s,w)=>width(s,1)<=w?1:0
function soft(a='Select',b='Back'){
 bar(54,14,""")
sub("txt(a,Math.round((47-width(a,1))/2),55,ink,1);txt(b,Math.round(49+(47-width(b,1))/2),55,ink,1)","let m=snug(a,46)&snug(b,46);txt(a,Math.round((47-width(a,m))/2),55,ink,m);txt(b,Math.round(49+(47-width(b,m))/2),55,ink,m)")
sub("function head(s,n){shade(0,12,","function head(s,n=''){bar(0,12,")
sub("['#e0485c','#c32740'],0,a.length>3?93:96)","tint,0,a.length>3?93:96)")
cut("function games(){\n","function draw(){\n")
sub(" if(scene==='games')return games()\n","")
sub("function toggleZoom(){zoom=!zoom;document.body.classList.toggle('zoom',zoom);layout()}\nview.onclick=toggleZoom;onresize=layout;layout()","function toggleZoom(){zoom=!zoom;document.body.classList.toggle('zoom',zoom);layout()}")
# --- bucle
cut("let last=0\nfunction tick(d){","function tick(d){")
cut("function frame(now)","</script>","\n"+''.join(R(n) for n in ['core.js','tele1.js','tele2.js','games.js','bote.js','carrom.js','criquet.js','dados.js','trivia.js','apps.js','keys.js']))
# orden: el bloque del LCD queda donde estaba
out=sys.argv[1]
io.open(out,'w',encoding='utf8',newline='\n').write(s);print(len(s.encode()),'bytes')
