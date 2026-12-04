import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
import {parse} from 'acorn';
import {createFullPacker} from '../scripts/context-packer.mjs';

const options={maxMemoryMB:2,precision:14,sse:true,sparseSelectors:[65539,0,1,65543,13],numAbbreviations:0,dynamicModels:1};
const syntax=s=>JSON.stringify(parse(s,{ecmaVersion:'latest'}),(k,v)=>['start','end','raw'].includes(k)?undefined:v);

test('structural contexts restore the complete byte alphabet and UTF-8 text without leaking decoder globals',async()=>{
 for(const text of [String.fromCharCode(...Array.from({length:256},(_,i)=>i)).repeat(3),'0,12,-1.25; abc DEF; «Люнэ» ♫ 🌙'.repeat(40)]){
  const packer=await createFullPacker([{data:text,type:'text',action:'return'}],options),{firstLine,secondLine}=packer.makeDecoder(),context={TextDecoder};
  assert.equal(new Script(firstLine+secondLine).runInNewContext(context,{timeout:10000}),text);
  assert.deepEqual(Object.keys(context),['TextDecoder']);
 }
});

test('tagged and ordinary histories preserve JavaScript syntax, numbers and observable execution',async()=>{
 const code='(()=>{const n=[.145,.34,43758.5453,1e-4,-0,960];const keys={"x":3};globalThis["result"]=JSON.stringify([n,n.map(x=>Math.sin(x)),/a[0-9]/gi.source,`QWE ${keys.x}`,"\\u266b\\0"]);})()';
 const expected={};new Script(code).runInNewContext(expected);
 for(const sparseSelectors of [options.sparseSelectors,[0,1,3,7],[66559,65536,7]]){
  const packer=await createFullPacker([{data:code,type:'js',action:'eval'}],{...options,sparseSelectors}),{firstLine,secondLine}=packer.makeDecoder();
  let restored;const context={eval:s=>restored=s};new Script(firstLine+secondLine).runInNewContext(context,{timeout:10000});
  assert.equal(syntax(restored),syntax(code));assert.deepEqual(Object.keys(context),['eval']);
  const actual={};new Script(restored).runInNewContext(actual);assert.equal(actual.result,expected.result);
 }
});

test('the adapter retains the pinned dependency and rejects unsupported selector masks before packing',async()=>{
 const location=new URL(import.meta.resolve('roadroller-bc')),before=await readFile(location);
 for(const sparseSelectors of [[-1],[1.5],[131072],Array(31).fill(65539)])await assert.rejects(createFullPacker([{data:'x',type:'text',action:'return'}],{...options,sparseSelectors}),/Unsupported structural-context selector/);
 assert.deepEqual(await readFile(location),before);
});
