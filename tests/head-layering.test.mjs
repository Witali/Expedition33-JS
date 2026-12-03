import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {parse} from 'acorn';
import {referenceHead,referenceBodies} from './head-baseline.mjs';

const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const nodes=parse(source,{ecmaVersion:'latest'}).body[0].expression.callee.body.body;
const fn=name=>{const n=nodes.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name);return source.slice(n.start,n.end);};
function trace(head,id,name='drawCharacterHead',args=[id,0,0]){
 const events=[],state={};let contour=[];
 const g=new Proxy(state,{set(o,k,v){events.push(['set',k,v]);o[k]=v;return true;},get(o,k){
  if(k in o)return o[k];
  if(k==='createLinearGradient')return(...args)=>({gradient:args,addColorStop(...stop){events.push(['gradientStop',...stop]);}});
  return(...args)=>{events.push([k,...args]);if(k==='beginPath')contour=[];else if(['moveTo','lineTo'].includes(k))contour.push(...args);else if(k==='fill')events.push(['paint',o.fillStyle,[...contour]]);};
 }});
 new Script(fn('poly')+fn('path')+fn('ell')+head+';'+name+'(...input);').runInNewContext({g,TAU:Math.PI*2,T:1.25,input:args,glow(){},drawCharacterHead(...headArgs){events.push(['head',...headArgs]);}});
 return JSON.parse(JSON.stringify(events));
}

test('Lune and Verso paint back hair, overlapping neck, then face in that order',()=>{
 for(const [id,hair,neck]of [[1,'#252a2d','#95775f'],[2,'#17202a','#987863']]){
  const events=trace(fn('drawCharacterHead'),id),back=events.findIndex(e=>e[0]==='paint'&&e[1]===hair),neckAt=events.findIndex(e=>e[0]==='paint'&&e[1]===neck),face=events.findIndex(e=>e[0]==='paint'&&e[1]?.gradient);
  assert.ok(back>=0&&neckAt>back&&face>neckAt,'hair must remain behind the neck and face');
  const ys=events[neckAt][2].filter((v,i)=>i%2);
  assert.ok(Math.min(...ys)<12,'neck must extend behind the jaw');
  assert.ok(Math.max(...ys)>=17,'neck must reach the jaw connection');
 }
});

test('Verso beard is painted in front of every hair fill',()=>{
 const events=trace(fn('drawCharacterHead'),1),lastHair=events.findLastIndex(e=>e[0]==='paint'&&e[1]==='#252a2d'),beard=events.findIndex(e=>e[0]==='paint'&&e[1]==='#353839');
 assert.ok(beard>lastHair);
});

test('Maelle and Renoir keep exactly their previous head rendering operations',()=>{
 for(const id of [0,3])assert.deepEqual(trace(fn('drawCharacterHead'),id),trace(referenceHead,id));
});

test('Lune and Verso keep their original head positions while sleeves tuck behind the torso',()=>{
 for(const [name,id,sleeve]of [['drawLuneBody',2,'#1b242c'],['drawVersoBody',1,'#202832']]){
  const events=trace(fn(name),id,name,[0,0]),previous=trace(referenceBodies[name],id,name,[0,0]);
  assert.deepEqual(events.filter(e=>e[0]==='head'),previous.filter(e=>e[0]==='head'));
  const sleeveAt=events.findIndex(e=>e[0]==='paint'&&e[1]===sleeve),torso=events.findIndex(e=>e[0]==='paint'&&e[1]?.gradient);
  assert.ok(sleeveAt>=0&&torso>sleeveAt,'jacket must cover the sleeve root');
 }
});

test('Maelle neck overlaps the jaw throughout the breathing range',()=>{
 for(const breath of [-2,0,2]){
  const events=trace(fn('drawBackHeroBody'),0,'drawBackHeroBody',[0,breath,false]),neck=events.find(e=>e[0]==='paint'&&e[1]==='#c6a18a'),head=events.find(e=>e[0]==='head');
  const ys=neck[2].filter((v,i)=>i%2),jaw=head[3]+17;
  assert.ok(Math.min(...ys)<jaw&&Math.max(...ys)>jaw);
 }
});
