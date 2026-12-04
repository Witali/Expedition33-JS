import fs from 'node:fs/promises';
import {compileFull} from './full-compile.mjs';
import {compactGameSymbols,gameSymbols,gameIds} from './pack-symbols.mjs';
import {optimizeGame} from './optimize-game.mjs';
import {consolidateStyles} from './styles.mjs';
import {minifyGameBody,standalonePage} from './markup.mjs';

const html=await fs.readFile('detailed/index.html','utf8');
const style=consolidateStyles(html.match(/<style>([\s\S]*?)<\/style>/)[1]);
const markup='<style>'+style+'</style>'+minifyGameBody(html.match(/<body>([\s\S]*?)<script>/)[1]);
const game=optimizeGame(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
// Numeric case arguments avoid exposing private phase/menu encodings to the host.
const hook=`function requestAnimationFrame(){}soundOn=false;updateBattle=()=>{};Math.random=()=>.5;
window['checkPose']=(id,mode)=>{actor=id;phase=['select','select','enemy','qte','done'][mode];menu=mode===1?'skills':'main';over=mode===4?'victory':'';updateControls();};
window['checkPixels']=(time,px,id)=>{restart();T=time;parX=mouseX=px;
 if(id>=0){actor=id;phase='playerAnim';attack={hero:id,type:'attack',start:T-.19,impact:T+10,resolved:false};}
 frame(0);return g.getImageData(0,0,960,540).data;};`;
const instrumented=game.replace('requestAnimationFrame(frame);',hook);
const compiled=compactGameSymbols(await compileFull(instrumented,markup));
const sources=[standalonePage('document.body.innerHTML='+JSON.stringify(markup)+';'+instrumented),standalonePage(compiled)];
const selectors=['main','.arena','.frame','canvas','.topline','.brand','.mini','.foot','.controlhint','#restart','#sound','#full','.controls','[data-slot]'];
const mapped=selectors.map(s=>s[0]==='.'&&gameSymbols[s.slice(1)]?'.'+gameSymbols[s.slice(1)]:s[0]==='#'&&gameIds[s.slice(1)]?'#'+gameIds[s.slice(1)]:s);
const code=`const sources=${JSON.stringify(sources)},selectors=${JSON.stringify([selectors,mapped])},props=['color','backgroundImage','font','lineHeight','letterSpacing','textAlign','clipPath','opacity','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','borderRadius'];
function report(text,ok=true){const p=document.createElement('p');p.textContent=(ok?'PASS: ':'FAIL: ')+text;document.querySelector('#results').append(p);if(!ok)document.body.dataset.failed='true';}
async function frame(html,w,h){const f=document.createElement('iframe');f.style.cssText='position:absolute;left:-20000px;border:0;width:'+w+'px;height:'+h+'px';await new Promise(resolve=>{f.onload=resolve;f.srcdoc=html;document.body.append(f);});return f;}
function snapshot(f,index){const d=f.contentDocument,v=f.contentWindow;return [...d.querySelectorAll(selectors[index].join(','))].map(e=>{const s=v.getComputedStyle(e),r=e.getBoundingClientRect(),visible=!e.hidden&&s.display!=='none'&&s.visibility!=='hidden';return {visible,rect:visible?[r.x,r.y,r.width,r.height]:[],style:visible?props.map(p=>s[p]):[]};});}
(async()=>{let layouts=0,issues=[];
 for(const [w,h]of [[375,812],[390,844],[844,390],[960,500],[960,501],[960,540],[1280,720]]){
  const frames=await Promise.all(sources.map(s=>frame(s,w,h)));
  try{for(const id of [0,1,2])for(const mode of [0,1,2,3,4]){frames.forEach(f=>f.contentWindow.checkPose(id,mode));const [a,b]=frames.map(snapshot);
   if(a.length!==b.length)issues.push({w,h,id,mode,error:'element count'});
   else for(let i=0;i<a.length;i++)if(a[i].visible!==b[i].visible||JSON.stringify(a[i].style)!==JSON.stringify(b[i].style)||a[i].rect.some((v,j)=>Math.abs(v-b[i].rect[j])>.001))issues.push({w,h,id,mode,element:i,before:a[i],after:b[i]});layouts++;
  }}finally{frames.forEach(f=>f.remove());}
 }
 report(layouts+' source/compiled layout cases: '+JSON.stringify({differences:issues.length,examples:issues.slice(0,3)}),issues.length===0);
 const frames=await Promise.all([sources[0],sources[1],sources[0]].map(s=>frame(s,960,540))),views=frames.map(f=>f.contentWindow);let cases=0,differentBytes=0,repeatBytes=0,maxDifference=0;
 try{
  for(const id of [-1,0,1,2])for(const v of views)v.checkPixels(0,-.6,id);
  for(const time of [0,.13,1.25,8.5])for(const px of [-.6,0,.6])for(const id of [-1,0,1,2]){
   const a=views[0].checkPixels(time,px,id),b=views[1].checkPixels(time,px,id),c=views[2].checkPixels(time,px,id);
   for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);if(d)differentBytes++;if(a[i]!==c[i])repeatBytes++;maxDifference=Math.max(maxDifference,d);}cases++;
   if(cases%12===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
 }finally{frames.forEach(f=>f.remove());}
 report(cases+' source/compiled native frames: '+JSON.stringify({differentBytes,maxDifference}),differentBytes===0);
 report('Repeat-source native frames: '+JSON.stringify({differentBytes:repeatBytes}),repeatBytes===0);
 document.querySelector('#status').textContent=document.body.dataset.failed?'Packed checks failed':'All packed checks passed';
})().catch(e=>{report(e.stack,false);document.querySelector('#status').textContent='Packed checks failed';});`;
await fs.mkdir('dist',{recursive:true});
await fs.writeFile('dist/checks.html','<!doctype html><meta charset=utf-8><title>Packed game checks</title><body style="background:#09131d;color:#eee;font:14px system-ui"><h1 id=status>Comparing source and compiled game</h1><div id=results></div><script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
