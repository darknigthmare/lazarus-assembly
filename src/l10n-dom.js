// Traduction de l’interface par table de chaînes source → cible, appliquée au DOM rendu.
// Les nombres et les noms propres de la partie sont normalisés en jetons ({n}, {name}…)
// pour qu’une même entrée couvre toutes les valeurs dynamiques.

const SKIP = new Set(['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA']);
const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
const NUMBER = /-?\d+(?:[.,]\d+)?/g;

function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

export function normalizeSource(text, names = {}) {
  let out = String(text);
  const tokens = [];
  const entries = Object.entries(names).filter(([, v]) => v && String(v).length >= 2).sort((a, b) => String(b[1]).length - String(a[1]).length);
  for (const [token, value] of entries) out = out.replace(new RegExp(escapeRegExp(String(value)), 'g'), '{' + token + '}');
  out = out.replace(NUMBER, (m) => { tokens.push(m); return '{n}'; });
  return { key: out, numbers: tokens };
}

// Motifs dont une partie est un code généré (donneurs, sujets).
export const PATTERN_RULES = [
  [/^Profil (NEX-[ABC]) · Donneur ([A-Z]{2}-?\d+)$/, 'Profile $1 · Donor $2'],
  [/^SUJET ([A-Z0-9-]+)$/, 'SUBJECT $1'],
  [/^DONNEUR ([A-Z]{2}-?\d+)$/, 'DONOR $1']
];

// Gabarits dont le cœur est lui-même traduisible (titres d’actions, noms…).
export const COMPOSED_RULES = [
  [/^(.+) terminé\.$/, (x) => x + ' complete.'],
  [/^(.+) terminé · rendement (\d+)% aujourd’hui\.$/, (x) => x + ' complete.'],
  [/^(.+) installé\.$/, (x) => x + ' installed.'],
  [/^S’occuper de (.+)$/, (x) => 'Look after ' + x],
  [/^Donneur identifié : (.+)\.$/, (x) => 'Donor identified: ' + x + '.'],
  [/^Identité : (.+)\.$/, (x) => 'Identity: ' + x + '.'],
  [/^CAMPAGNE ACHEVÉE — (.+)\. Rejouez n’importe quel acte pour changer l’histoire\.$/, (x) => 'CAMPAIGN COMPLETE — ' + x + '. Replay any act to change the story.']
];

export function translateText(text, dict, names = {}, segmented = true) {
  const trimmed = text.trim();
  if (!trimmed || !/[A-Za-zÀ-ÿ]/.test(trimmed)) return null;
  for (const [pattern, replacement] of PATTERN_RULES) if (pattern.test(trimmed)) return text.replace(trimmed, trimmed.replace(pattern, replacement));
  for (const [pattern, build] of COMPOSED_RULES) {
    const m = trimmed.match(pattern);
    if (m) { const inner = translateText(m[1], dict, names) ?? m[1]; return text.replace(trimmed, build(inner)); }
  }
  if (trimmed.startsWith('· ')) { const rest = translateText(trimmed.slice(2), dict, names); if (rest != null) return text.replace(trimmed, '· ' + rest.trim()); }
  if (Object.hasOwn(dict, trimmed)) return text.replace(trimmed, dict[trimmed]);
  const { key, numbers } = normalizeSource(trimmed, names);
  const target = dict[key];
  if (target == null) return segmented ? translateSegmented(text, dict, names) : null;
  let index = 0;
  let result = target.replace(/\{n\}/g, () => numbers[index++] ?? '');
  for (const [token, value] of Object.entries(names)) result = result.split('{' + token + '}').join(String(value ?? ''));
  return text.replace(trimmed, result);
}

const SEPARATORS = [[' — ', ' — '], [' : ', ': '], [' · ', ' · '], [' ; ', '; ']];

function lookup(piece, dict, names) {
  const exact = translateText(piece, dict, names, false);
  if (exact != null) return exact;
  const m = piece.match(/^(.*?)([.!?…]+)$/);
  if (m) { const core = translateText(m[1], dict, names, false); if (core != null) return core + m[2]; }
  return null;
}

// Repli : traduit séparément les segments d’une phrase composée (journal, messages).
export function translateSegmented(text, dict, names = {}) {
  const trimmed = text.trim();
  for (const [sep, target] of SEPARATORS) {
    if (!trimmed.includes(sep)) continue;
    const parts = trimmed.split(sep);
    const out = parts.map((part) => lookup(part, dict, names) ?? translateSegmented(part, dict, names));
    if (out.some((value, index) => value != null && value !== parts[index])) return text.replace(trimmed, out.map((value, index) => value ?? parts[index]).join(target));
  }
  if (trimmed.includes(', ')) {
    const parts = trimmed.split(', ');
    const out = parts.map((part) => lookup(part, dict, names));
    if (out.every((value) => value != null)) return text.replace(trimmed, out.join(', '));
  }
  const sentences = trimmed.split(/(?<=[.!?])\s+/);
  if (sentences.length > 1) {
    const out = sentences.map((part) => lookup(part, dict, names));
    if (out.some((value) => value != null)) return text.replace(trimmed, out.map((value, index) => value ?? sentences[index]).join(' '));
  }
  return null;
}

export function translateTree(root, dict, names = {}, missing = null) {
  if (!root || !dict) return 0;
  let count = 0;
  const walker = root.ownerDocument.createTreeWalker(root, 4 | 1);
  let node = walker.currentNode;
  while (node) {
    if (node.nodeType === 1) {
      if (!SKIP.has(node.tagName)) for (const attr of ATTRS) {
        const value = node.getAttribute?.(attr);
        if (value) { const t = translateText(value, dict, names); if (t != null) { node.setAttribute(attr, t); count += 1; } else if (missing && /[A-Za-zÀ-ÿ]{3}/.test(value)) missing.add(normalizeSource(value.trim(), names).key); }
      }
    } else if (node.nodeType === 3 && !SKIP.has(node.parentNode?.tagName)) {
      const t = translateText(node.nodeValue, dict, names);
      if (t != null) { node.nodeValue = t; count += 1; } else if (missing && /[A-Za-zÀ-ÿ]{3}/.test(node.nodeValue)) missing.add(normalizeSource(node.nodeValue.trim(), names).key);
    }
    node = walker.nextNode();
  }
  return count;
}
