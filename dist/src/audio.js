export class AudioEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.enabled = true;
    this.ambientEnabled = true;
    this.volume = 0.75;
  }

  async init() {
    if (this.context) {
      if (this.context.state === 'suspended') await this.context.resume();
      return this.context;
    }
    const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioContextClass) return null;
    this.context = new AudioContextClass();
    this.master = this.context.createGain();
    this.master.gain.value = this.enabled ? 0.24 * this.volume : 0;
    this.master.connect(this.context.destination);
    this.ambientGain = this.context.createGain();
    this.ambientGain.gain.value = this.ambientEnabled ? 0.055 : 0;
    this.ambientGain.connect(this.master);
    if (this.ambientEnabled) this.startAmbient();
    return this.context;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.master && this.context) {
      this.master.gain.cancelScheduledValues(this.context.currentTime);
      this.master.gain.setTargetAtTime(this.enabled ? 0.24 * this.volume : 0, this.context.currentTime, 0.025);
    }
  }

  setVolume(value) {
    const numeric = Number(value);
    this.volume = Number.isFinite(numeric) ? Math.min(1, Math.max(0, numeric)) : 0.75;
    if (this.master && this.context) {
      this.master.gain.cancelScheduledValues(this.context.currentTime);
      this.master.gain.setTargetAtTime(this.enabled ? 0.24 * this.volume : 0, this.context.currentTime, 0.025);
    }
  }

  async suspend() {
    if (this.context?.state === 'running') await this.context.suspend();
  }

  async resume() {
    if (this.enabled && this.context?.state === 'suspended') await this.context.resume();
  }

  setAmbientEnabled(value) {
    this.ambientEnabled = Boolean(value);
    if (this.ambientGain && this.context) {
      this.ambientGain.gain.setTargetAtTime(this.ambientEnabled ? 0.055 : 0, this.context.currentTime, 0.12);
    }
    if (this.ambientEnabled) this.startAmbient();
    else this.stopAmbient();
  }

  startAmbient() {
    if (!this.context || !this.ambientGain || this.ambientNodes.length || !this.ambientEnabled) return;
    const now = this.context.currentTime;

    const hum = this.context.createOscillator();
    const humGain = this.context.createGain();
    hum.type = 'sine';
    hum.frequency.value = 48;
    humGain.gain.value = 0.4;
    hum.connect(humGain).connect(this.ambientGain);
    hum.start(now);

    const overtone = this.context.createOscillator();
    const overtoneGain = this.context.createGain();
    overtone.type = 'triangle';
    overtone.frequency.value = 96.4;
    overtoneGain.gain.value = 0.12;
    overtone.connect(overtoneGain).connect(this.ambientGain);
    overtone.start(now);

    const lfo = this.context.createOscillator();
    const lfoGain = this.context.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.03;
    lfo.connect(lfoGain).connect(overtoneGain.gain);
    lfo.start(now);

    this.ambientNodes = [hum, overtone, lfo];
  }

  stopAmbient() {
    for (const node of this.ambientNodes) {
      try { node.stop(); } catch { /* already stopped */ }
      try { node.disconnect(); } catch { /* noop */ }
    }
    this.ambientNodes = [];
  }

  tone(frequency = 440, duration = 0.08, options = {}) {
    if (!this.enabled || !this.context || !this.master) return;
    const now = this.context.currentTime;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = options.type || 'sine';
    oscillator.frequency.setValueAtTime(frequency, now);
    if (options.endFrequency) oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, options.endFrequency), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(options.volume || 0.12, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain).connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  click() {
    this.tone(240, 0.045, { type: 'square', volume: 0.045, endFrequency: 180 });
  }

  success() {
    this.tone(330, 0.09, { type: 'sine', volume: 0.09, endFrequency: 520 });
    setTimeout(() => this.tone(660, 0.12, { type: 'triangle', volume: 0.07 }), 75);
  }

  error() {
    this.tone(180, 0.16, { type: 'sawtooth', volume: 0.07, endFrequency: 92 });
  }

  heartbeat() {
    this.tone(68, 0.12, { type: 'sine', volume: 0.16, endFrequency: 54 });
    setTimeout(() => this.tone(58, 0.16, { type: 'sine', volume: 0.13, endFrequency: 46 }), 160);
  }

  warning() {
    this.tone(420, 0.08, { type: 'square', volume: 0.055 });
    setTimeout(() => this.tone(420, 0.08, { type: 'square', volume: 0.055 }), 150);
  }
}
