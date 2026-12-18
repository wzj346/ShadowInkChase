/* 墨境 · 声音：全部 WebAudio 实时合成，零素材。每个声音绑定可见事件。 */

let ctx = null, master = null, ambientNodes = null;
let enabled = true, started = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = enabled ? 0.9 : 0;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export function unlock() {
  if (started) { ensure(); return; }
  if (!ensure()) return;
  started = true;
  startAmbient();
}
export function setEnabled(on) {
  enabled = on;
  if (master) master.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.08);
  if (on && started) unlock();
}
export const isEnabled = () => enabled;

function env(g, t, a, peak, d) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
function osc(type, freq, t, dur, peak, dest, glideTo) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur * 0.85);
  env(g, t, 0.008, peak, dur);
  o.connect(g); g.connect(dest || master);
  o.start(t); o.stop(t + dur + 0.1);
  return o;
}
function noiseBuf() {
  const b = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
let _noise = null;
function noise(t, dur, peak, filterType, freq, q = 1) {
  if (!_noise) _noise = noiseBuf();
  const s = ctx.createBufferSource(); s.buffer = _noise;
  const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); env(g, t, 0.01, peak, dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(t); s.stop(t + dur + 0.1);
}

/* 五声音阶（C 宫）：怎么戳都和谐 */
const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.7, 1318.5];

/* ── 事件音 ── */
export function squeak(step = 0) {           // 戳团子：短促上滑"叽"
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  const base = 620 + Math.min(step, 6) * 90;
  osc('sine', base, t, 0.14, 0.16, null, base * 1.9);
  osc('triangle', base * 2, t, 0.08, 0.05);
}
export function pop() {                       // 墨团摊开 / 分裂："啵"
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  osc('sine', 300, t, 0.12, 0.2, null, 90);
  noise(t, 0.06, 0.08, 'bandpass', 900, 2);
}
export function plink(i = -1) {               // 灵尘 / 连击：钟琴
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  const f = PENTA[((i >= 0 ? i : Math.floor(Math.random() * 5)) % PENTA.length)];
  osc('sine', f, t, 0.7, 0.12);
  osc('sine', f * 2.01, t, 0.35, 0.05);
  osc('sine', f * 3.02, t, 0.16, 0.025);
}
export function bell() {                      // 心亭铃 / 专注完成：FM 钟
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  const car = ctx.createOscillator(), mod = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
  car.frequency.value = 660; mod.frequency.value = 660 * 1.414;
  mg.gain.setValueAtTime(320, t); mg.gain.exponentialRampToValueAtTime(1, t + 1.6);
  mod.connect(mg); mg.connect(car.frequency);
  env(g, t, 0.005, 0.16, 2.2);
  car.connect(g); g.connect(master);
  car.start(t); mod.start(t); car.stop(t + 2.4); mod.stop(t + 2.4);
}
export function thud() {                      // 撞墙 / 落地：软木鱼
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  osc('sine', 180, t, 0.09, 0.14, null, 70);
  noise(t, 0.04, 0.05, 'lowpass', 500);
}
export function paper() {                     // 完成事项 / 翻页：纸触
  if (!ensure() || !enabled) return;
  noise(ctx.currentTime, 0.09, 0.07, 'highpass', 2400, 0.7);
}
export function splash() {                    // 坠入云海 / 弹走烦恼炸开
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  noise(t, 0.35, 0.12, 'bandpass', 1400, 0.8);
  osc('sine', 500, t, 0.25, 0.08, null, 120);
}
export function whoosh() {                    // 转场 / 甩飞
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  noise(t, 0.5, 0.09, 'bandpass', 700, 0.6);
  noise(t + 0.1, 0.4, 0.06, 'lowpass', 300);
}
export function chime() {                     // 抵达心亭：三连钟
  if (!ensure() || !enabled) return;
  [0, 2, 4].forEach((n, i) => setTimeout(() => plink(n), i * 160));
  setTimeout(bell, 520);
}
export function meow() {                      // 墨鲤被逗：软滑音
  if (!ensure() || !enabled) return;
  const t = ctx.currentTime;
  osc('triangle', 440, t, 0.22, 0.1, null, 700);
  osc('sine', 880, t + 0.05, 0.15, 0.04, null, 1200);
}

/* ── 氛围底：极轻的软垫 + 偶发钟琴（旅行青蛙量级） ── */
function startAmbient() {
  if (!ctx || ambientNodes) return;
  const g = ctx.createGain(); g.gain.value = 0.0; g.connect(master);
  g.gain.setTargetAtTime(0.05, ctx.currentTime, 3);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.connect(g);
  const oscs = [130.81, 196.0, 261.63].map((f, i) => {
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.value = f; o.detune.value = (i - 1) * 4;
    const og = ctx.createGain(); og.gain.value = 0.33;
    o.connect(og); og.connect(lp); o.start();
    return o;
  });
  const lfo = ctx.createOscillator(), lg = ctx.createGain();
  lfo.frequency.value = 0.06; lg.gain.value = 0.02;
  lfo.connect(lg); lg.connect(g.gain); lfo.start();
  ambientNodes = { g, oscs, lfo };
  scheduleSparkle();
}
function scheduleSparkle() {
  setTimeout(() => {
    if (enabled && ctx && document.visibilityState === 'visible') {
      const t = ctx.currentTime;
      const f = PENTA[Math.floor(Math.random() * 4)] / 2;
      osc('sine', f, t, 1.4, 0.035);
      osc('sine', f * 2.005, t, 0.7, 0.014);
    }
    scheduleSparkle();
  }, 12000 + Math.random() * 14000);
}