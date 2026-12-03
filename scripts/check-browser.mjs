import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const original=execFileSync('git',['show','a826e168d7d0721f528750cdc7e0ad9837184232:detailed/index.html'],{encoding:'utf8'}),current=fs.readFileSync('detailed/index.html','utf8');
const code=`
const sources=${JSON.stringify([original,current])};
function report(text,ok=true){const p=document.createElement('p');p.textContent=(ok?'PASS: ':'FAIL: ')+text;p.style.color=ok?'#9ed6ab':'#ff8585';document.querySelector('#results').append(p);if(!ok)document.body.dataset.failed='true';}
function frame(html,w,h){return new Promise(resolve=>{const f=document.createElement('iframe');f.style.cssText='position:absolute;left:-20000px;border:0;width:'+w+'px;height:'+h+'px';f.onload=()=>resolve(f);f.srcdoc=html;document.body.append(f);});}
async function audio(html){
 const script=html.match(/<script>([\\s\\S]*?)<\\/script>/)[1];
 // Offline contexts cannot resume like realtime contexts. Ignore only that
 // playback lifecycle operation; the native graph and sample renderer stay real.
 const setup="let seed=1234567,clock=0;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};window.AudioContext=function(){const context=new OfflineAudioContext(1,44100*42,44100);Object.defineProperty(context,'currentTime',{get:()=>clock});context.resume=()=>Promise.resolve();return context};window.setInterval=()=>1;";
 const test="window.checkAudio=async()=>{seed=1234567;initAudio();for(let k=0;k<4;k++)instrument(440,.1,.7,k,.05);tone();air();air(1,0,true);clang();for(clock=0;clock<41;clock+=.085)songScheduler();const rendered=await audio.startRendering(),samples=rendered.getChannelData(0);let peak=0,power=0;for(const value of samples){peak=Math.max(peak,Math.abs(value));power+=value*value;}const hash=await crypto.subtle.digest('SHA-256',samples.buffer);return {hash:[...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join(''),peak,rms:Math.sqrt(power/samples.length),samples:samples.length,pcm:samples};};";
 const replacement=setup+script.replace('updateControls();requestAnimationFrame(frame);',test);
 const f=await frame(html.replace(script,()=>replacement),960,540);
 try{return await f.contentWindow.checkAudio();}finally{f.remove();}
}
async function layouts(){
 const script=sources[1].match(/<script>([\\s\\S]*?)<\\/script>/)[1];
 const hook="soundOn=false;window.checkState=(id,mode)=>{actor=id;phase=mode==='main'||mode==='skills'?'select':mode;menu=mode;over=mode==='done'?'victory':'';updateControls()};updateControls();";
 const html=sources[1].replace(script,()=>script.replace('updateControls();requestAnimationFrame(frame);',hook));
 let cases=0;
 for(const [w,h]of [[375,812],[390,844],[844,390],[960,540],[1280,720]]){
  const f=await frame(html,w,h),d=f.contentDocument,view=f.contentWindow;let errors=[];
  for(const id of [0,1,2])for(const mode of ['main','skills','enemy','qte','done']){
   view.checkState(id,mode);const scene=d.querySelector('canvas').getBoundingClientRect();
   for(const b of d.querySelectorAll('[data-slot]')){
    if(b.hidden||view.getComputedStyle(b).visibility==='hidden')continue;
    const r=b.getBoundingClientRect(),label=b.textContent;
    if(r.left<-.5||r.top<-.5||r.right>w+.5||r.bottom>h+.5)errors.push({id,mode,label,error:'outside viewport',rect:[r.x,r.y,r.width,r.height]});
    if(r.width<44||r.height<44)errors.push({id,mode,label,error:'touch target below 44px',rect:[r.width,r.height]});
    const faces=[[120,234],[292,234],[501,237],[776,215]];
    for(const [x,y]of faces){const fx=scene.x+(x-20)*scene.width/960,fy=scene.y+(y-18)*scene.height/540,fw=40*scene.width/960,fh=48*scene.height/540;if(r.left<fx+fw&&r.right>fx&&r.top<fy+fh&&r.bottom>fy)errors.push({id,mode,label,error:'covers a face'});}
   }
   cases++;
  }
  report(w+'×'+h+' command layouts: '+(errors.length?JSON.stringify(errors.slice(0,8)):'all buttons visible, touch-sized, clear of faces'),!errors.length);f.remove();
 }
 report(cases+' actor/state/viewport combinations checked');
}
function summary(result){const {pcm,...rest}=result;return rest;}
function difference(a,b){let max=0,power=0;for(let i=0;i<a.pcm.length;i++){const d=a.pcm[i]-b.pcm[i];max=Math.max(max,Math.abs(d));power+=d*d;}return {maxSampleDifference:max,rmsDifference:Math.sqrt(power/a.pcm.length)};}
(async()=>{await layouts();const before=await audio(sources[0]),after=await audio(sources[1]),repeated=await audio(sources[0]),change=difference(before,after),repeat=difference(before,repeated);report('42-second native Web Audio: '+JSON.stringify(summary(after)),after.peak>0&&Number.isFinite(after.rms));report('Native sample comparison: '+JSON.stringify(change),change.maxSampleDifference<=1e-6&&change.rmsDifference<=1e-8);report('Repeat-original native variation: '+JSON.stringify(repeat),repeat.maxSampleDifference<=1e-6&&repeat.rmsDifference<=1e-8);document.querySelector('#status').textContent=document.body.dataset.failed?'Checks found differences':'All browser checks passed';})().catch(e=>{report(e.stack,false);document.querySelector('#status').textContent='Checks failed';});
`;
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/checks.html','<!doctype html><meta charset="utf-8"><title>Local game checks</title><body style="background:#09131d;color:#eee;font:14px system-ui"><h1 id="status">Checking layouts and audio</h1><div id="results"></div><script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
