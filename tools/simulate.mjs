// Simulation d'équilibrage : 3 stratégies de joueur-robot × 3 difficultés × N graines.
// Usage : npm run sim  (N=60 par défaut ; SIM_RUNS=200 npm run sim ; TRACE=soin pour les causes de suspicion)

import * as L from '../src/logic.js';
import { ACTIONS, APPROACHES } from '../src/data.js';
const strategies = {
  soin: ['feed','hydrate','talk','clean','emotion','gesture','symbols','sleep'],
  controle: ['feed','hydrate','command','weights','sedate','clean','sleep'],
  negligent: ['observe','sleep'],
};
const out = {}; const trace = process.env.TRACE; const causes = {};
for (const diff of (process.env.TRACE?['standard']:['story','standard','survival'])) for (const [name, plan] of Object.entries(strategies).filter(([n])=>!process.env.TRACE||n===process.env.TRACE)) {
  const endings = {}; let days = 0, n = Number(process.env.SIM_RUNS || 60), dialogues = 0;
  for (let i = 0; i < n; i++) {
    const s = L.createGameState({ seed: name+diff+i, difficulty: diff, settings: { tutorial:false }, act: Number(process.env.ACT || 1) });
    L.autoSelectBalanced(s); L.commitAssembly(s);
    for (let k=0;k<40&&!s.surgery.complete;k++) L.recordSurgeryPass(s, 60 + (i%40), false);
    L.finalizeSurgery(s,'X','Y');
    let guard = 0;
    while (s.phase === 'raising' && !s.campaignReady && guard++ < 3000) {
      if (s.pendingEvent) { const b=s.suspicion; const ev=s.pendingEvent.id; queueMicrotask(()=>{});  const c = s.pendingEvent.choices.find(ch => L.eventChoiceAvailability(s, s.pendingEvent, ch).available) || s.pendingEvent.choices[0]; L.resolveEventChoice(s, c.id); causes['ev:'+ev]=(causes['ev:'+ev]||0)+(s.suspicion-b); continue; }
      const topic = L.availableDialogueTopics(s)[0];
      if (name !== 'negligent' && topic && L.dialogueAvailability(s).available) { L.beginDialogue(s, topic.id); let node='start'; for(let d=0;d<3;d++){ const t=topic.nodes[node]; const r=L.dialogueReply(s, topic.id, node, t.replies[name==='controle'?t.replies.length-1:0].id); if(r.nextNode) node=r.nextNode; else break;} dialogues++; continue; }
      if (name !== 'negligent' && L.investigationAvailability(s).available) { L.investigateDonor(s); continue; }
      if (name!=='negligent' && (!s.twin || s.credits > 260)) { let bought=false; for (const u of (name==='controle' ? ['gpsCollar','cameraBlind','restraintCage','soundproofing','coldUnit'] : ['cameraBlind','soundproofing','coldUnit','filterPump'])) { if (L.upgradeAvailability(s,u).available) { L.buyUpgrade(s,u); bought=true; break; } } if (bought) continue; }
      if (name !== 'negligent' && s.twin && (s.inventory.nutrients < 4 || s.inventory.hydrationPacks < 4) && L.twinActionAvailability(s,'supply_order').available) { L.performTwinAction(s,'supply_order'); continue; }
      if (L.twinAlive(s)) { const o = s.twin.other.needs, a = s.creature.needs; const need = (n) => Math.min(n.nutrition, n.hydration, n.tissue) - n.infection; if (need(o) < need(a) - 8) { L.switchTwin(s); continue; } if (name !== 'negligent') { const duo = name==='controle' ? ['duo_compete','duo_care'] : ['duo_song','duo_care','duo_teach']; const d = duo.find(id => L.twinActionAvailability(s, id).available); if (d && s.hour < 21) { L.performTwinAction(s, d); continue; } } }
      const c = s.creature, nd = c.needs;
      const want = [];
      if (nd.nutrition < 40) want.push('feed');
      if (nd.hydration < 40) want.push('hydrate');
      if (nd.infection > 28) want.push('clean');
      if (nd.tissue < 55) want.push('stabilize','clean');
      if (nd.stress > 60) want.push(name==='controle'?'sedate':'talk');
      if (nd.fatigue > 70) want.push('sleep');
      const pick = want.find(id => L.actionAvailability(s, id).available);
      if (pick) { const b=s.suspicion; L.performAction(s, pick); causes['act:'+pick]=(causes['act:'+pick]||0)+(s.suspicion-b); continue; }
      const lowStock = (s.inventory?.nutrients||0) < 2 || (s.inventory?.hydrationPacks||0) < 2 || (s.inventory?.antiseptic||0) < 1;
      if (s.act === 5 && name !== 'negligent') { if (L.tapeAvailability(s).available) { L.listenTape(s); continue; } const pref = name==='controle' ? ['asclepios','hermes'] : ['watchers','revenants','hermes']; const f = pref.find(id => L.negotiationAvailability(s, id).available); if (f && s.hour < 20) { L.negotiate(s, f); continue; } }
      if (s.act === 4 && name !== 'negligent') { if (L.woodAvailability(s).available && s.power < 75) { L.chopWood(s, false); continue; } const order = name==='controle' ? ['abattoir','coop','hunt','cemetery'] : ['coop','hunt','abattoir']; if (lowStock || (s.hour >= 8 && s.hour < 17 && (s.inventory.nutrients < 6 || s.inventory.hydrationPacks < 6))) { const src = order.find(id => L.sourceAvailability(s, id).available && (id !== 'coop' || s.credits >= 120 || lowStock)); if (src) { L.visitSource(s, src); continue; } } }
      if (s.act === 3 && name !== 'negligent' && (lowStock || s.hour >= 20 || s.hour < 5)) { let best=null; for (const room of ['laundry','pharmacy','dock','palliative','chapel','archives','corridor','roof']) { const disguise = Object.keys(s.surface.disguises)[0] || ''; const opts={ disguise, withSubject: name==='controle' && s.surface.alert < 30 }; if (!L.surfaceAvailability(s, room, opts).available) continue; const f=L.surfaceForecast(s, room, opts); if (!best || f.detection < best.f.detection) best={room,opts,f}; } if (best && (best.f.detection < 35 || lowStock)) { L.surfaceVisit(s, best.room, best.opts); continue; } }
      if (name !== 'negligent' && (lowStock || (s.hour >= 18 && s.suspicion < 45))) {
        let best=null; for (const m of s.missions||[]) { if (m.completed) continue; for (const ap of (s.suspicion > 55 ? ['silent'] : ['silent','careful','operator'])) { if(!L.missionAvailability(s,m.uid,ap).available) continue; const f=L.missionForecast(s,m.uid,ap); const sc=(f?.chance??f?.score??50); if(!best||sc>best.sc) best={m,ap,sc}; } }
        if (best) { const b=s.suspicion; L.resolveMission(s, best.m.uid, best.ap); causes['mission:'+best.ap]=(causes['mission:'+best.ap]||0)+(s.suspicion-b); causes.nMissions=(causes.nMissions||0)+1; continue; }
      }
      const a = plan.find(id => L.actionAvailability(s, id).available && !['feed','hydrate','clean','sleep','sedate'].includes(id) && L.actionRepetitionInfo(s,id).multiplier > 0.5);
      if (a && s.hour < 22) { const b=s.suspicion; L.performAction(s, a); causes['act:'+a]=(causes['act:'+a]||0)+(s.suspicion-b);} else { const b=s.suspicion; L.sleepUntilMorning(s); causes.sleep=(causes.sleep||0)+(s.suspicion-b);} 
    }
    days += s.day;
    let end = s.ending?.id;
    if (!end && s.campaignReady) { const opts = L.campaignOptions(s).filter(o=>o.available).sort((a,b)=>b.score-a.score); end = opts[0]?.id + '*'; }
    endings[end || 'bloqué'] = (endings[end || 'bloqué']||0)+1;
  }
  out[diff+'/'+name] = { joursMoy: +(days/n).toFixed(1), dialogues: +(dialogues/n).toFixed(1), endings };
}
if (trace) { for (const k in causes) causes[k]=Math.round(causes[k]); console.log(JSON.stringify(causes)); } else console.log(JSON.stringify(out));
