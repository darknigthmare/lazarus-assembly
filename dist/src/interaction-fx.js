// La trace reprend exclusivement les scores déjà enregistrés par le protocole.
export function lockTrace(scores, total) {
  if (!scores.length) return '';
  const recent = scores.slice(-total).map(score => Math.round(Math.min(100, Math.max(0, score))));
  const bars = Array.from({ length: total }, (_, index) => {
    const score = recent[index];
    if (score === undefined) return '<i></i>';
    const tone = score < 45 ? 'weak' : score >= 80 ? 'precise' : 'stable';
    return `<i class="captured ${tone}" style="--measure:${score}%"></i>`;
  });
  return `<figure class="nex-trace"><figcaption>Derniers verrouillages</figcaption><div class="nex-trace-bars" aria-hidden="true">${bars.join('')}</div><strong>${recent.at(-1)}/100</strong></figure>`;
}

// Une action peut produire du bruit et attirer l’attention pendant le même tour.
export function excursionCues(previous, run, result) {
  if (!previous || !run || !result.ok || result.ended || result.scene) return [];
  const cues = [];
  if (run.noise > previous.noise || run.stats.noisy > previous.noisy) cues.push('noise');
  if (run.alert > previous.alert) cues.push('alert');
  if (result.search) cues.push('search');
  return cues;
}

export function showExcursionCues(root, cues) {
  const targets = {
    noise: '.xmeter.noise',
    alert: '.xmeter.alert, .xmeter.danger',
    search: '.xt.player'
  };
  for (const cue of cues) root.querySelector(targets[cue])?.classList.add('cue-' + cue);
}
