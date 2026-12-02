import {parse,generate} from 'css-tree';
import {minify} from 'csso';

// Earlier declarations with the same selector, property and media condition
// cannot win the cascade over a later declaration of equal importance.
export function consolidateStyles(css){
 const rules=[];
 function collect(children,media=[]){
  children.forEach(node=>{
   if(node.type==='Rule')rules.push({selectors:node.prelude.children.toArray().map(s=>generate(s)),media,declarations:node.block.children.toArray().filter(n=>n.type==='Declaration')});
   else if(node.type==='Atrule'&&node.name==='media')collect(node.block.children,[...media,generate(node.prelude)]);
   else if(node.type!=='Comment')throw Error('Unexpected stylesheet rule: '+node.type);
  });
 }
 collect(parse(css).children);
 const later=new Map();
 for(const rule of [...rules].reverse()){
  const maps=rule.selectors.map(selector=>{const key=JSON.stringify([rule.media,selector]);const seen=later.get(key)||new Map();later.set(key,seen);return seen;});
  rule.declarations=[...rule.declarations].reverse().filter(d=>{
   const overwritten=maps.every(seen=>{const winner=seen.get(d.property);return winner&&(winner.important||!d.important);});
   if(overwritten)return false;
   for(const seen of maps){const winner=seen.get(d.property);if(!winner||d.important&&!winner.important)seen.set(d.property,d);}
   return true;
  }).reverse();
 }
 const groups=[];
 for(const r of rules.filter(r=>r.declarations.length)){
  const key=JSON.stringify(r.media),text=r.selectors.join(',')+'{'+r.declarations.map(d=>generate(d)).join(';')+'}';
  if(groups.at(-1)?.key===key)groups.at(-1).text+=text;
  else groups.push({key,media:r.media,text});
 }
 const result=groups.map(r=>{let text=r.text;for(const media of [...r.media].reverse())text='@media '+media+'{'+text+'}';return text;}).join('');
 return minify(result,{restructure:true}).css;
}
