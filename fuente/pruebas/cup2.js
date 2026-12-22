const fs=require('fs'),vm=require('vm'),assert=require('assert');const s=fs.readFileSync(__dirname+'/sim.js','utf8');
const head=s.slice(s.indexOf('const any='),s.indexOf('const ctx='));eval(head.replace(/const (any|el)=/g,'var $1='));
const src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1],store={};
const boot=()=>{const c={matchMedia:()=>({matches:false}),Map,Date,document:{querySelector:el,createElement:el,body:el()},window:{},localStorage:store,requestAnimationFrame(){},devicePixelRatio:1,innerWidth:600,innerHeight:700,console,Math,JSON,Object,Set,String,Array};vm.createContext(c);vm.runInContext(src,c);c.$=x=>vm.runInContext(x,c);return c}
let g=boot();g.$("campaign('BRA')");assert.equal(g.$('scene+team+enemy'),'tableBRACHN')
const win=(a,b)=>{g.$(`for(let i=0;i<400&&scene==='table';i++){tick(1/60);if(scene==='table'&&!showGroup)choose()}`);assert.equal(g.$('scene'),'walk');g.$(`choose();active=false;score=[${a},${b}];go('result');choose()`)}
win(2,0);console.log('tras J1',g.$('JSON.stringify(points)'),g.$('enemy'));assert.equal(g.$('points.BRA'),3)
// cerrar y volver
g=boot();assert.ok(g.$('saved'));g.$("level=2;save();go('home')");assert.equal(g.$('menu()[0]'),'Continue');g.$("team='ESP';enemy='FRA';go('home');choose()")
console.log('continuar',g.$('scene+" "+team+"-"+enemy+" r"+round'));assert.equal(g.$('team+enemy+round'),'BRAUSA1')
win(1,0);win(3,1);assert.equal(g.$('scene'),'table');g.$('choose()');console.log('KO',g.$('scene+" "+showGroup+" "+team+"-"+enemy+" r"+round'));assert.equal(g.$('scene+showGroup+enemy'),'tablefalseGER')
win(1,0);win(1,0);console.log('final vs',g.$('enemy'));win(2,1);assert.equal(g.$('scene+ended+saved'),'finishfalsefalse')
// eliminado en grupo y en KO
g=boot();g.$("campaign('ECU')");console.log('grupo ECU',g.$('Object.keys(points)+" / "+foes'));win(0,9);win(0,9);win(0,9);g.$('choose()');assert.equal(g.$('scene+ended+saved'),'finishtruefalse')
g=boot();g.$("campaign('GER')");console.log('GER rivales',g.$('foes+""'));assert.ok(!g.$("foes.includes('GER')"))
// gol de oro: empate en KO no termina a los 90
g.$("round=3;enemy='ARG';cup=true;start();choose();pause=0;then=null;live=true;minute=89.99;update(1/10)");assert.equal(g.$('scene'),'play');g.$("score=[1,0];update(1/90)");assert.equal(g.$('scene'),'result')
// caminar con la pelota a la red = gol; por fuera = saque de meta
g.$("cup=false;team='BRA';enemy='CHN';start();choose();pause=0;then=null;live=true;minute=1;players[11].x=70;sel=players[9];ball.p=sel;sel.x=45;sel.y=6;sel.dy=-1;sel.dx=0;ball.lock=1;held.add('2');for(let i=0;i<30&&!note;i++)update(1/90)");console.log('caminar',g.$('note+" "+score'));assert.equal(g.$('note'),'Goal!')
g.$("held.clear();pause=0;note='';kickoff(0,0);sel=players[9];ball.p=sel;sel.x=90;sel.y=6;sel.dy=-1;sel.dx=0;ball.lock=1;held.add('2');for(let i=0;i<40&&!note;i++)update(1/90)");console.log('por fuera: sigue con el balón',g.$('ball.p===sel'));assert.equal(g.$('note'),'');assert.ok(g.$('ball.p===sel&&ball.y>=1'))
console.log('OK')
