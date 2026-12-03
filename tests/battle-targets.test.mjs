import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
import test from 'node:test';

const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
const script=source.match(/<script>([\s\S]*?)<\/script>/)[1];
function game(hp,previousEnemyCount){
  const element=()=>({getContext:()=>({}),addEventListener(){},classList:{toggle(){}},style:{},dataset:{slot:'0'}});
  const controls=Array.from({length:4},element);
  const elements=new Map();
  const document={
    getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);},
    querySelector:element,querySelectorAll:()=>controls,addEventListener(){}
  };
  const expose=`soundOn=false;return {
    setup(hp,count){restart();party.forEach((p,i)=>p.hp=hp[i]);enemyCount=count;startEnemy()},
    advance(time){T=time;updateBattle()},defend,
    snapshot(){return JSON.stringify({phase,over,party,enemySeq})}
  };`;
  const startup='updateControls();requestAnimationFrame(frame);';
  assert.equal(script.split(startup).length,2,'expected one game startup');
  const api=new Script(script.replace(startup,expose)).runInNewContext({document,window:{addEventListener(){}},atob:s=>Buffer.from(s,'base64').toString('binary')});
  api.setup(hp,previousEnemyCount);
  return {...api,state:()=>JSON.parse(api.snapshot())};
}

test('area combo drops a hero killed by its first strike',()=>{
  const g=game([21,70,70],1);
  g.advance(1.63);
  assert.equal(g.state().party[0].hp,0);
  g.advance(2.01);
  assert.deepEqual(g.state().enemySeq.hits[1].targets,[1,2]);
});

test('a later single-target strike redirects from a defeated hero',()=>{
  const g=game([0,100,1],2);
  assert.deepEqual(g.state().enemySeq.hits[2].targets,[2]);
  g.advance(1.63);
  g.advance(2.01);
  g.advance(2.4);
  g.advance(2.76);
  assert.deepEqual(g.state().enemySeq.hits[2].targets,[1]);
  g.advance(2.97);
  assert.equal(g.state().party[1].hp,64);
  assert.equal(g.state().party[2].hp,0);
});

test('a subsequent area parry rewards only surviving targets',()=>{
  const g=game([21,70,70],1);
  g.advance(1.63);
  g.advance(2.01);
  g.advance(2.2);
  g.defend('parry');
  assert.deepEqual(g.state().party.map(p=>p.ap),[3,3,5]);
  g.advance(2.4);
  assert.deepEqual(g.state().party.map(p=>p.hp),[0,46,46]);
});

test('the last survivor falling ends the combo immediately',()=>{
  const g=game([1,1,1],1);
  g.advance(1.63);
  assert.equal(g.state().over,'defeat');
  assert.equal(g.state().phase,'done');
  g.advance(100);
  assert.equal(g.state().enemySeq.index,0);
});
