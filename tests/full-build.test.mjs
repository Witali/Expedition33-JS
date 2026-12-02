import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {characterize,instrumentGame,captureProgram} from './render-audio-harness.mjs';
import {optimizeGame} from '../scripts/optimize-game.mjs';
import {compileFull} from '../scripts/full-compile.mjs';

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
 const code=await compileFull(instrumentGame(optimized,{includeUnusedInstrument:false}));
 assert.deepEqual(captureProgram(code),characterize(html,{includeUnusedInstrument:false}));
});

test('instrument pruning stops when a call uses the bowed branch or a dynamic timbre',()=>{
 for(const call of ['instrument(440,0,1,2,.1);','instrument(440,0,1,actor,.1);']){
  const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace('function stopTrack()',call+'function stopTrack()');
  assert.equal(optimizeGame(script),script);
 }
});
