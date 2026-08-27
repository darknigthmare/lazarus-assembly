import { behaviorProfile, clamp } from './logic.js';

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function normalizedParts(parts) {
  if (Array.isArray(parts)) return Object.fromEntries(parts.filter(Boolean).map((part) => [part.slotId, part]));
  return parts || {};
}

function partTone(part, fallback = '#6f7774') {
  return part?.tone || fallback;
}

function partClass(part, selected, organ = false) {
  return ['body-module', part ? 'is-filled' : 'is-empty', selected ? 'is-selected' : '', organ ? 'is-organ' : ''].filter(Boolean).join(' ');
}

export function assemblyFigure(parts = {}, selectedSlot = '') {
  const p = normalizedParts(parts);
  const stitches = `
    <g class="stitches" aria-hidden="true">
      <path d="M92 151l12 5m-11 5l12 5m-8 105l12 3m-10 7l12 3m65-133l-12 5m11 5l-12 5m8 105l-12 3m10 7l-12 3" />
      <path d="M119 198l5 9m5-9l5 9m5-9l5 9m5-9l5 9" />
    </g>`;

  return `
    <svg class="assembly-figure" viewBox="0 0 260 430" role="img" aria-label="Silhouette modulaire du sujet">
      <defs>
        <filter id="bodyGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <linearGradient id="tableSteel" x1="0" x2="1"><stop offset="0" stop-color="#273033"/><stop offset=".5" stop-color="#111718"/><stop offset="1" stop-color="#323a3c"/></linearGradient>
      </defs>
      <ellipse class="body-shadow" cx="130" cy="399" rx="93" ry="18" />
      <rect class="assembly-table" x="21" y="385" width="218" height="18" rx="5" fill="url(#tableSteel)"/>
      <g class="human-frame">
        <path data-slot="leftLeg" class="${partClass(p.leftLeg, selectedSlot === 'leftLeg')}" style="--part-tone:${partTone(p.leftLeg)}" d="M88 246c-5 40-9 86-8 128 1 13 19 15 24 2l18-128z" />
        <path data-slot="rightLeg" class="${partClass(p.rightLeg, selectedSlot === 'rightLeg')}" style="--part-tone:${partTone(p.rightLeg)}" d="M138 248l18 128c5 13 23 11 24-2 1-42-3-88-8-128z" />
        <path data-slot="leftArm" class="${partClass(p.leftArm, selectedSlot === 'leftArm')}" style="--part-tone:${partTone(p.leftArm)}" d="M79 136c-17 12-29 34-34 61l-9 73c-1 13 15 18 22 7l22-64 22-48z" />
        <path data-slot="rightArm" class="${partClass(p.rightArm, selectedSlot === 'rightArm')}" style="--part-tone:${partTone(p.rightArm)}" d="M181 136c17 12 29 34 34 61l9 73c1 13-15 18-22 7l-22-64-22-48z" />
        <path data-slot="torso" class="${partClass(p.torso, selectedSlot === 'torso')}" style="--part-tone:${partTone(p.torso)}" d="M94 124c19-10 53-10 72 0 12 24 17 68 10 123-22 14-70 14-92 0-7-55-2-99 10-123z" />
        <path data-slot="head" class="${partClass(p.head, selectedSlot === 'head')}" style="--part-tone:${partTone(p.head)}" d="M99 52c4-27 19-40 31-40s27 13 31 40l-5 50c-11 14-41 14-52 0z" />
        <path data-slot="brain" class="${partClass(p.brain, selectedSlot === 'brain', true)}" style="--part-tone:${partTone(p.brain, '#887a74')}" d="M108 45c2-15 11-23 22-23 13 0 22 10 22 26-4 9-12 14-22 14-11 0-18-5-22-17z" />
        <path data-slot="lungs" class="${partClass(p.lungs, selectedSlot === 'lungs', true)}" style="--part-tone:${partTone(p.lungs, '#805b5e')}" d="M105 145c-11 8-14 31-8 49 7 11 18 8 24-2l2-49c-7-3-12-2-18 2zm50 0c11 8 14 31 8 49-7 11-18 8-24-2l-2-49c7-3 12-2 18 2z" />
        <path data-slot="heart" class="${partClass(p.heart, selectedSlot === 'heart', true)}" style="--part-tone:${partTone(p.heart, '#714348')}" d="M130 171c-11-15-28 1-19 14l19 24 19-24c9-13-8-29-19-14z" filter="url(#bodyGlow)" />
        ${stitches}
        <g class="face-detail" aria-hidden="true"><circle cx="118" cy="69" r="3"/><circle cx="142" cy="69" r="3"/><path d="M119 89q11 5 22 0"/></g>
      </g>
      <g class="body-guides" aria-hidden="true"><path d="M130 108v23M85 247h90M102 124l-15 7M158 124l15 7"/></g>
    </svg>`;
}

function moodFace(profile) {
  const faces = {
    volatile: { eyes: 'M105 110l12 5m38-5l-12 5', mouth: 'M116 143q14-11 28 0' },
    social: { eyes: 'M106 111q6-5 12 0m25 0q6-5 12 0', mouth: 'M115 137q15 13 30 0' },
    watchful: { eyes: 'M105 112h14m24 0h14', mouth: 'M117 141h27' },
    conditioned: { eyes: 'M106 112h12m26 0h12', mouth: 'M119 140h22' },
    fearful: { eyes: 'M106 111q6 5 12 0m25 0q6 5 12 0', mouth: 'M119 145q11-9 22 0' },
    defensive: { eyes: 'M105 109l13 4m39-4l-13 4', mouth: 'M117 143q14-8 28 0' },
    attached: { eyes: 'M106 111q6-4 12 0m25 0q6-4 12 0', mouth: 'M117 138q13 10 26 0' },
    learning: { eyes: 'M106 111h12m26 0h12', mouth: 'M120 140q10 4 20 0' },
    awakening: { eyes: 'M106 113h12m26 0h12', mouth: 'M121 141h18' }
  };
  return faces[profile.id] || faces.awakening;
}

export function labScene(state) {
  const creature = state?.creature;
  if (!creature) return '<div class="lab-scene empty-lab">Aucun signal biologique.</div>';
  const profile = behaviorProfile(creature);
  const face = moodFace(profile);
  const standing = creature.attributes.mobility >= 22 && creature.needs.fatigue < 86;
  const critical = creature.needs.tissue < 30 || creature.needs.infection > 70;
  const energy = clamp(state.power || 0);
  const pulseSpeed = clamp(2.2 - creature.needs.stress / 90, 0.7, 2.2);
  const parts = normalizedParts(creature.parts);
  const torsoTone = partTone(parts.torso, '#81716a');
  const headTone = partTone(parts.head, '#8e776d');
  const armTone = partTone(parts.leftArm, '#806f68');
  const legTone = partTone(parts.leftLeg, '#746963');

  const body = standing
    ? `<g class="lab-creature standing ${critical ? 'critical' : ''}" style="--pulse-speed:${pulseSpeed}s">
        <ellipse class="floor-shadow" cx="132" cy="330" rx="54" ry="12"/>
        <path class="limb leg" style="--tone:${legTone}" d="M112 243l-12 80q5 10 18 1l16-79z"/>
        <path class="limb leg" style="--tone:${partTone(parts.rightLeg, legTone)}" d="M142 245l15 79q13 9 18-1l-13-80z"/>
        <path class="limb arm" style="--tone:${armTone}" d="M105 163q-25 19-31 68l8 42q8 7 15-2l5-42 18-47z"/>
        <path class="limb arm" style="--tone:${partTone(parts.rightArm, armTone)}" d="M159 163q25 19 31 68l-8 42q-8 7-15-2l-5-42-18-47z"/>
        <path class="torso" style="--tone:${torsoTone}" d="M108 151q24-14 48 0 14 46 6 96-31 15-61 0-8-50 7-96z"/>
        <path class="head" style="--tone:${headTone}" d="M104 83q6-36 28-36t28 36l-5 59q-23 17-46 0z"/>
        <g class="lab-face"><path d="${face.eyes}"/><path d="${face.mouth}"/></g>
        <path class="seam" d="M104 166q28 11 56 0M108 239q25 10 51 0M111 94q21 6 43 0"/>
        <path class="chest-pulse" d="M132 171c-12-15-27 2-18 14l18 22 18-22c9-12-6-29-18-14z"/>
      </g>`
    : `<g class="lab-creature recumbent ${critical ? 'critical' : ''}" style="--pulse-speed:${pulseSpeed}s" transform="translate(12 108) rotate(-3 140 150)">
        <ellipse class="floor-shadow" cx="153" cy="224" rx="105" ry="13"/>
        <rect class="gurney" x="38" y="190" width="228" height="28" rx="8"/>
        <path class="limb leg" style="--tone:${legTone}" d="M164 161l73 15q12 9 2 18l-85-8z"/>
        <path class="limb leg" style="--tone:${partTone(parts.rightLeg, legTone)}" d="M163 177l77 20q11 10 0 18l-90-12z"/>
        <path class="limb arm" style="--tone:${armTone}" d="M101 143L45 173q-12 2-12-10l57-41z"/>
        <path class="limb arm" style="--tone:${partTone(parts.rightArm, armTone)}" d="M114 176l-58 28q-12 0-10-12l59-37z"/>
        <path class="torso" style="--tone:${torsoTone}" d="M92 119q38-15 80 10l-6 69q-43 13-83-6z"/>
        <path class="head" style="--tone:${headTone}" d="M34 112q6-34 29-34 31 3 39 43l-16 55q-34 9-53-16z"/>
        <g class="lab-face" transform="translate(-67 9)"><path d="${face.eyes}"/><path d="${face.mouth}"/></g>
        <path class="seam" d="M90 130q38 10 76 8M88 185q38 11 77 2M42 124q25 4 49-6"/>
        <path class="chest-pulse" d="M130 141c-11-14-25 2-17 13l17 20 17-20c8-11-6-27-17-13z"/>
      </g>`;

  return `
    <svg class="lab-scene" viewBox="0 0 520 360" role="img" aria-label="${escapeHtml(creature.name)} dans le laboratoire">
      <defs>
        <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141d1f"/><stop offset="1" stop-color="#080c0d"/></linearGradient>
        <radialGradient id="lampCone"><stop offset="0" stop-color="rgba(226,235,211,.32)"/><stop offset="1" stop-color="rgba(226,235,211,0)"/></radialGradient>
        <filter id="softGlow"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect class="lab-procedural-backdrop" width="520" height="360" fill="url(#labWall)"/>
      <path class="wall-grid" d="M0 58h520M0 116h520M0 174h520M0 232h520M0 290h520M65 0v360M130 0v360M195 0v360M260 0v360M325 0v360M390 0v360M455 0v360"/>
      <path class="pipe" d="M24 0v101h55v55M46 0v79h54v77M467 0v114h-51v48"/>
      <g class="cabinet"><rect x="376" y="106" width="113" height="190" rx="4"/><path d="M386 144h93M386 192h93M386 240h93"/><circle cx="464" cy="125" r="4"/></g>
      <g class="monitor"><rect x="21" y="181" width="100" height="72" rx="4"/><path d="M29 219h14l7-15 11 31 10-18h11l6-9 8 11h16"/><text x="30" y="198">NEX BIO-SIGNAL</text><text x="31" y="245">PWR ${Math.round(energy)}%</text></g>
      <ellipse class="lamp-light" cx="250" cy="95" rx="170" ry="130" fill="url(#lampCone)"/>
      <g class="lamp"><path d="M257 0v31"/><path d="M213 48q44-34 88 0l-15 21h-58z"/><circle cx="257" cy="66" r="9"/></g>
      ${body}
      <g class="scene-label"><rect x="18" y="316" width="198" height="28" rx="3"/><text x="29" y="334">ÉTAT // ${escapeHtml(profile.title.toUpperCase())}</text></g>
      <g class="energy-meter"><rect x="444" y="316" width="58" height="8" rx="4"/><rect x="444" y="316" width="${58 * energy / 100}" height="8" rx="4"/></g>
    </svg>`;
}

export function radarChart(attributes = {}, size = 260) {
  const entries = [
    ['strength', 'FOR'], ['mobility', 'MOB'], ['cognition', 'COG'], ['perception', 'PER'], ['obedience', 'OBÉ'], ['empathy', 'EMP']
  ];
  const center = size / 2;
  const radius = size * 0.33;
  const point = (index, value = 100) => {
    const angle = -Math.PI / 2 + index * (Math.PI * 2 / entries.length);
    const r = radius * clamp(value) / 100;
    return [center + Math.cos(angle) * r, center + Math.sin(angle) * r];
  };
  const rings = [25, 50, 75, 100].map((value) => `<polygon points="${entries.map((_, index) => point(index, value).join(',')).join(' ')}"/>`).join('');
  const axes = entries.map((_, index) => { const [x, y] = point(index, 100); return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}"/>`; }).join('');
  const valuePolygon = entries.map(([key], index) => point(index, attributes[key] || 0).join(',')).join(' ');
  const labels = entries.map(([, label], index) => {
    const [x, y] = point(index, 119);
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${label}</text>`;
  }).join('');
  return `<svg class="radar-chart" viewBox="0 0 ${size} ${size}" role="img" aria-label="Profil d’aptitudes"><g class="radar-rings">${rings}${axes}</g><polygon class="radar-values" points="${valuePolygon}"/>${labels}</svg>`;
}

export function compatibilityRing(score, label = 'Compatibilité') {
  const value = clamp(score);
  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * value / 100;
  return `<svg class="compatibility-ring" viewBox="0 0 120 120" role="img" aria-label="${escapeHtml(label)} ${Math.round(value)} pour cent"><circle class="ring-bg" cx="60" cy="60" r="${radius}"/><circle class="ring-value" cx="60" cy="60" r="${radius}" stroke-dasharray="${dash} ${circumference - dash}" transform="rotate(-90 60 60)"/><text class="ring-score" x="60" y="57" text-anchor="middle">${Math.round(value)}%</text><text class="ring-label" x="60" y="75" text-anchor="middle">${escapeHtml(label)}</text></svg>`;
}

export function tinyPulseGraph(seed = 1) {
  const points = [];
  for (let index = 0; index <= 24; index += 1) {
    const base = 20 + Math.sin((index + seed) * 0.72) * 4;
    const spike = index % 6 === 3 ? -12 : index % 6 === 4 ? 10 : 0;
    points.push(`${index * 5},${clamp(base + spike, 2, 38)}`);
  }
  return `<svg class="tiny-pulse" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><polyline points="${points.join(' ')}"/></svg>`;
}
