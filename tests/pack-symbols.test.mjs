import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import {compactGameSymbols,gameSymbols,gameIds} from '../scripts/pack-symbols.mjs';

test('private symbol packing preserves platform selectors and public property names',()=>{
 const calls=[],runtime={document:{querySelector:s=>{calls.push(['selector',s]);return s;},getElementById:s=>{calls.push(['id',s]);return s;}}};
 const program="const publicRecord={'select':'select',constructor:'constructor'};globalThis['result']=[publicRecord['select'],publicRecord.constructor,document.querySelector('main'),document.querySelector('.controls'),document.getElementById('screen'),'ATTACK'];";
 new Script(compactGameSymbols(program)).runInNewContext(runtime);
 assert.deepEqual(Array.from(runtime.result),[gameSymbols.select,'constructor','main','.'+gameSymbols.controls,gameIds.screen,'ATTACK']);
 assert.deepEqual(calls,[['selector','main'],['selector','.'+gameSymbols.controls],['id',gameIds.screen]]);
});
