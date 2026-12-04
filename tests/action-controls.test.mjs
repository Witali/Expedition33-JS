import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {compileFull} from '../scripts/full-compile.mjs';
import {compactGameSymbols,gameSymbols,expandGameSymbol,expandGameId} from '../scripts/pack-symbols.mjs';

const source=readFileSync(new URL('../detailed/index.html',import.meta.url),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const hooks=`soundOn=false;updateControls();globalThis['actionsTest']={
 'select'(id,ap,hp){restart();actor=id;if(ap!=null)party[id].ap=ap;if(hp!=null)party[id].hp=hp;updateControls()},
 'advance'(time){T=time;updateBattle()},
 'finish'(result){over=result;phase='done';updateControls()},
 'state'(){return JSON.stringify({'phase':phase,'over':over,'actor':actor,'selected':selectedSkill,'boss':boss,'ap':party.map(p=>p.ap),'hp':party.map(p=>p.hp),'potions':itemCount,'hitAt':getImpact()?.at,'defended':getImpact()?.defended,'attackType':attack?.type})}
};`;
const program=source.replace('requestAnimationFrame(frame);',hooks);
function controller(code,compactSymbols=false){
 const element=(slot='')=>({dataset:{slot},style:{},events:{},getContext:()=>({}),addEventListener(name,fn){this.events[name]=fn;},classList:{toggle(){}}});
 const buttons=Array.from({length:4},(_,i)=>element(String(i))),panel=element(),hint=element(),elements=new Map(),keys={};
 const document={getElementById(id){if(compactSymbols)id=expandGameId(id);if(!elements.has(id))elements.set(id,element());return elements.get(id);},querySelector:s=>s===(compactSymbols?'.'+gameSymbols.controls:'.controls')?panel:hint,querySelectorAll:()=>buttons,addEventListener(){}};
 const math=Object.create(Math);math.random=()=>.5;
 const runtime={document,window:{addEventListener(name,fn){keys[name]=fn;}},Math:math,atob:s=>Buffer.from(s,'base64').toString('binary')};
 new Script(code).runInNewContext(runtime);const api=runtime.actionsTest;
 const visiblePanel=compactSymbols?{get className(){return panel.className.split(' ').map(expandGameSymbol).join(' ');}}:panel;
 return {...api,buttons,panel:visiblePanel,hint,finish(result){api.finish(compactSymbols?gameSymbols[result]:result);},state(){const state=JSON.parse(api.state());if(compactSymbols)for(const field of ['phase','over','defended','attackType'])state[field]=expandGameSymbol(state[field]);return state;},key(key,code,repeat=false){keys.keydown({key,code,repeat,preventDefault(){}});},tap(slot){const b=buttons[slot];assert.ok(!b.disabled&&!b.hidden,'touch target must be enabled and visible');b.events.pointerdown({pointerType:'touch',preventDefault(){}});}};
}

function keyboardAndTouch(g){
 assert.equal(g.state().phase,'select');assert.equal(g.state().actor,0);assert.equal(g.state().boss,360);assert.equal(g.state().potions,3);assert.deepEqual(g.state().hp,[116,144,100]);assert.deepEqual(g.state().ap,[3,2,4]);
 for(const [id,name]of ['FENCING FURY','COMBO','ICE LANCE'].entries()){
  g.select(id,9);g.tap(1);assert.ok(g.buttons[0].innerHTML.includes(name));assert.ok(g.buttons[0].innerHTML.includes('Q'));assert.ok(g.buttons[1].innerHTML.includes('W'));assert.ok(g.buttons[2].innerHTML.includes('E'));g.tap(3);assert.ok(g.panel.className.endsWith('main'));
 }
 g.select(0,3);g.key('а','KeyF');assert.equal(g.state().phase,'playerAnim');assert.equal(g.state().ap[0],4);g.key('а','KeyF',true);assert.equal(g.state().ap[0],4);g.advance(.47);assert.equal(g.state().boss,341);
 g.select(0,3);g.key('e','KeyE',true);assert.ok(g.panel.className.endsWith('main'));g.key('e','KeyE');g.key('q','KeyQ',true);assert.equal(g.state().phase,'select');g.key('ArrowDown');assert.equal(g.state().selected,1);g.key('Backspace');assert.ok(g.panel.className.endsWith('main'));
 g.select(0,9);g.key('e','KeyE');g.key('ArrowDown');g.key('Enter');assert.equal(g.state().phase,'playerAnim');assert.equal(g.state().ap[0],7);
 g.select(0,3);
 g.key('e','KeyE');g.key('q','KeyQ');assert.equal(g.state().ap[0],0);g.advance(.45);assert.equal(g.state().phase,'qte');assert.ok(g.buttons.slice(1).every(b=>b.hidden));g.advance(1.2);g.key(' ','Space',true);assert.equal(g.state().phase,'qte');g.tap(0);assert.equal(g.state().boss,296);
 g.select(2,4,40);g.tap(2);assert.equal(g.state().potions,2);assert.equal(g.state().hp[2],88);
 g.select(0,3);g.key('Tab');assert.equal(g.state().ap[0],4);g.advance(.49);assert.equal(g.state().phase,'enemy');assert.ok(g.buttons[0].disabled&&g.buttons[3].disabled);assert.ok(!g.buttons[1].disabled&&!g.buttons[2].disabled);
 const at=g.state().hitAt;g.advance(at-.1);g.key('e','KeyE',true);assert.equal(g.state().defended,'parry');g.advance(at+.5);const next=g.state().hitAt;g.advance(next-.25);g.tap(2);assert.equal(g.state().defended,'dodge');
 for(const [key,code,action,slot]of [['у','KeyE','parry',1],['й','KeyQ','dodge',2]]){
  g.select(0,3);g.key('Tab');g.advance(.49);
  assert.ok(g.buttons[slot].innerHTML.includes(action.toUpperCase()));
  assert.ok(g.buttons[slot].innerHTML.includes(code.slice(3)));
  g.advance(g.state().hitAt-.1);g.key(key,code,true);
  assert.equal(g.state().defended,action,code+' must perform its advertised defense');
 }
 for(const ending of ['victory','defeat']){g.finish(ending);assert.ok(g.buttons[0].innerHTML.includes('FIGHT AGAIN'));assert.ok(g.buttons.slice(1).every(b=>b.hidden));g.tap(0);assert.equal(g.state().over,'');assert.deepEqual(g.state().hp,[116,144,100]);}
 for(const key of ['r','Enter']){g.finish('victory');g.key(key,undefined,true);assert.equal(g.state().over,'victory');g.key(key);assert.equal(g.state().over,'');}
 g.select(0,0);g.tap(1);assert.ok(g.buttons.slice(0,3).every(b=>b.disabled));assert.ok(!g.buttons[3].disabled);g.key('Escape');assert.ok(g.panel.className.endsWith('main'));
}

test('native buttons and physical keyboard bindings preserve battle, skill, QTE and restart actions',()=>keyboardAndTouch(controller(program)));
test('compiled full game retains keyboard and touch command behavior',async()=>keyboardAndTouch(controller(compactGameSymbols(await compileFull(program)),true)));
