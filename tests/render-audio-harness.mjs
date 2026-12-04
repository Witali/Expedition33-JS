import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {expandGameId} from '../scripts/pack-symbols.mjs';

export function instrumentGame(html,{includeUnusedInstrument=true,includeCommandMenu=true,includeFills=false,musicSeconds=0}={}){
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const filledStates=includeFills?"over='victory';wonAt=T-.4;endScreen();over='defeat';endScreen();over='';notice='CHECK';noticeUntil=T+1;hud();phase='qte';hitAt=T+.1;hud();phase='select';sprinkle(100,100);drawParticles(.016);last=0;flash=.2;frame(1250);":'';
 const expose=`${includeFills?'function requestAnimationFrame(){}':''}globalThis['__expTest']={
  'scene'(id){T=1.25;phase='select';actor=id;menu='skills';bossGuard=true;drawSky(.2);ruins(.1);drawGround(.3);foreground(.2);drawBackAlly(158,425,false);drawBackAlly(498,425,true);drawRenoir(744,436);drawBackHero(312,435);hud();${filledStates}},
  'strike'(id){T=.32;phase='playerAnim';attack={hero:id,type:'attack',start:0};drawBackAlly(158,425,false);drawBackAlly(498,425,true);drawBackHero(312,435);swordEffects()},
  'music'(){initAudio();chordSound(1,0,.48);bowBar(1,0,.48);for(let i of ${JSON.stringify(includeUnusedInstrument?[0,1,2,3]:[0,1,3])})instrument(440,1,.7,i,.05);tone();air();air(1,0,true);clang();songScheduler();${musicSeconds>0?`for(let clock=0;clock<${musicSeconds};clock+=.5){audio.currentTime+=.5;songScheduler()}`:''}}
 };`;
 // Keep production initialization intact; replace only animation scheduling.
 const marker='requestAnimationFrame(frame);';
 if(!script.includes(marker))throw Error('Game startup marker changed');
 const skipMenu=!includeCommandMenu&&script.includes('function fanMenu()')?'fanMenu=()=>{};':'';
 return script.replace(marker,skipMenu+expose);
}

export function characterize(html,options){return captureProgram(instrumentGame(html,options),options);}

export function captureProgram(program,{compactSymbols=false,onlyMusic=false}={}){
 const log=[];let nextId=0,seed=1234567;
 const normalize=v=>ArrayBuffer.isView(v)?Array.from(v):v&&typeof v==='object'?v.traceId??v:v;
 const call=(name,args)=>log.push([name,...Array.from(args,normalize)]);
 function resource(kind){
  const base={traceId:kind+nextId++};
  return new Proxy(base,{set(t,p,v){call(t.traceId+'.'+p,[v]);t[p]=v;return true;},get(t,p){
   if(p in t)return t[p];
   return(...args)=>{call(t.traceId+'.'+p,args);};
  }});
 }
 const state={globalAlpha:1,font:'10px sans-serif'};
 const g=new Proxy(state,{set(t,p,v){call('g.'+p,[v]);t[p]=v;return true;},get(t,p){
  if(p in t)return t[p];
  if(p==='measureText')return s=>({width:s.length*7.3});
  return(...args)=>{call('g.'+p,args);if(p==='createLinearGradient'||p==='createRadialGradient')return resource(p);};
 }});
 const canvas={getContext:()=>g,addEventListener(){}};
 const controls=Array.from({length:4},(_,i)=>({dataset:{slot:String(i)},addEventListener(){},classList:{toggle(){}}}));
 const elements=new Map([['screen',canvas]]);
 const document={getElementById(id){if(compactSymbols)id=expandGameId(id);if(!elements.has(id))elements.set(id,{});return elements.get(id);},querySelector:()=>({style:{}}),querySelectorAll:()=>controls,addEventListener(){}};
 class AudioContext{
  constructor(){this.currentTime=.25;this.sampleRate=64;this.state='running';this.destination=resource('destination');}
  createGain(){const n=resource('gain');n.gain=resource('param');return n;}
  createOscillator(){const n=resource('osc');n.frequency=resource('param');n.detune=resource('param');return n;}
  createBiquadFilter(){const n=resource('filter');n.frequency=resource('param');n.Q=resource('param');return n;}
  createBufferSource(){return resource('noise');}
  createBuffer(channels,length,rate){call('buffer',[channels,length,rate]);return {traceId:'buffer'+nextId++,getChannelData:()=>new Float32Array(length)};}
  createPeriodicWave(re,im){call('wave',[re,im]);return resource('wave');}
 }
 const math=Object.create(Math);math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const runtime={document,window:{AudioContext,addEventListener(){}},Math:math,atob:s=>Buffer.from(s,'base64').toString('binary'),setInterval(){return 1;},clearInterval(){}};
 new Script(program).runInNewContext(runtime);
 const api=runtime.__expTest;
 if(!api)throw Error('Instrumented game did not export the test interface');
 const result={};
 const cases=[['maelle',()=>api.scene(0)],['verso',()=>api.scene(1)],['lune',()=>api.scene(2)],['maelleStrike',()=>api.strike(0)],['versoStrike',()=>api.strike(1)],['music',()=>api.music()]];
 for(const [name,run]of onlyMusic?cases.slice(-1):cases){
  log.length=0;run();result[name]={operations:log.length,sha256:createHash('sha256').update(JSON.stringify(log)).digest('hex')};
 }
 return result;
}
