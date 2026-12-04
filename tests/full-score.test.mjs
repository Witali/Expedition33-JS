import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {characterize,instrumentGame,captureProgram} from './render-audio-harness.mjs';
import {compileFull} from '../scripts/full-compile.mjs';
import {compactGameSymbols} from '../scripts/pack-symbols.mjs';
import {optimizeGame} from '../scripts/optimize-game.mjs';

test('all verse/chorus chord events retain the pre-deduplication 60-second score',async()=>{
 const baseline=JSON.parse(readFileSync(new URL('./fixtures/full-score-baseline.json',import.meta.url),'utf8'));
 const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8'),options={includeUnusedInstrument:false,musicSeconds:60,onlyMusic:true};
 assert.deepEqual(characterize(html,options).music,baseline.music);
 const source=html.match(/<script>([\s\S]*?)<\/script>/)[1],optimized=html.replace(source,()=>optimizeGame(source));
 const code=compactGameSymbols(await compileFull(instrumentGame(optimized,options)));
 assert.deepEqual(captureProgram(code,{compactSymbols:true,onlyMusic:true}).music,baseline.music);
});
