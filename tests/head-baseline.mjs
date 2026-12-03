import {readFileSync} from 'node:fs';
import {parse} from 'acorn';

const reference=JSON.parse(readFileSync(new URL('./fixtures/heads-before-neck-fix.json',import.meta.url),'utf8'));
export function restoreReferenceHeads(html){
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const replacements={drawCharacterHead:reference.head,...reference.bodies};
 const edits=parse(script,{ecmaVersion:'latest'}).body[0].expression.callee.body.body.filter(n=>n.type==='FunctionDeclaration'&&replacements[n.id.name]);
 let restored=script;
 for(const n of edits.reverse())restored=restored.slice(0,n.start)+replacements[n.id.name]+restored.slice(n.end);
 for(const [current,previous]of reference.calls){
  if(restored.split(current).length!==2)throw Error('Expected one intentional head placement: '+current);
  restored=restored.replace(current,previous);
 }
 return html.replace(script,()=>restored);
}

export const referenceHead=reference.head;
export const referenceBodies=reference.bodies;
