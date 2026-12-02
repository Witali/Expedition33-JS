import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {parse} from 'acorn';
import {minify} from 'terser';
import closureJar from 'google-closure-compiler-java';

// These names belong to private game records. File.name, Math.max, Web Audio
// node.type and oscillator.start remain platform-owned.
export function renameGameRecords(game){
 const edits=[];
 function visit(node){
  if(!node||typeof node!=='object')return;
  if(node.type==='Property'&&!node.computed&&['max','type','start','name'].includes(node.key.name))edits.push({start:node.key.start,end:node.key.end,text:'_'+node.key.name});
  if(node.type==='MemberExpression'&&!node.computed){
   const field=node.property.name,owner=node.object.name;
   if(field==='max'&&owner!=='Math'||field==='type'&&['attack','a'].includes(owner)||field==='start'&&owner==='attack'||field==='name'&&owner!=='f')edits.push({start:node.property.start,end:node.property.end,text:'_'+field});
  }
  for(const v of Object.values(node)){if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v);}
 }
 visit(parse(game,{ecmaVersion:'latest'}));
 for(const e of edits.sort((a,b)=>b.start-a.start))game=game.slice(0,e.start)+e.text+game.slice(e.end);
 return game;
}

export async function compileFull(game,markup){
 const payload=(markup===undefined?'':'document.body.innerHTML='+JSON.stringify(markup)+';')+renameGameRecords(game);
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),'exp33-closure-'));
 const before=path.join(temp,'input.js'),after=path.join(temp,'output.js'),externs=path.join(temp,'externs.js');
 try{
  await fs.writeFile(before,payload);
  await fs.writeFile(externs,'/** @externs */\nObject.prototype.slot;Object.prototype.letterSpacing;Object.prototype.lock;Object.prototype.webkitAudioContext;');
  const result=spawnSync('java',['-Xmx1024m','-jar',closureJar,'--compilation_level','ADVANCED','--language_in','ECMASCRIPT_NEXT','--language_out','ECMASCRIPT_2020','--rewrite_polyfills','false','--warning_level','QUIET','--externs',externs,'--js',before,'--js_output_file',after],{encoding:'utf8',maxBuffer:2**20});
  if(result.status!==0)throw Error('Closure compilation failed: '+(result.error?.message||result.stderr.slice(-3000)));
  const code=await fs.readFile(after,'utf8');
  return (await minify(code,{ecma:2020,toplevel:true,compress:{passes:3},mangle:{toplevel:true},format:{comments:false,ascii_only:true}})).code;
 }finally{
  for(const file of [before,after,externs])await fs.unlink(file).catch(e=>{if(e.code!=='ENOENT')throw e;});
  await fs.rmdir(temp);
 }
}
