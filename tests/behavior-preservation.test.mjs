import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {characterize} from './render-audio-harness.mjs';
import {restoreReferenceHeads} from './head-baseline.mjs';
import {restoreReferenceActionPoints} from './hud-baseline.mjs';

test('sword animation and synthesized sound preserve the original full baseline',()=>{
 const expected=JSON.parse(readFileSync(new URL('./fixtures/render-audio-baseline.json',import.meta.url),'utf8'));
 const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 const actual=characterize(restoreReferenceActionPoints(restoreReferenceHeads(source)));
 for(const name of ['maelleStrike','versoStrike','music'])assert.deepEqual(actual[name],expected.traces[name],name);
});

test('world and HUD preserve the pre-consolidation baseline with only the replaced command menu excluded',()=>{
 const expected=JSON.parse(readFileSync(new URL('./fixtures/world-audio-baseline.json',import.meta.url),'utf8'));
 const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 // Restore only the explicitly requested neck/head changes before comparing
 // the rest of the world; head layering has its own regression checks.
 assert.deepEqual(characterize(restoreReferenceActionPoints(restoreReferenceHeads(source)),{includeCommandMenu:false}),expected.traces);
});

test('filled scenes, QTE, notices, endings, particles and frame flashes preserve their baseline',()=>{
 const expected=JSON.parse(readFileSync(new URL('./fixtures/filled-scenes-baseline.json',import.meta.url),'utf8'));
 const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 assert.deepEqual(characterize(restoreReferenceActionPoints(restoreReferenceHeads(source)),{includeUnusedInstrument:false,includeFills:true}),expected.traces);
});
