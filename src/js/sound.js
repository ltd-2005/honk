// The honk: two detuned saws through a nasal band-pass. No audio files.
import { store } from './core.js';
let ac; export let soundOn = store.get('honk-sound', false);
export const setSound = v => { soundOn = v; store.set('honk-sound', v); };
export function honk(p = 1, force = false) {
  if (!soundOn && !force) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    const t = ac.currentTime, g = ac.createGain(), f = ac.createBiquadFilter(), f2 = ac.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 980 * p; f.Q.value = 2.2; f2.type = 'peaking'; f2.frequency.value = 2100; f2.gain.value = 9;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.34, t + .02); g.gain.setValueAtTime(.3, t + .16); g.gain.exponentialRampToValueAtTime(.001, t + .34);
    for (const d of [1, 1.012]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(310 * p * d, t); o.frequency.linearRampToValueAtTime(395 * p * d, t + .05); o.frequency.exponentialRampToValueAtTime(250 * p * d, t + .34); o.connect(f); o.start(t); o.stop(t + .36); }
    f.connect(f2).connect(g).connect(ac.destination);
  } catch { /* audio not allowed */ }
}
