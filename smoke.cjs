const fs=require('fs'),assert=require('node:assert/strict')
const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
const window={addEventListener:noop},document={createElement:()=>({style:{},setAttribute:noop}),querySelector:()=>({getContext:()=>ctx,append:noop})},localStorage={},requestAnimationFrame=noop
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
render()
for(let n=0;n<=5;n++){
data.lv[0]=n*5;home();render();start()
for(let i=0;i<4500&&mode==='play';i++){update(1/60);if(i%60===0)render()}
assert.equal(mode,"dying");if(!lavaDeath&&!rockDeath)assert.equal(oxygen,0);let paid=data.money;for(let i=0;i<130;i++){update(1/60);if(i%15===0)render()}assert.equal(data.money,paid);render();console.log(n,mode,depth(),earn());assert.equal(mode,'end')
if(!n){home();buy(0);assert.equal(JSON.parse(localStorage.ddr1).lv[0],1)}
}
for(let n=0;n<=5;n++){
 for(let steer of [false,true]){
 data.lv=[5*n,3*n,0];start()
 for(let i=0;i<4500&&mode==='play';i++){
 if(steer)goal=216+128*sin((y-120)*.0068)
 update(1/60)
 }
 console.log(n,steer,depth(),earn());if(n===5&&!steer)assert(depth()<400)
 }}
data.lv=[10,0,0];start();boost();update(.01);assert(oxygen<1)
items=[{x,y,k:5}];update(.01);assert(burst<1.15)
items=[{x,y,k:9,zone:0}];update(.01);assert.equal(burst,0);assert.equal(mode,"dying");assert(lavaDeath&&oxygen>.9);render();start();oxygen=.6
let after=oxygen;update(.01);assert(oxygen>after-.01)
items=[{x,y,k:4}];update(.01);assert(Math.abs(oxygen-after-1/11)<.003)
start();spawn();assert.equal(nextLava,11)
data.lv=[25,15,15];start();for(let i=0;i<4500&&mode==='play';i++){goal=216+128*sin((y-120)*.0068);update(1/60)}
console.log(depth(),mode);assert.equal(depth(),500)
for(let n=0;n<=5;n++){
 data.lv[0]=n*5;start();boost();items=[{x,y:65,k:9,zone:0}];update(.01);assert.equal(mode,'play')
 items[0].y=y+20;update(.01);assert(lavaDeath&&mode==='dying'&&oxygen>.99);render()
}
for(let n=0;n<=5;n++){
 data.lv=[n*5,0,0];start();key=1;let initial=x;update(.01);assert(Math.abs(x-initial-y)<.0001)
 key=0;goal=0;let sx=x,sy=y;update(.01);assert(Math.abs(sx-x-(y-sy))<.0001)
 boost();items=[{x,y:y+15,k:8}];update(.01);assert(rockDeath&&mode==='dying'&&oxygen>.9);render()
}
data.lv=[0,0,0];start();y=315;let before=oxygen
for(let i=0;i<20;i++)update(1/60)
assert(falling&&y>390&&oxygen<before);render()
for(let i=0;i<60;i++)update(1/60)
assert(!falling&&y>=caves[0].bottom)
for(let j=0;j<5;j++){items=[{x,y,k:1}];update(.01)}
assert.equal(burst,0)
for(let j=0;j<25;j++){
 data.lv=[25,15,15];start();seed=j;makeCaves()
 for(let i=0;i<4000&&mode==='play';i++){goal=216+128*sin((y-120)*.0068);update(1/60)}
 assert.equal(depth(),500,'blocked seed '+j)
}
mode='settings';render();mode='reset';render();let cash=data.money;back();assert.equal(data.money,cash);assert.equal(mode,'settings')
resetProgress();assert.deepEqual(data.lv,[0,0,0]);assert.equal(data.best+data.money,0);assert.equal(JSON.parse(localStorage.ddr1).money,0)
`)


