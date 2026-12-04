import {parse} from 'acorn';
import {parse as parseStyle,walk,generate} from 'css-tree';

// These values belong to the standalone game's private state and DOM only.
// Platform enums, element names, property keys and displayed labels stay intact.
const states=['select','playerAnim','transition','enemy','qte','done','main','skills','victory','defeat','attack','skill','item','skip','parry','dodge'];
const classes=['controls','controlhint','arena','frame','topline','mini','headbtn','brand','foot','active'];
const dictionary=entries=>Object.freeze(Object.assign(Object.create(null),Object.fromEntries(entries)));
export const gameSymbols=dictionary([...states,...classes].map((s,i)=>[s,String.fromCharCode(97+i)]));
export const gameIds=dictionary([['screen','a'],['restart','b'],['sound','c'],['full','d']]);
const originalSymbols=dictionary(Object.entries(gameSymbols).map(([a,b])=>[b,a]));
const originalIds=dictionary(Object.entries(gameIds).map(([a,b])=>[b,a]));
export const expandGameSymbol=s=>originalSymbols[s]||s;
export const expandGameId=s=>originalIds[s]||s;

function compactStyle(css){
 const ast=parseStyle(css);
 walk(ast,n=>{
  if(n.type==='ClassSelector'&&gameSymbols[n.name])n.name=gameSymbols[n.name];
  if(n.type==='IdSelector'&&gameIds[n.name])n.name=gameIds[n.name];
 });
 return generate(ast);
}
function compactMarkup(html){
 return html.replace(/<style>([\s\S]*?)<\/style>/g,(_,css)=>'<style>'+compactStyle(css)+'</style>')
  .replace(/\b(class|id)=(?:"([^"]*)"|([^\s>]+))/g,(_,kind,quoted,plain)=>{
   const names=kind==='class'?gameSymbols:gameIds,value=(quoted??plain).split(' ').map(s=>names[s]||s).join(' ');
   return kind+'='+(/^[\w-]+$/.test(value)?value:JSON.stringify(value));
  });
}
export function compactGameSymbols(program){
 const edits=[];
 function visit(n,parent){
  if(!n||typeof n!=='object')return;
  if(n.type==='Literal'&&typeof n.value==='string'&&!(parent?.type==='Property'&&parent.key===n)&&!(parent?.type==='MemberExpression'&&parent.property===n)){
   let value=n.value;
   if(value.includes('<style>'))value=compactMarkup(value);
   else if(parent?.type==='CallExpression'&&parent.arguments[0]===n&&parent.callee.property?.name==='getElementById')value=gameIds[value]||value;
   else if(parent?.type==='CallExpression'&&parent.arguments[0]===n&&parent.callee.property?.name==='querySelector'&&value==='main'){}
   else if(value==='controls ')value=gameSymbols.controls+' ';
   else if(value[0]==='.'&&gameSymbols[value.slice(1)])value='.'+gameSymbols[value.slice(1)];
   else value=gameSymbols[value]||value;
   if(value!==n.value)edits.push({start:n.start,end:n.end,text:JSON.stringify(value)});
  }
  for(const v of Object.values(n))if(Array.isArray(v))v.forEach(c=>visit(c,n));else if(v&&typeof v==='object')visit(v,n);
 }
 visit(parse(program,{ecmaVersion:'latest'}));
 for(const e of edits.sort((a,b)=>b.start-a.start))program=program.slice(0,e.start)+e.text+program.slice(e.end);
 return program;
}
