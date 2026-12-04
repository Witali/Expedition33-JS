import {parse} from 'acorn';

// Restore only the explicitly requested AP alignment for old world fixtures.
// Do not replace the HUD or refresh its existing hashes.
export function restoreReferenceActionPoints(html){
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const fn=parse(script,{ecmaVersion:'latest'}).body[0].expression.callee.body.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='drawActionPoints');
 if(!fn)return html;
 const reference="function drawActionPoints(p,x,y){for(let j=0;j<Math.min(p.ap,9);j++){let xx=x+82+j*8;poly([xx,y+52,xx+3,y+48,xx+6,y+52,xx+3,y+56],'#93badd')}}";
 return html.replace(script,()=>script.slice(0,fn.start)+reference+script.slice(fn.end));
}
