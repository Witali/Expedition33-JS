import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {parse} from 'acorn';

test('AP rows share the HP-value row and end at the health bar right edge for every hero',()=>{
 const html=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8'),source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const fn=parse(source,{ecmaVersion:'latest'}).body[0].expression.callee.body.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='drawActionPoints');
 for(const x of [38,210,378])for(const ap of [0,1,2,3,4,7,9,12]){
  const shapes=[];new Script(source.slice(fn.start,fn.end)+';drawActionPoints(p,x,100)').runInNewContext({p:{ap},x,poly:pts=>shapes.push(Array.from(pts))});
  assert.equal(shapes.length,Math.min(ap,9));if(!shapes.length)continue;
  const xs=shapes.flatMap(p=>p.filter((_,i)=>i%2===0)),ys=shapes.flatMap(p=>p.filter((_,i)=>i%2===1));
  assert.equal(Math.max(...xs),x+44+108,'AP must end at the HP bar right edge');
  assert.equal((Math.min(...ys)+Math.max(...ys))/2,150,'AP must be centered on the HP-value row');
  assert.ok(Math.min(...xs)>x+44,'AP must stay within the health bar horizontal bounds');
 }
});
