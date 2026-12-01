// Localisation : la langue de contenu est appliquée au démarrage, avant toute
// création ou restauration de partie (les sauvegardes sont reconstruites depuis
// le contenu canonique, donc dans la langue active).
import { DIFFICULTIES, SLOT_DEFS, PART_BLUEPRINTS, SURGERY_STEPS, TABS, INVENTORY_DEFS, ACTIONS, UPGRADES, MISSION_TEMPLATES, APPROACHES, ENDINGS, TUTORIAL_STEPS, RANDOM_EVENTS } from './data.js';
import { EN } from './locales/en.js';

export const LOCALES = [{ id: 'fr', label: 'Français' }, { id: 'en', label: 'English (bêta)' }];
export const LOCALE_KEY = 'lazarus-assembly-locale-v1';

export function readLocale(storage = globalThis.localStorage) {
  try { return storage?.getItem(LOCALE_KEY) === 'en' ? 'en' : 'fr'; } catch { return 'fr'; }
}

export function writeLocale(locale, storage = globalThis.localStorage) {
  try { storage?.setItem(LOCALE_KEY, locale === 'en' ? 'en' : 'fr'); return true; } catch { return false; }
}

const set = (target, pairs) => { for (const [key, value] of pairs) if (value) target[key] = value; };

export function applyContentLocale(locale) {
  if (locale !== 'en') return false;
  for (const d of DIFFICULTIES) { const t = EN.difficulties[d.id]; if (t) set(d, [['title', t[0]], ['description', t[1]]]); }
  for (const s of SLOT_DEFS) { const t = EN.slots[s.id]; if (t) set(s, [['label', t[0]], ['short', t[1]]]); }
  for (const [slot, list] of Object.entries(PART_BLUEPRINTS)) {
    const source = EN.parts[slot] || EN.parts[slot.replace('right', 'left')] || [];
    list.forEach((part, index) => { const t = source[index]; if (t) set(part, [['label', t[0]], ['trait', t[1]], ['description', t[2]]]); });
  }
  for (const s of SURGERY_STEPS) { const t = EN.surgery[s.id]; if (t) set(s, [['title', t[0]], ['short', t[1]], ['description', t[2]]]); }
  for (const tab of TABS) if (EN.tabs[tab.id]) tab.label = EN.tabs[tab.id];
  for (const [key, def] of Object.entries(INVENTORY_DEFS)) if (EN.inventory[key]) def.label = EN.inventory[key];
  for (const action of Object.values(ACTIONS).flat()) { const t = EN.actions[action.id]; if (t) set(action, [['title', t[0]], ['description', t[1]]]); }
  for (const u of UPGRADES) { const t = EN.upgrades[u.id]; if (t) set(u, [['title', t[0]], ['description', t[1]]]); }
  for (const m of MISSION_TEMPLATES) { const t = EN.missions[m.id]; if (t) set(m, [['title', t[0]], ['district', t[1]], ['description', t[2]]]); }
  for (const a of APPROACHES) { const t = EN.approaches[a.id]; if (t) set(a, [['title', t[0]], ['description', t[1]]]); }
  for (const [id, e] of Object.entries(ENDINGS)) { const t = EN.endings[id]; if (t) set(e, [['title', t[0]], ['text', t[1]]]); }
  for (const s of TUTORIAL_STEPS) { const t = EN.tutorial[s.id]; if (t) set(s, [['title', t[0]], ['text', t[1]]]); }
  for (const ev of RANDOM_EVENTS) {
    const t = EN.events[ev.id]; if (!t) continue;
    set(ev, [['title', t[0]], ['body', t[1]]]);
    for (const c of ev.choices) { const ct = t[2]?.[c.id]; if (ct) set(c, [['label', ct[0]], ['text', ct[1]]]); }
  }
  return true;
}
