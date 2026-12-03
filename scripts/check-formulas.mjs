import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {restoreReferenceActionPoints} from '../tests/hud-baseline.mjs';

// Retain the pre-formula source as an independent native-pixel reference.
const before=execFileSync('git',['show','ec42e03:detailed/index.html'],{encoding:'utf8'});
const after=restoreReferenceActionPoints(fs.readFileSync(process.argv[2]||'detailed/index.html','utf8'));
const hook=`function requestAnimationFrame(){}soundOn=false;updateBattle=()=>{};Math.random=()=>.5;
window.formulaFrame=(time,px,id)=>{restart();T=time;parX=mouseX=px;
 if(id>=0){actor=id;phase='playerAnim';attack={hero:id,type:'attack',start:T-.19,impact:T+10,resolved:false};}
 frame(0);return g.getImageData(0,0,960,540).data;};
window.formulaTiming=()=>{const start=performance.now();for(let i=0;i<12;i++){T=i*.13;drawSky(.2);ruins(.2);drawGround(.2);foreground(.2);}return (performance.now()-start)/12;};`;
function instrument(html){
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 return html.replace(script,()=>script.replace('requestAnimationFrame(frame);',hook));
}
const sources=[before,after,before].map(instrument);
const code=`const sources=${JSON.stringify(sources)};
function report(text,ok=true){const p=document.createElement('p');p.textContent=(ok?'PASS: ':'FAIL: ')+text;document.querySelector('#results').append(p);if(!ok)document.body.dataset.failed='true';}
async function load(html){const f=document.createElement('iframe');f.style.cssText='position:absolute;left:-20000px;width:960px;height:540px;border:0';await new Promise(resolve=>{f.onload=resolve;f.srcdoc=html;document.body.append(f);});return f;}
(async()=>{const frames=await Promise.all(sources.map(load)),views=frames.map(f=>f.contentWindow);let cases=0,differentBytes=0,maxDifference=0,repeatBytes=0,repeatMax=0;const differences=[];
 // Warm the same native font/Canvas caches in every independent context.
 // Cold contexts also differ from an unchanged reference in their first frames.
 for(const id of [-1,0,1,2])for(const view of views)view.formulaFrame(0,-.6,id);
 for(const time of [0,.13,1.25,8.5])for(const px of [-.6,0,.6])for(const id of [-1,0,1,2]){
  const a=views[0].formulaFrame(time,px,id),b=views[1].formulaFrame(time,px,id),c=views[2].formulaFrame(time,px,id);let changed=0,repeated=0;
  for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]),r=Math.abs(a[i]-c[i]);if(d){differentBytes++;changed++;}if(r){repeatBytes++;repeated++;}maxDifference=Math.max(maxDifference,d);repeatMax=Math.max(repeatMax,r);}
  if(changed||repeated)differences.push({time,px,id,changed,repeated});
  cases++;if(cases%12===0)await new Promise(resolve=>setTimeout(resolve,0));
 }
 report(cases+' native Canvas frames: '+JSON.stringify({differentBytes,maxDifference}),differentBytes===0);
 report('Repeat-original native frames: '+JSON.stringify({differentBytes:repeatBytes,maxDifference:repeatMax}),repeatBytes===0);report('Nonidentical cases: '+JSON.stringify(differences));
 const samples=[[],[]];views.slice(0,2).forEach(v=>v.formulaTiming());for(let r=0;r<3;r++)for(const i of (r%2?[1,0]:[0,1]))samples[i].push(views[i].formulaTiming());
 const median=a=>a.sort((a,b)=>a-b)[1];report('Scenery calculation/drawing ms per frame (diagnostic only): '+JSON.stringify({before:median(samples[0]),after:median(samples[1]),samples}));
 frames.forEach(f=>f.remove());document.querySelector('#status').textContent=document.body.dataset.failed?'Formula checks failed':'All formula checks passed';
})().catch(e=>{report(e.stack,false);document.querySelector('#status').textContent='Formula checks failed';});`;
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/checks.html','<!doctype html><meta charset=utf-8><title>Formula drawing checks</title><body style="background:#09131d;color:#eee;font:14px system-ui"><h1 id=status>Comparing formula drawing</h1><div id=results></div><script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
