import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {createFullPacker} from './context-packer.mjs';
import {parse} from 'acorn';
import {consolidateStyles} from './styles.mjs';
import {compileFull} from './full-compile.mjs';
import {compactGameSymbols} from './pack-symbols.mjs';
import {optimizeGame} from './optimize-game.mjs';
import {minifyGameBody,standalonePage} from './markup.mjs';

const root=fileURLToPath(new URL('../',import.meta.url)),limit=13312;
const source=await fs.readFile(path.join(root,'detailed/index.html'),'utf8');
const css=[...source.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
const style=consolidateStyles(css);
const body=minifyGameBody(source.match(/<body>([\s\S]*?)<script>/)[1]);
const game=optimizeGame(source.match(/<script>([\s\S]*?)<\/script>/)[1]);
const code=compactGameSymbols(await compileFull(game,'<style>'+style+'</style>'+body));
console.log('Closure output: '+Buffer.byteLength(code)+' bytes.');
new Script(code);
const input=code;
const options=JSON.parse(await fs.readFile(path.join(root,'scripts/full-roadroller-options.json'),'utf8'));
const packer=await createFullPacker([{data:input,type:'js',action:'eval'}],options);
let searchCount=0;
const optimization=process.argv.includes('--optimize')?await packer.optimize(2,info=>{if(++searchCount%40===0)console.log('Compression candidates checked: '+searchCount);}):{best:options};
const {firstLine,secondLine}=packer.makeDecoder();const packed=firstLine+secondLine;
let decoded;new Script(packed).runInNewContext({eval:v=>decoded=v},{timeout:10000});
const syntax=js=>JSON.stringify(parse(js,{ecmaVersion:'latest'}),(k,v)=>['start','end','raw'].includes(k)?undefined:v);
if(syntax(decoded)!==syntax(input))throw Error('Packed game syntax changed.');
const html=standalonePage(packed);
const dist=path.join(root,'dist'),work=path.join(dist,'full');await fs.mkdir(work,{recursive:true});
const entry=path.join(work,'index.html');await fs.writeFile(entry,html);await fs.writeFile(path.join(dist,'full.min.js'),code);await fs.writeFile(path.join(dist,'full.css'),style);
const stamp=new Date('2020-01-01T00:00:00Z');await fs.utimes(entry,stamp,stamp);
const archive=path.join(dist,'expedition33-full.zip');await fs.unlink(archive).catch(e=>{if(e.code!=='ENOENT')throw e;});
const seven=process.env.SEVENZIP||(process.platform==='win32'?'C:/Program Files/7-Zip/7z.exe':'7z');
const z=spawnSync(seven,['a','-tzip','-mm=Deflate','-mx=9','-mfb=258','-mpass=15',archive,'index.html'],{cwd:work,encoding:'utf8'});
if(z.status!==0)throw Error('7-Zip compression failed.');
const deflateBytes=(await fs.stat(archive)).size;
if(process.argv.includes('--ect')){
 const ect=spawnSync(process.env.ECT||'ect',['-9','-strip','-zip',archive],{encoding:'utf8'});
 if(ect.status!==0)throw Error('ECT failed; set ECT to its executable path. '+(ect.error?.message||ect.stderr));
}
const bytes=await fs.readFile(archive),roundtrip=spawnSync(seven,['x','-so',archive,'index.html']);if(!roundtrip.stdout.equals(Buffer.from(html)))throw Error('ZIP extraction changed the HTML.');
const hash=data=>createHash('sha256').update(data).digest('hex');
const report={limit,zipBytes:bytes.length,remainingBytes:limit-bytes.length,deflateBytes,htmlBytes:Buffer.byteLength(html),minifiedJsBytes:Buffer.byteLength(code),cssBytes:Buffer.byteLength(style),sha256:hash(bytes),sourceSha256:hash(source),htmlSha256:hash(html),parameters:{...options,...optimization.best}};
await fs.writeFile(path.join(dist,'full-build-report.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
if(bytes.length>limit&&!process.argv.includes('--measure'))throw Error('Full build exceeds the ZIP limit; published files were preserved.');
if(process.argv.includes('--download')){
 const downloads=path.join(root,'downloads');await fs.mkdir(downloads,{recursive:true});
 await fs.writeFile(path.join(downloads,'expedition33-full.zip'),bytes);
 await fs.writeFile(path.join(downloads,'build.json'),JSON.stringify({limit,zipBytes:bytes.length,sha256:report.sha256,sourceSha256:report.sourceSha256,htmlSha256:report.htmlSha256},null,2)+'\n');
}
