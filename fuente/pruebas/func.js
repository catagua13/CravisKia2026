const {boot}=require('./monkey.js'),assert=require('assert'),file=process.argv[2];process.argv[2]=file
const mk=(store={})=>{const g=boot(store);g.seen=[];g.$(`{const t0=txt;txt=function(s,x,y,col,b){seen.push(String(s));return t0(s,x,y,col,b)};const t2=txt2;txt2=function(s,...a){seen.push(String(s));return t2(s,...a)}}`)
 g.k=s=>{for(const w of s.trim().split(/\s+/))if(w[0]==='~'){for(let i=0,n=Math.round(+w.slice(1)*20);i<n;i++)g.$('phone.tick(.05)')}else if(w[0]==='!'){g.KK=w.slice(1);g.$('phone.hold(KK)')}else{g.KK=w;g.$('phone.key(KK);phone.tick(.01)')}}
 g.see=()=>{g.seen.length=0;g.$('phone.draw()');return g.seen.join(' | ')};g.has=(t,m)=>assert.ok(g.see().includes(t),(m||'')+' esperaba "'+t+'" y vi: '+g.seen.join(' | '));g.mem=()=>JSON.parse(store.cravis1600);return g}
const on=s=>{const g=mk(s);g.k('end ~6');return g},ok=m=>console.log('ok  '+m)
Math.random0=Math.random
let st={},g=on(st)
g.has('2 mensajes');g.k('rs');g.has('Menú');ok('enciende, avisa los mensajes, queda en espera')
// escribir con las teclas del teléfono: "Hola"
g.k('left 4 4 ~1 6 6 6 ~1 5 5 5 ~1 2');g.has('Hola');g.k('!2');g.has('Hol2');g.k('rs 2 ~1 ls ls 0');g.k('rs end');ok('pulsación múltiple, mayúscula inicial y mantener para cifra')
g=on(st={});g.k('rs down 2 2 ls down ls c:h c:o c:l c:a c:? ls ls ~2.2 ~1.6');assert.equal(g.mem().sent[0].m,'hola?');const who=g.mem().sent[0].w;g.k('~20');assert.equal(g.mem().inbox[0].w,who);g.k('end');g.has('1 mensaje');ok('mensaje a '+who+' y respuesta: "'+g.mem().inbox[0].m+'"')
g=on(st);assert.equal(g.mem().sent[0].m,'hola?');ok('se guarda al apagar')
g.k('rs * # 0 6 #');g.has('351602');g.k('rs * 6 1 1 # ~1.5');g.has('Tu saldo');g.k('end');ok('códigos *#06# y *611#')
g.k('2 !2 ~5.6');g.has('¿Dónde');g.k('~30');g.has('Menú');assert.equal(g.mem().calls[0].w,'Mamá');ok('marcación rápida: llama a Mamá, conversa y cuelga sola')
g.k('9 1 1 call');g.has('juguete');g.k('end');ok('911 no simula una emergencia')
// alarma
const hh=()=>{const d=new Date;return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
g.k('rs down down down down ls ls up up');g.k('end');let h=hh();g.k('rs down down down down ls down ls '+h.replace(':','').split('').join(' ')+' ls ~2');g.has('¡Alarma!');g.k('ls');g.k('~3');assert.ok(!g.see().includes('¡Alarma!'));ok('la alarma suena a su hora una sola vez')
// recordatorio
g.k('end ls 4 4 4 4 ls ls c:P c:a c:n ok ls');h=hh();g.k(h.replace(':','').split('').join(' ')+' ls ~3');g.has('Recordatorio');g.has('Pan');g.k('ls');assert.equal(g.mem().memos.length,0);ok('recordatorio')
// fútbol dentro del teléfono
g.k('end rs ls ~1');assert.equal(g.$('scene'),'intro');g.k('~2');assert.equal(g.$('scene'),'home');g.k('ls');if(g.$('scene')!=='mode')g.k('ls');g.$("go('team')");g.k('ok ~4');assert.equal(g.$('scene'),'play');g.k('~3 end');g.has('Menú');assert.equal(g.$('scene'),'home');g.k('rs ls ok');assert.equal(g.$('menu()[0]'),'Continue');const min=g.$('minute');g.k('ok');assert.equal(g.$('scene'),'play');assert.equal(g.$('minute')>=min,true);g.k('rs');assert.equal(g.$('scene'),'pause');g.$('phone.blur()');g.k('down down ok rs');g.has('Ir a');ok('partido: tecla roja sale, Continue lo retoma, atrás vuelve al teléfono')
// alarma durante el partido -> pausa
g.k('end rs ls ok ok');assert.equal(g.$('scene'),'play');g.k('end rs down down down down ls down ls');h=hh();g.k(h.replace(':','').split('').join(' ')+' ls');g.k('rs end');g.k('rs ls ok ok');ok('—')
// perfil silencio por tecla #, apagar manteniendo la roja
g.k('end ~3 end ~3');g=on(st={});g.k('rs # !#');g.k('~2');assert.equal(g.mem().prof,1);g.k('!end ~1.5');assert.ok(g.$('phone.isOff'));g.k('end ~6');assert.ok(!g.$('phone.isOff'));ok('mantener # = silencio; mantener roja = apagar')
// bloqueo
g.k('rs');g.k('end rs');g=on(st={});g.k('rs ls *');g.k('~2');g.has('Desbloq.');g.k('5 ~2');g.has('Desbloq.');g.k('ls * ~2');g.has('Menú');ok('bloqueo de teclado')
// ajustes
g.k('ls right right right ls right right ls ls down down ls');assert.equal(g.mem().theme,2);g.k('down down down ls rs rs rs rs rs rs c:A c:n c:a ls ~2 end');assert.equal(g.mem().oper,'Ana');g.has('Ana');ok('tema y operador')
// nuevo contacto
g.k('ls right ls right ls c:Z c:o c:e ls 1 2 3 ls ls ~2');assert.ok(g.mem().contacts.some(c=>c.n==='Zoe'&&c.num==='123'));g.k('end');g.k('down c:z ls call');g.k('~1 end');ok('contacto nuevo y salto por letra')
// demo
g.k('end ~2 end ~2');g=on(st={});g.k('rs ls left left ls left ls');let vis=new Set;for(let i=0;i<90;i++){g.k('~0.5');vis.add(g.see().slice(0,24))}g.has('Menú');ok('demostración: '+vis.size+' vistas y vuelve al inicio')
// instagram: publicar
g=on(st={});g.k('rs right right ls ~1 ls down ls ls c:H c:i ls ~2');assert.equal(g.mem().fotos[0].m,'Hi');g.k('end ~40');assert.ok(g.mem().fotos[0].l>0);ok('CravisGram: foto publicada con '+g.mem().fotos[0].l+' me gusta')
g=on(st={});g.k('rs right right right ls ~1 down ls c:H c:e c:y ls ~2 end ~30');assert.equal(g.mem().posts[0].m,'Hey');assert.ok(g.mem().posts[0].l>0);ok('CravisBook: publicación con '+g.mem().posts[0].l+' me gusta y comentario: '+Object.values(g.mem().chat)[0])
g=on(st={cravis1600:JSON.stringify({capp:{num:'+593991234567',pre:'+593'}})});g.k('rs right right right right ls ~1 ls ls c:O c:k ls ~8');let a=g.mem().chat.Andrea;assert.ok(a.at(-1).m!=='Ok'&&!a.at(-1).me);ok('CravisApp (ya registrado) responde: '+a.at(-1).m)
g.k('end rs');g=on(st={});g.k('rs right left left ls ~1 ls ~2 end');assert.ok(g.$('deck.music&&!deck.music.paused'));ok('CravisFy sigue sonando en la pantalla de inicio');g.k('right left ls ~1 ls');
