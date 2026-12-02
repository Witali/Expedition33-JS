import {parse} from 'acorn';

// The private instrument has no runtime instrument selector. Prove that all
// call sites use other timbres before dropping its unreachable bowed branch.
export function optimizeGame(source){
 const ast=parse(source,{ecmaVersion:'latest'}),calls=[];
 let instrument,escaped=false;
 function walk(n,parent){
  if(!n||typeof n!=='object')return;
  if(n.type==='FunctionDeclaration'&&n.id.name==='instrument')instrument=n;
  if(n.type==='Identifier'&&n.name==='instrument'){
   if(parent?.type==='CallExpression'&&parent.callee===n)calls.push(parent);
   else if(!(parent?.type==='FunctionDeclaration'&&parent.id===n))escaped=true;
  }
  for(const v of Object.values(n)){if(Array.isArray(v))v.forEach(x=>walk(x,n));else if(v&&typeof v==='object')walk(v,n);}
 }
 walk(ast);
 if(!instrument||escaped||!calls.length||calls.some(c=>c.arguments[3]?.type!=='Literal'||![0,1,3].includes(c.arguments[3].value)))return source;
 const branch=instrument.body.body.find(n=>n.type==='IfStatement'&&n.test.type==='BinaryExpression'&&n.test.operator==='==='&&n.test.left.name==='k'&&n.test.right.value===2);
 if(!branch?.alternate)return source;
 return source.slice(0,branch.start)+source.slice(branch.alternate.start,branch.alternate.end)+source.slice(branch.end);
}
