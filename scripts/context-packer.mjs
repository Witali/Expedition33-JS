import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

// Adapt only the pinned build-time encoder and its generated standalone decoder.
// Bit 16 tags a sparse selector whose history uses ASCII character classes;
// original bytes still enter the entropy coder and are restored unchanged.
const sourceHash='3b5ed37b33b26a5f16391383d426bac0626ccaf78e45118fe456a7c85b3e1548';
let modulePromise;
async function loadPacker(){
 const location=new URL(import.meta.resolve('roadroller-bc'));
 let source=await readFile(location,'utf8');
 if(createHash('sha256').update(source).digest('hex')!==sourceHash)throw Error('Pinned Roadroller source changed; review the structural-context adapter.');
 function replace(before,after){
  if(source.split(before).length!==2)throw Error('Structural-context patch marker changed.');
  source=source.replace(before,()=>after);
 }
 replace('this.selector = options.sparseSelector;','this.normalized = !!(options.sparseSelector & 65536);\n        this.selector = options.sparseSelector & 65535;');
 const classify=byte=>`${byte}>47&&${byte}<58?48:${byte}>64&&${byte}<91?65:${byte}>96&&${byte}<123?97:${byte}`;
 replace('this.recentBytes.unshift(currentByte);','this.recentBytes.unshift(this.normalized?('+classify('currentByte')+'):currentByte);');
 replace('const selectors = [];',`const normalizedMask = sparseSelectors.reduce((mask, selector, index) => mask | (selector & 65536 ? 1 << index : 0), 0);
        if (sparseSelectors.some(sel => !Number.isInteger(sel) || sel < 0 || sel > 131071) || normalizedMask && sparseSelectors.length > 30) throw Error('Unsupported structural-context selector.');
        const selectors = [];`);
 replace('for (const selector of sparseSelectors) {','for (const fullSelector of sparseSelectors) {\n            const selector = fullSelector & 65535;');
 replace('sparseSelectors.every(sel => sel < 512)','sparseSelectors.every(sel => (sel & 65535) < 512)');
 // Retain the outer model index inside the history loop. The bit scratch value
 // is free here: the next bit is decoded only after all context hashes exist.
 replace('${singleDigitSelectors ? `[...δ]` : `δ`}.map((δ,τ)=>','${singleDigitSelectors ? `[...δ]` : `δ`}.map((δ)=>');
 replace('`(α=α*997+ο[λ-δ]|0)`','(normalizedMask ? `(β=ο[λ-δ],α=α*997+(${normalizedMask}>>τ&1?('+classify('β')+'):β)|0)` : `(α=α*997+ο[λ-δ]|0)`)');
 // Resolve the package's three support imports without creating or changing
 // files in node_modules. Keep the upstream source/license in the dependency.
 source=source.replace(/from '(\.\/[^']+)'/g,(_,specifier)=>'from '+JSON.stringify(new URL(specifier,location).href));
 return import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
}

export async function createFullPacker(inputs,options){
 const selectors=options?.sparseSelectors;
 if(selectors&&(!Array.isArray(selectors)||selectors.some(sel=>!Number.isInteger(sel)||sel<0||sel>131071)||selectors.some(sel=>sel&65536)&&selectors.length>30))throw Error('Unsupported structural-context selector.');
 const {Packer}=await(modulePromise??=loadPacker());
 return new Packer(inputs,options);
}
