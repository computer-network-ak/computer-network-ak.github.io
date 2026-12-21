// Run with node scripts/check_labs.mjs from the authoring tree or the Pages tree.
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const site=new URL(existsSync(new URL('../dist/index.html',import.meta.url))?'../dist/':'../',import.meta.url);
const read=name=>readFileSync(new URL(name,site),'utf8');
const {labs,change,lessons}=runInNewContext(read('lessons.js')+'\n'+read('network-labs.js')+'\n({...networkLabs,lessons:courseLessons})');
assert.deepEqual(Array.from(labs,s=>lessons[s.lesson-1].chapter),[1,2,3,4,5,6,7,8]);
const [flight,stream,windowLab,mask,paths,learn,wifi,trust]=labs;
let count=0;
function evaluate(lab,state,render=false){
  const m=lab.compute(state);
  if(render){
    const view=lab.scene(state,m);
    assert(view.headline&&view.explanation&&view.math&&view.art.length>200);
    assert(!/NaN|Infinity|undefined/.test(JSON.stringify(view)),lab.id);
    for(const m of view.art.matchAll(/href="([^"]+)"/g))assert(existsSync(new URL(m[1],site)),m[1]);
  }
  count++;
  return m;
}
for(const spec of labs){
  evaluate(spec,spec.initial,true);
  for(const {key,min,max} of spec.controls)if(min!==undefined){
    for(const value of [min,max])evaluate(spec,change(spec,spec.initial,key,value),true);
  }
}
for(const distance of [50,300,2000])for(const bytes of [250,1500,3000])for(const rate of [1,10,100]){
  const s={distance,bytes,rate,percent:0};
  const result=evaluate(flight,s);
  assert.equal(result.prop,distance/200);
  assert.equal(result.tx,bytes*8/1000/rate);
  for(let percent=0;percent<=100;percent++){
    const {sent,received,first,last}=evaluate(flight,{...s,percent});
    assert(received<=sent&&last<=first);
    assert(Math.abs((sent-received)*result.tx-(first-last)*result.prop)<1e-9);
  }
  const at=evaluate(flight,change(flight,s,'arrival'));
  assert(Math.abs(at.first-1)<1e-9&&at.received<1e-9);
}
for(let quality=1;quality<=9;quality++)for(let rate=1;rate<=12;rate++)for(let reserve=1;reserve<=6;reserve++){
  const m=evaluate(stream,{quality,rate,reserve},true);
  assert.equal(m.stall>0,quality*2>reserve*rate);
  assert(Math.abs(m.after-(reserve+2-m.arrival+m.stall))<1e-9);
}
for(let window=1;window<=8;window++)for(let stored=0;stored<=8;stored++)for(let flight=0;flight<=8-stored;flight++){
  const s={window,stored,flight},m=evaluate(windowLab,s,true);
  const sent=change(windowLab,s,'send'),delivered=change(windowLab,s,'ack'),read=change(windowLab,s,'read');
  assert.equal(sent.flight>flight,flight<window&&flight+stored<8);
  assert.equal(delivered.stored+delivered.flight,stored+flight);
  assert.equal(read.stored,Math.max(0,stored-1));
  assert.equal(m.space,Math.max(0,Math.min(window-flight,8-flight-stored)));
}
for(let prefix=24;prefix<=30;prefix++)for(let host=1;host<255;host++)for(let peer=1;peer<255;peer++){
  const m=evaluate(mask,{prefix,host,peer});
  const shift=32-prefix;
  assert.equal(m.local,(host>>shift)===(peer>>shift));
  assert.equal(m.net,host&m.mask);
  assert.equal(m.last,host|(~m.mask&255));
  assert.equal(m.hostValid,host>m.net&&host<m.last);
}
// Find the reference cost independently by enumerating every simple path in the five-node graph.
function cheapest(edges,u=0,visited=[]){
  if(u===4)return 0;
  const next=[...visited,u];
  return Math.min(...edges.flatMap(([i,j,cost])=>{
    if(i!==u&&j!==u)return [];
    const v=i===u?j:i;
    return next.includes(v)?[]:[cost+cheapest(edges,v,next)];
  }));
}
for(let ab=1;ab<=10;ab++)for(let bd=1;bd<=10;bd++)for(let ce=1;ce<=10;ce++)for(const online of [0,1]){
  const m=evaluate(paths,{ab,bd,ce,online,round:5},true);
  assert.equal(m.costs[4],cheapest(m.edges));
  let cost=0;
  for(const [i,v] of m.route.entries())if(i)cost+=m.edges.find(([x,y])=>[x,y].includes(v)&&[x,y].includes(m.route[i-1]))[2];
  assert.equal(cost,m.final);
  m.history.forEach(({order,costs},i)=>{
    assert.equal(order.length,i);
    for(const node of order)assert.equal(costs[node],m.costs[node]);
  });
}
for(const pair of ['AB','AC','BA','BC','CA','CB']){
  const first=change(learn,{...learn.initial,pair},'frame');
  const second=change(learn,first,'frame');
  assert.equal(second.last.outputs.length,2);
  assert.equal(second.last.known,false);
  const reply=change(learn,second,'reply');
  assert.equal(reply.last.known,true);
  assert.equal(reply.last.outputs.join(''),pair[0]);
  assert.equal(Object.keys(reply.table).length,2);
  evaluate(learn,reply,true);
}
for(let a=0;a<=5;a++)for(let b=0;b<=5;b++){
  const m=evaluate(wifi,{a,b,slot:0});
  assert.equal(m.tie,a===b);
  assert.equal(m.events.filter(e=>e[0]==='Idle').length,Math.max(a,b));
  for(let slot=0;slot<m.events.length;slot++){
    const {now}=evaluate(wifi,{a,b,slot},true);
    if(now[0]==='Idle')for(const n of now.slice(1))assert(n===null||n>0);
    if(now[0]==='Both')assert(now[1]===0&&now[2]===0);
  }
}
for(let day=1;day<=30;day++)for(const host of [0,1])for(const root of [0,1]){
  assert.equal(evaluate(trust,{day,host,root},true).ok,host===0&&root===1&&day>=5&&day<=25);
}
console.log('PASS: 8 experiments, '+count.toLocaleString('en-US')+' model evaluations.');
