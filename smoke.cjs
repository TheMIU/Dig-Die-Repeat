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
 boost();let rock={x,y:y+15,k:8},other={x:x+130,y:y+15,k:8};items=[rock,other];render()
 assert(!rock.cracked);update(.01);assert(rock.cracked&&!other.cracked);assert(rockDeath&&mode==='dying'&&oxygen>.9);render()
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
// Side travel must work for keys and pointer targets and stop at both walls.
for(let dir of [-1,1]){
 data.lv=[0,0,0];start();next=1e6;items=[];caves=[];key=dir;oxygen=2
 for(let j=0;j<950;j++){update(1/60);if(j%120===0)render()}
 assert.equal(pan,W*dir);assert.equal(x,dir<0?leftWall+19:rightWall-19)
 home();assert.equal(pan,0)
}
let gemCount=0,rows=0
for(let layout=0;layout<10;layout++){
 start();seed=layout;makeCaves()
 for(let v of caves){
  for(let j=1;j<24;j++){
   let px=v.mid+(j/12-1)*v.half
   assert(v.floorLine[j]*2>=v.floorLine[j-1]+v.floorLine[j+1]-1e-6,"smooth cave floor")
   assert.equal(caveAt(px,v.top+(v.roof[j]+v.floorLine[j])/2),v)
   assert(!caveAt(px,v.top+v.floorLine[j]+1))
  }
 }
 y=16600;spawn()
 assert.equal(items.filter(p=>p.k===5).length,1)
 for(let lane of [-1,0,1]){
  let gems=items.filter(p=>(p.k<4||p.k===7)&&Math.floor(p.x/W)===lane)
  assert(gems.length>0&&gems.every(p=>!caveAt(p.x,p.y)))
  gemCount+=gems.length;rows+=174
 }
}
console.log('Gems per row per screen',gemCount/rows)
assert(gemCount/rows<.4)
// Verify the five-diamond case, chest separation, and one-time settlement.
data.lv=[0,0,0];start();let wallet=data.money
for(let k of [0,1,2,3,7]){items=[{x,y,k}];update(.01)}
assert.equal(diamonds,5);assert.equal(diamondCash,24);assert.equal(burst,0)
assert.equal(cashSoFar(),0);assert.equal(data.money,wallet)
items=[{x,y,k:6}];update(.01);assert.equal(loot,24);assert.equal(diamonds,5)
finish();finish();assert.equal(data.money,wallet+48);assert.equal(JSON.parse(localStorage.ddr1).money,wallet+48)
for(let i=0;i<150;i++)update(1/60)
render();assert.equal(data.money,wallet+48)
start();assert.equal(diamonds+diamondCash+loot,0)
data.lv[2]=2;stage=2;items=[{x,y,k:1}];update(.01);assert.equal(diamondCash,28)
finish(true);assert.equal(data.money,wallet+76)
mode='settings';render();mode='reset';render();let cash=data.money;back();assert.equal(data.money,cash);assert.equal(mode,'settings')
resetProgress();assert.deepEqual(data.lv,[0,0,0]);assert.equal(data.best+data.money,0);assert.equal(JSON.parse(localStorage.ddr1).money,0)
`)


