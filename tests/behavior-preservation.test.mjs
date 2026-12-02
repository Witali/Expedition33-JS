import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {characterize} from './render-audio-harness.mjs';

test('scene, sword animation and synthesized sound preserve baseline operations',()=>{
 const expected=JSON.parse(readFileSync(new URL('./fixtures/render-audio-baseline.json',import.meta.url),'utf8'));
 const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8');
 assert.deepEqual(characterize(source),expected.traces);
});
