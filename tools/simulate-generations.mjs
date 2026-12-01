// Simulation longue du mode Générations : N parties de 4 saisons (112 jours) par difficulté.
// Usage : node tools/simulate-generations.mjs   (GEN_RUNS=20 par défaut)
import * as L from '../src/logic.js';
const runs = Number(process.env.GEN_RUNS || 20);
const out = {};
for (const diff of ['story', 'standard', 'survival']) {
  const res = { survived: 0, avgDays: 0, avgMembers: 0, avgDeaths: 0, avgRooms: 0, objectives: 0, endings: {} };
  for (let i = 0; i < runs; i += 1) {
    const s = L.createGameState({ seed: 'gen' + diff + i, difficulty: diff, act: 6, settings: { tutorial: false } });
    L.autoSelectBalanced(s); L.commitAssembly(s);
    for (let k = 0; k < 40 && !s.surgery.complete; k += 1) L.recordSurgeryPass(s, 75, false);
    L.finalizeSurgery(s, 'F');
    let guard = 0; let met = 0; let lastSeason = 1;
    while (s.phase === 'raising' && s.day <= 112 && guard++ < 20000) {
      if (s.community.season.index !== lastSeason) { lastSeason = s.community.season.index; }
      if (s.pendingEvent) { const c = s.pendingEvent.choices.find((ch) => L.eventChoiceAvailability(s, s.pendingEvent, ch).available) || s.pendingEvent.choices[0]; L.resolveEventChoice(s, c.id); continue; }
      const members = L.communityMembers(s);
      const need = (m) => Math.min(m.needs.nutrition, m.needs.hydration, m.needs.tissue) - m.needs.infection;
      const neediest = members.reduce((a, m) => (need(m) < need(a) ? m : a), members[0]);
      if (neediest !== s.creature && need(neediest) < need(s.creature) - 8) { L.setActiveMember(s, neediest.id); continue; }
      const nd = s.creature.needs; const want = [];
      if (nd.nutrition < 40) want.push('feed'); if (nd.hydration < 40) want.push('hydrate'); if (nd.infection > 28) want.push('clean');
      if (nd.tissue < 50 || nd.infection > 50) want.push('stabilize', 'clean'); if (nd.stress > 60) want.push('talk'); if (nd.fatigue > 70) want.push('sleep');
      const pick = want.find((id) => L.actionAvailability(s, id).available);
      if (pick) { L.performAction(s, pick); continue; }
      { let bought = false; for (const up of ['cameraBlind', 'soundproofing']) if (L.upgradeAvailability(s, up).available && s.credits > 350) { L.buyUpgrade(s, up); bought = true; break; } if (bought) continue; }
      for (const room of ['infirmary', 'radio', 'greenhouse', 'cistern', 'surgery', 'dorm', 'music', 'workshop', 'classroom']) if (L.roomAvailability(s, room).available && s.credits > 250) { L.buildRoom(s, room); break; }
      if (L.newMemberAvailability(s).available && s.inventory.nutrients > 4) { L.addMember(s); const m = s.community.members.at(-1); if (m) L.setRole(s, m.id, ['carer', 'guard', 'teacher', 'scout'][s.community.members.length % 4]); continue; }
      const low = s.inventory.nutrients < 3 || s.inventory.hydrationPacks < 3 || s.inventory.antiseptic < 1;
      if (low || (s.hour >= 18 && s.suspicion < 45)) {
        let best = null;
        for (const m of s.missions || []) { if (m.completed) continue; for (const ap of (s.suspicion > 55 ? ['silent'] : ['silent', 'careful'])) { if (!L.missionAvailability(s, m.uid, ap).available) continue; const f = L.missionForecast(s, m.uid, ap); if (!best || f.successChance > best.sc) best = { m, ap, sc: f.successChance }; } }
        if (best) { L.resolveMission(s, best.m.uid, best.ap); continue; }
      }
      L.sleepUntilMorning(s);
    }
    if (s.phase === 'raising') res.survived += 1;
    res.avgDays += s.day; res.avgMembers += L.communityMembers(s).length; res.avgDeaths += s.community.memorial.length; res.avgRooms += Object.values(s.community.rooms).reduce((a, b) => a + b, 0);
    const end = s.ending?.id || 'en vie';
    res.endings[end] = (res.endings[end] || 0) + 1;
  }
  for (const k of ['avgDays', 'avgMembers', 'avgDeaths', 'avgRooms']) res[k] = +(res[k] / runs).toFixed(1);
  out[diff] = res;
}
console.log(JSON.stringify(out));
