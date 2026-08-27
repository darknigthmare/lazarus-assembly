import { clamp } from './logic.js';

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

const BODY_HITBOXES = Object.freeze([
  ['leftArm', 'Bras gauche', 38.5, 21, 7, 34],
  ['rightArm', 'Bras droit', 54.5, 21, 7, 34],
  ['leftLeg', 'Jambe gauche', 43.2, 52, 6.8, 40],
  ['rightLeg', 'Jambe droite', 50, 52, 6.8, 40],
  ['torso', 'Tronc', 44, 20, 12, 34],
  ['head', 'Bloc cranio-facial', 45.5, 4, 9, 15],
  ['lungs', 'Bloc respiratoire', 45.2, 24, 9.6, 13],
  ['heart', 'Pompe cardiaque', 48, 31, 4, 7],
  ['brain', 'Encéphale', 47.5, 4.5, 5, 6.5]
]);

export function assemblyHotspots(selectedSlot = '') {
  return `<div class="assembly-hotspots" aria-label="Zones du sujet assemblé">${BODY_HITBOXES.map(([slot, label, left, top, width, height]) => `<button type="button" class="body-hotspot ${selectedSlot === slot ? 'is-selected' : ''}" data-slot="${slot}" aria-label="Sélectionner ${escapeHtml(label)}" aria-pressed="${selectedSlot === slot}" style="--left:${left}%;--top:${top}%;--width:${width}%;--height:${height}%"><span>${escapeHtml(label)}</span></button>`).join('')}</div>`;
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
