// Outil de maintenance de la localisation (voir docs/LOCALIZATION.md). Requiert Playwright et le serveur local (npm run dev).

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const pw = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const save1 = readFileSync('/tmp/save.json','utf8'); const save2 = readFileSync('/tmp/save2.json','utf8');
const camp = JSON.stringify({ version:1, prologue:{done:false,choices:[],outcome:null}, results:[{id:'x',act:1,ending:'companion',name:'Lazarus',day:14,ethics:10}] });
const all = new Set();
const b = await pw.chromium.launch();
async function session(fn, explicit=false) {
  const p = await b.newPage({ viewport:{width:1440,height:900} });
  p.on('dialog', d=>d.accept());
  await p.addInitScript(([c,e])=>{ if(!sessionStorage.d){ localStorage.setItem('lazarus-assembly-locale-v1','en'); localStorage.setItem('lazarus-l10n-debug','1'); localStorage.setItem('lazarus-assembly-campaign-v1',c); localStorage.setItem('lazarus-assembly-settings-v1', JSON.stringify({explicit:e,tutorial:true})); sessionStorage.d=1;} }, [camp, explicit]);
  await p.goto('http://127.0.0.1:4173/'); await p.waitForTimeout(400);
  const grab = async () => { const m = await p.evaluate(()=>[...(window.__l10nMissing||[])]); m.forEach(x=>all.add(x)); };
  const step = async (sel, opt={}) => { try { await p.locator(sel).first().click({timeout:1500, ...opt}); await p.waitForTimeout(250); } catch {} await grab(); };
  try { await fn(p, step, grab); } catch (e) { console.error('ERR', e.message.slice(0,120)); }
  await grab(); await p.close();
}
// intro + title + settings + help + campaign + prologue
for (const ex of [false, true]) await session(async (p, step) => {
  for (let i=0;i<7;i++) await step('[data-action=cinematic-next]');
  await step('[data-action=open-settings]'); await step('[data-action=close-modal]');
  await step('[data-action=open-help]'); await step('[data-action=close-modal]');
  await step('[data-action=show-campaign]'); await step('[data-action=start-prologue]');
  for (let i=0;i<5;i++) await step('[data-action=cinematic-next]');
  for (let i=0;i<3;i++) await step('[data-action=prologue-choice]');
  await step('[data-action=prologue-outcome]'); await step('[data-action=cinematic-next]');
  await step('[data-action=go-title]'); await step('[data-action=show-setup]');
  await step('[data-action=start-game]');
  for (let i=0;i<3;i++) await step('[data-action=cinematic-next]');
  await step('[data-action=auto-select]'); await step('[data-action=auto-balance]');
  await step('[data-action=commit-assembly]'); await step('[data-action=confirm-commit-assembly]');
  for (let i=0;i<14;i++) await step('[data-action=surgery-assist]');
  for (let i=0;i<14;i++) await step('[data-action=surgery-lock]');
  await step('[data-action=finalize-surgery]');
  for (let i=0;i<5;i++) await step('[data-action=cinematic-next]');
  for (let i=0;i<5;i++) await step('[data-action=next-tutorial]');
}, ex);
// game screens with save1/save2
for (const [save, ex] of [[save1,false],[save1,true],[save2,false],[save2,true]]) await session(async (p, step, grab) => {
  await p.evaluate(s=>localStorage.setItem('lazarus-assembly-save-v1',s), save); await p.reload(); await p.waitForTimeout(400);
  await step('[data-action=continue-game]');
  for (const k of ['1','2','3','4','5']) { await p.keyboard.press(k); await p.waitForTimeout(250); await grab(); }
  await p.keyboard.press('4'); await step('[data-action=select-mission]'); await step('[data-action=resolve-mission]'); await step('[data-action=close-mission-result]');
  await p.keyboard.press('6'); for (const sec of ['overview','anatomy','identity','journal','saves','conclusion']) await step('[data-section='+sec+']');
  await step('[data-action=investigate-donor]');
  await p.keyboard.press('1'); await step('[data-action=start-dialogue]'); for (let i=0;i<3;i++) await step('[data-action=dialogue-reply]'); await step('[data-action=dialogue-end]');
  await step('[data-action=twin-action]'); await step('[data-action=switch-twin]');
  for (let i=0;i<4;i++) { await step('[data-action=sleep-until-morning]'); await step('[data-action=event-choice]'); }
  await p.keyboard.press('2'); await grab(); await p.keyboard.press('1');
  await p.keyboard.press('6'); await step('[data-section=journal]');
});
writeFileSync('/tmp/missing.json', JSON.stringify([...all], null, 0));
console.log('missing', all.size);
await b.close();