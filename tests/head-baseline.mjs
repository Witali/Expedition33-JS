import {readFileSync} from 'node:fs';
import {parse} from 'acorn';

const reference=JSON.parse(readFileSync(new URL('./fixtures/heads-before-neck-fix.json',import.meta.url),'utf8'));
export function restoreReferenceHeads(html){
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const head=parse(script,{ecmaVersion:'latest'}).body[0].expression.callee.body.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='drawCharacterHead');
 let restored=script.slice(0,head.start)+reference.head+script.slice(head.end);
 for(const [current,previous]of reference.calls){
  if(restored.split(current).length!==2)throw Error('Expected one intentional head placement: '+current);
  restored=restored.replace(current,previous);
 }
 return html.replace(script,()=>restored);
}

export const referenceHead=reference.head;
