// Outil de maintenance de la localisation (voir docs/LOCALIZATION.md). Requiert Playwright et le serveur local (npm run dev).

import { readFileSync, writeFileSync } from 'node:fs';
import { normalizeSource } from '../../src/l10n-dom.js';
import { EN } from '../../src/locales/en.js';
const mods = ['explicit','dialogue','barks','identity','cinematics','campaign','twins'];
const SKIPKEYS = new Set(['id','art','sfx','npc','stage','step','choice','act','kicker_']);
const out = new Set(JSON.parse(readFileSync('/tmp/missing.json','utf8')));
const enVals = new Set(); (function w(o){ if (typeof o==='string') enVals.add(o); else if (o&&typeof o==='object') Object.values(o).forEach(w); })(EN);
function walk(o, k) { if (typeof o === 'string') { if (!SKIPKEYS.has(k) && /[a-zà-ÿ]{3}/i.test(o) && /\s/.test(o) || (typeof o==='string' && /^[A-ZÀ-Ý]/.test(o) && o.length>3 && !SKIPKEYS.has(k) && !/^[a-z_]+$/.test(o))) out.add(normalizeSource(o.trim()).key); } else if (Array.isArray(o)) o.forEach(x=>walk(x,k)); else if (o && typeof o==='object') for (const [kk,v] of Object.entries(o)) walk(v,kk); }
for (const m of mods) { const mod = await import('../../src/'+m+'.js'); for (const [k,v] of Object.entries(mod)) if (typeof v !== 'function') walk(v, k); }
const list = [...out].filter(s => !enVals.has(s) && /[A-Za-zÀ-ÿ]{2}/.test(s) && !/^[A-Z_]+$/.test(s)).sort();
writeFileSync('/tmp/keys.json', JSON.stringify(list, null, 1));
console.log(list.length, list.reduce((a,s)=>a+s.split(/\s+/).length,0));