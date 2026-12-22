const {boot}=require('./monkey.js'),assert=require('assert')
const g=boot({});let off=0;const RD=Date;g.Date=class extends RD{constructor(...a){a.length?super(...a):super(RD.now()+off)}static now(){return RD.now()+off}}
const k=s=>{for(const w of s.split(' '))if(w[0]==='~')for(let i=0;i<+w.slice(1)*20;i++)g.$('phone.tick(.05)');else{g.KK=w;g.$('phone.key(KK);phone.tick(.01)')}}
k('end ~6 rs');const d=new RD(RD.now()+3*6e4),hh=String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')
k('rs down down down down ls down ls '+hh.split('').join(' ')+' ls ~2 end rs ls ~3');g.$("go('team')");k('ok ~4');assert.equal(g.$('scene'),'play')
off=3*6e4;k('~2');assert.equal(g.$('scene'),'pause');assert.ok(g.$('phone.screen.live'));const m=g.$('minute');k('~3');assert.equal(g.$('minute'),m);k('ls');assert.equal(g.$('scene'),'pause');assert.ok(g.$('phone.screen.soccer'));k('ok');assert.equal(g.$('scene'),'play');console.log('ok  la alarma pausa el partido y luego se retoma')
// Snake con piloto automático
const h=boot({});h.KK='end';h.$("phone.key('end');for(let i=0;i<130;i++)phone.tick(.05);phone.key('rs')")
console.log('ok  arranque limpio')
