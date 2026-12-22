
/* ================= TRIVIA (versión propia del CRAVIS) =================
   Preguntas de cultura general en tres niveles; 3 vidas, 15 segundos por pregunta y un comodín por juego.
   Cada pregunta: [nivel, pregunta, respuesta correcta, incorrecta, incorrecta]. */
const TRIVIA=[
 [1,'¿Capital de Ecuador?','Quito','Guayaquil','Cuenca'],
 [1,'¿Días de una semana?','7','5','10'],
 [1,'¿Planeta más cercano al Sol?','Mercurio','Venus','Marte'],
 [1,'¿Azul y amarillo dan...?','Verde','Morado','Naranja'],
 [1,'¿Cuántas patas tiene una araña?','8','6','10'],
 [1,'¿Animal más grande del mundo?','Ballena azul','Elefante','Jirafa'],
 [1,'¿Qué gas necesitamos para vivir?','Oxígeno','Helio','Neón'],
 [1,'¿Jugadores por equipo en fútbol?','11','10','9'],
 [1,'¿En qué continente está Ecuador?','América','África','Europa'],
 [1,'¿Meses de un año?','12','10','13'],
 [1,'¿Islas famosas de Ecuador?','Galápagos','Canarias','Malvinas'],
 [1,'¿Estrella más cercana a la Tierra?','El Sol','Sirio','La Polar'],
 [1,'¿Lados de un triángulo?','3','4','5'],
 [1,'¿Qué animal maúlla?','Gato','Perro','Vaca'],
 [1,'El hielo es agua en estado...','Sólido','Líquido','Gaseoso'],
 [1,'¿Horas de un día?','24','12','48'],
 [1,'¿Moneda que usa Ecuador?','Dólar','Sucre','Euro'],
 [1,'¿Océano frente a Ecuador?','Pacífico','Atlántico','Índico'],
 [1,'¿Qué sigue: 2, 4, 6...?','8','7','10'],
 [1,'¿Colores del arcoíris?','7','5','9'],
 [1,'¿Animal llamado rey de la selva?','León','Tigre','Oso'],
 [1,'¿Cuánto es 7 × 8?','56','54','64'],
 [1,'¿Volcán más alto de Ecuador?','Chimborazo','Cotopaxi','Pichincha'],
 [1,'¿Satélite natural de la Tierra?','La Luna','Fobos','Titán'],
 [1,'¿Años de un siglo?','100','1000','10'],
 [1,'¿Qué ave no puede volar?','Pingüino','Paloma','Loro'],
 [1,'¿Cuánto es 9 + 6?','15','14','16'],
 [1,'¿Lados de un cuadrado?','4','3','6'],
 [2,'¿Capital de Australia?','Canberra','Sídney','Melbourne'],
 [2,'¿Río más caudaloso del mundo?','Amazonas','Nilo','Misisipi'],
 [2,'¿Quién pintó la Mona Lisa?','Da Vinci','Picasso','Van Gogh'],
 [2,'¿Fórmula química del agua?','H2O','CO2','O2'],
 [2,'¿Año en que Colón llegó a América?','1492','1500','1453'],
 [2,'¿Cuál es el planeta rojo?','Marte','Júpiter','Venus'],
 [2,'¿Huesos de un adulto?','206','150','300'],
 [2,'¿País con forma de bota?','Italia','Grecia','Chile'],
 [2,'¿Idioma oficial de Brasil?','Portugués','Español','Inglés'],
 [2,'¿Metal líquido a temperatura ambiente?','Mercurio','Plomo','Hierro'],
 [2,'¿Quién escribió Don Quijote?','Cervantes','Lope de Vega','Quevedo'],
 [2,'¿Quién ganó el Mundial 2010?','España','Holanda','Alemania'],
 [2,'¿Primer hombre en pisar la Luna?','Armstrong','Gagarin','Aldrin'],
 [2,'¿Ciudad junto a la Mitad del Mundo?','Quito','Lima','Bogotá'],
 [2,'¿Instrumento de 88 teclas?','Piano','Órgano','Acordeón'],
 [2,'¿Gas que absorben las plantas?','CO2','Oxígeno','Helio'],
 [2,'¿Hueso más largo del cuerpo?','Fémur','Húmero','Tibia'],
 [2,'¿Capital de Perú?','Lima','Cusco','Arequipa'],
 [2,'¿Capital de Colombia?','Bogotá','Medellín','Cali'],
 [2,'¿Ciudad llamada Perla del Pacífico?','Guayaquil','Manta','Esmeraldas'],
 [2,'¿Desierto cálido más grande?','Sahara','Atacama','Gobi'],
 [2,'¿Cavidades del corazón humano?','4','2','3'],
 [2,'¿Quién creó la teoría de la relatividad?','Einstein','Newton','Galileo'],
 [2,'¿País de las pirámides de Guiza?','Egipto','México','Perú'],
 [2,'¿Minutos de un partido de fútbol?','90','80','100'],
 [2,'¿Planeta con los anillos más vistosos?','Saturno','Urano','Neptuno'],
 [2,'¿Planeta más grande del sistema solar?','Júpiter','Saturno','Tierra'],
 [2,'¿Montaña más alta del mundo?','Everest','K2','Aconcagua'],
 [2,'¿País más grande del mundo?','Rusia','Canadá','China'],
 [2,'¿Moneda de Japón?','Yen','Won','Yuan'],
 [2,'¿Jugadores por equipo en vóley?','6','5','7'],
 [2,'¿Gas más abundante en el aire?','Nitrógeno','Oxígeno','CO2'],
 [2,'¿Lados de un hexágono?','6','5','8'],
 [3,'¿Año de la independencia de Guayaquil?','1820','1822','1809'],
 [3,'¿Batalla de 1822 que liberó Quito?','Pichincha','Tarqui','Ayacucho'],
 [3,'¿Qué elemento es Au?','Oro','Plata','Aluminio'],
 [3,'¿Símbolo químico del sodio?','Na','So','S'],
 [3,'¿Cumbre más lejana del centro de la Tierra?','Chimborazo','Everest','Kilimanjaro'],
 [3,'¿Autor de Cien años de soledad?','García Márquez','Vargas Llosa','Cortázar'],
 [3,'¿Cuál es número primo?','17','21','27'],
 [3,'¿Raíz cuadrada de 144?','12','14','16'],
 [3,'¿Velocidad del sonido en el aire?','343 m/s','1000 m/s','150 m/s'],
 [3,'¿Capital de Canadá?','Ottawa','Toronto','Montreal'],
 [3,'¿Año de la caída del Muro de Berlín?','1989','1991','1985'],
 [3,'¿Partícula con carga negativa?','Electrón','Protón','Neutrón'],
 [3,'¿Quién pintó La noche estrellada?','Van Gogh','Monet','Dalí'],
 [3,'¿Primer presidente de Ecuador?','J. J. Flores','Eloy Alfaro','García Moreno'],
 [3,'¿Ave nacional de Ecuador?','Cóndor','Colibrí','Águila'],
 [3,'¿Planeta más caliente?','Venus','Mercurio','Marte'],
 [3,'¿Órgano que produce la insulina?','Páncreas','Hígado','Riñón'],
 [3,'¿Año en que el hombre llegó a la Luna?','1969','1965','1972'],
 [3,'¿Cromosomas de una célula humana?','46','23','48'],
 [3,'¿Año en que Ecuador adoptó el dólar?','2000','1998','2003'],
 [3,'¿Valor aproximado de pi?','3,1416','2,7182','1,6180'],
 [3,'¿Unidad de medida de la fuerza?','Newton','Joule','Watt'],
 [3,'¿Quién compuso la Novena Sinfonía?','Beethoven','Mozart','Bach'],
 [3,'¿Ciudad llamada Atenas del Ecuador?','Cuenca','Loja','Ambato'],
 [3,'¿Lago navegable más alto del mundo?','Titicaca','Victoria','Baikal'],
 [3,'¿Velocidad de la luz aproximada?','300 000 km/s','30 000 km/s','3000 km/s'],
 [3,'¿Cuánto es 15 × 15?','225','215','250'],
 [3,'¿Elemento más abundante del universo?','Hidrógeno','Helio','Carbono'],
 [3,'¿Continente con más países?','África','Asia','Europa']]
const tvSnd={bien:PIT.bien,mal:PIT.mal,tic:()=>beep(1400,.01),comodin:PIT.toque,vida:PIT.bien,nivel:PIT.gran} // pocos pitidos secos
const tvMezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
let triv=null
function trivNew(){triv={pool:[1,2,3].map(n=>tvMezcla(TRIVIA.filter(q=>q[0]===n))),bien:0,seguidas:0,vidas:3,pts:0,comodin:true,q:null,fase:'pregunta',t:15,sel:0,quita:-1,elegida:-1,msg:'',mt:0,tt:0};tvSig(triv);trivPlay()}
const tvNivel=g=>g.bien<5?1:g.bien<12?2:3
function tvSig(g){
 const n=tvNivel(g),p=g.pool[n-1].length?g.pool[n-1]:g.pool.find(a=>a.length)
 if(!p){g.fase='fin';g.t=2.4;g.msg='¡Respondiste todo!';g.mt=2.4;g.pts+=500;tvSnd.nivel();return}
 const [nv,pr,...ops]=p.pop(),orden=tvMezcla([0,1,2])
 g.q={nv,pr,ops:orden.map(i=>ops[i]),ok:orden.indexOf(0)};g.fase='pregunta';g.t=15;g.sel=0;g.quita=-1;g.elegida=-1;g.tt=0
}
function tvResponde(g,i){
 if(g.fase!=='pregunta'||i>=0&&i===g.quita)return
 const resto=Math.ceil(g.t);g.elegida=i;g.fase='res';g.t=1.4
 if(i===g.q.ok){
  const v=100*g.q.nv+resto*5;g.pts+=v;g.bien++;g.seguidas++;tvSnd.bien();g.msg='¡Correcto! +'+v;g.mt=1.4
  if(g.bien===5||g.bien===12){g.msg='¡Sube el nivel!';tvSnd.nivel()}
  if(g.seguidas%5===0&&g.vidas<3){g.vidas++;g.msg='¡Vida extra!';tvSnd.vida()}
 }else{g.vidas--;g.seguidas=0;tvSnd.mal();const e='Era: '+g.q.ops[g.q.ok];g.msg=i<0?'Se acabó el tiempo':width(e)>94?g.q.ops[g.q.ok]:e;g.mt=1.4}
}
function trivPlay(){
 const s={raw:true,game:true,mute:true,hint:'trivia',blur(){pop()},
  key(k){
   const g=triv;if(!g)return
   if(['rs','*','end'].includes(k))return pop()
   if(g.fase!=='pregunta')return
   const i='123'.indexOf(k);if(i>=0)return tvResponde(g,i)
   if(k==='up'||k==='down'){const m=k==='up'?2:1;do g.sel=(g.sel+m)%3;while(g.sel===g.quita)}
   else if(k==='ok'||k==='ls'||k==='5')tvResponde(g,g.sel)
   else if(k==='0'&&g.comodin){g.comodin=false;g.quita=[0,1,2].filter(j=>j!==g.q.ok)[rnd()*2|0];if(g.sel===g.quita)g.sel=g.q.ok;tvSnd.comodin()}
  },
  tick(d){
   const g=triv;if(!g)return
   if(g.mt>0)g.mt-=d
   if(g.fase==='pregunta'){const a=Math.ceil(g.t);g.t-=d;if(g.t<=5&&Math.ceil(g.t)<a&&g.t>0)tvSnd.tic();if(g.t<=0){g.t=0;tvResponde(g,-1)}}
   else if(g.fase==='res'&&(g.t-=d)<=0){if(g.vidas<=0){g.fase='fin';g.t=.01}else tvSig(g)}
   else if(g.fase==='fin'&&(g.t-=d)<=0){const p=g.pts;triv=null;pop();gameOver(p,'trivia',trivNew)}
  },
  draw(){
   const g=triv;if(!g)return
   paper()
   for(let i=0;i<3;i++)c.drawImage(heart,2+i*9,0),i>=g.vidas&&rect(2+i*9,0,7,7,'#fffdf9cc')
   txts(g.pts,94-String(g.pts).length*4,1,ink)
   if(g.comodin){rect(32,0,7,7,'#2f8fe0');txts('0',34,1,white)}
   if(!g.q)return
   if(g.fase==='pregunta'){const w=Math.round(40*g.t/15);rect(43,2,40,3,'#dcd8e8');rect(43,2,w,3,g.t>5?'#4fb54a':T*6%2<1?'#e0485c':'#f2a03a')}
   // opciones: primero los fondos, después los textos (así no se cortan las letras con cola)
   const res=g.fase!=='pregunta',fondo=i=>res&&i===g.q.ok?'#3aa55a':res&&i===g.elegida?'#d23a3a':!res&&i===g.sel&&i!==g.quita?'#2f5fae':null
   g.q.ops.forEach((o,i)=>{const bg=fondo(i);if(bg)rect(0,37+i*10,96,10,bg)})
   if(res&&g.mt>0){const m=g.msg,b=width(m,1)<94?1:0;txt(m,Math.round((96-width(m,b))/2),14,g.elegida===g.q.ok?'#1f7a3a':'#b3261e',b)}
   else wrap(g.q.pr,92,0).slice(0,3).forEach((l,j)=>txt(l,2,6+j*10,ink))
   g.q.ops.forEach((o,i)=>{
    const y=37+i*10,quitada=i===g.quita,bg=fondo(i)
    rect(2,y+2,6,7,quitada?'#c8c4d4':bg?white:'#4a4668');txts(i+1,3,y+3,bg?bg:white)
    if(!quitada)txt(o,11,y,bg?white:ink)
   })
  }}
 push(s)
}
function trivMenu(){
 S.best.trivia??=0
 open('Trivia',()=>entries([...triv?[['Continuar',trivPlay]]:[],['Juego nuevo',trivNew],['Récord',()=>toast('Récord: '+S.best.trivia,'trivia',2)],
  ['Ayuda',()=>reader('Ayuda','Responde con 1, 2 o 3, o elige con las flechas y pulsa 5. Tienes 15 segundos por pregunta: si respondes rápido ganas más puntos.\nCada error o tiempo agotado cuesta una vida. Con 5 aciertos seguidos recuperas una.\nEl comodín (tecla 0) quita una opción equivocada, una vez por juego.\nLas preguntas se ponen más difíciles al avanzar.')]]))
}
