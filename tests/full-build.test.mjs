import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {characterize,instrumentGame,captureProgram} from './render-audio-harness.mjs';
import {optimizeGame} from '../scripts/optimize-game.mjs';
import {compileFull} from '../scripts/full-compile.mjs';
import {Script} from 'node:vm';
import {compactGameSymbols} from '../scripts/pack-symbols.mjs';

test('unreachable instrument pruning preserves reachable rendering and sound',()=>{
 const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const pruned=optimizeGame(script);
 assert.ok(pruned.length<script.length);
 assert.deepEqual(characterize(html.replace(script,()=>pruned),{includeUnusedInstrument:false}),characterize(html,{includeUnusedInstrument:false}));
});

test('Closure and Terser preserve reachable Canvas and audio operations',async()=>{
 const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const optimized=html.replace(script,()=>optimizeGame(script));
 const code=compactGameSymbols(await compileFull(instrumentGame(optimized,{includeUnusedInstrument:false,includeFills:true})));
 assert.deepEqual(captureProgram(code,{compactSymbols:true}),characterize(html,{includeUnusedInstrument:false,includeFills:true}));
});

test('instrument pruning stops when a call uses the bowed branch or a dynamic timbre',()=>{
 for(const call of ['instrument(440,0,1,2,.1);','instrument(440,0,1,actor,.1);']){
  const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace('requestAnimationFrame(frame);',call+'requestAnimationFrame(frame);');
  assert.equal(optimizeGame(script),script);
 }
});

test('advanced compilation preserves the dynamic Tab command lookup',async()=>{
 const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 const source=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace('requestAnimationFrame(frame);',"soundOn=false;globalThis['readAP']=()=>party[0].ap;updateControls();");
 const element=()=>({getContext:()=>({}),style:{},dataset:{slot:'0'},addEventListener(){},classList:{toggle(){}}});
 let keydown;
 const runtime={document:{getElementById:element,querySelector:element,querySelectorAll:()=>Array.from({length:4},element),addEventListener(){}},window:{addEventListener(name,fn){if(name==='keydown')keydown=fn;}},atob:s=>Buffer.from(s,'base64').toString('binary')};
 new Script(await compileFull(source)).runInNewContext(runtime);
 assert.equal(runtime.readAP(),3);
 keydown({key:'Tab',code:'Tab',repeat:false,preventDefault(){}});
 assert.equal(runtime.readAP(),4);
});
