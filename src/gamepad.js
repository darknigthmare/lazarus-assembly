// Prise en charge manette (API Gamepad, disposition standard).
// Croix / stick gauche : déplacer le focus · A : valider · B : retour (Échap)
// LB / RB : onglet précédent / suivant · Start : paramètres · Select : plein écran.

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
const REPEAT_MS = 180;

function visible(el) {
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== 'hidden';
}

function focusables() {
  const dialog = document.querySelector('#modal-root [role="dialog"]');
  const scope = dialog || document.querySelector('#app');
  return [...(scope?.querySelectorAll(FOCUSABLE) || [])].filter(visible);
}

export function moveFocus(direction) {
  const items = focusables();
  if (!items.length) return;
  const index = items.indexOf(document.activeElement);
  const next = index < 0 ? 0 : (index + direction + items.length) % items.length;
  items[next].focus();
  items[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function key(name) {
  document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
}

export function initGamepad({ onTab, onSettings, onFullscreen } = {}) {
  if (typeof navigator === 'undefined' || !navigator.getGamepads) return () => {};
  let frame = 0;
  const last = {};
  const pressed = {};
  const press = (id, now, isDown, action, repeat = false) => {
    if (!isDown) { pressed[id] = false; return; }
    if (!pressed[id] || (repeat && now - (last[id] || 0) > REPEAT_MS)) { pressed[id] = true; last[id] = now; action(); }
  };
  const loop = (now) => {
    const pad = [...navigator.getGamepads()].find(Boolean);
    if (pad) {
      const b = (i) => Boolean(pad.buttons[i]?.pressed);
      const ax = pad.axes[0] || 0; const ay = pad.axes[1] || 0;
      press('down', now, b(13) || ay > 0.6 || b(15) || ax > 0.6, () => moveFocus(1), true);
      press('up', now, b(12) || ay < -0.6 || b(14) || ax < -0.6, () => moveFocus(-1), true);
      press('a', now, b(0), () => {
        const el = document.activeElement;
        if (el && el !== document.body && typeof el.click === 'function') el.click();
        else key(' ');
      });
      press('b', now, b(1), () => key('Escape'));
      press('lb', now, b(4), () => onTab?.(-1));
      press('rb', now, b(5), () => onTab?.(1));
      press('start', now, b(9), () => onSettings?.());
      press('select', now, b(8), () => onFullscreen?.());
    }
    frame = requestAnimationFrame(loop);
  };
  const start = () => { if (!frame) frame = requestAnimationFrame(loop); };
  window.addEventListener('gamepadconnected', start);
  if ([...navigator.getGamepads()].some(Boolean)) start();
  return () => { cancelAnimationFrame(frame); frame = 0; window.removeEventListener('gamepadconnected', start); };
}

export function toggleFullscreen() {
  try {
    if (document.fullscreenElement) return document.exitFullscreen?.();
    return document.documentElement.requestFullscreen?.();
  } catch { return undefined; }
}
