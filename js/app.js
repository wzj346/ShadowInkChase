import {launch} from './game.js'
/* 墨境 · 启动与全局：墨晕转场 / 单 RAF 主循环 / 声音 / 弹走烦恼 */
import { state, commit } from './store.js';
import * as audio from './audio.js';
import { initWorkspace, updateDustUI, toast } from './workspace.js';
import * as scene from './scene.js';

const $ = s => document.querySelector(s);
let spaceActive = false, transitioning = false, transCount = 0;

/* ── 墨晕转场（全屏 2D canvas，噪声毛边） ── */
const inkCv = $('#ink-transition');
const inkCtx = inkCv.getContext('2d');
let trans = null;
const edgeNoise = Array.from({ length: 96 }, (_, i) =>
  Math.sin(i * .7) * .06 + Math.sin(i * 1.9 + 2) * .04 + Math.sin(i * 4.3 + 5) * .025);

function sizeInk() {
  inkCv.width = innerWidth; inkCv.height = innerHeight;
}
function drawInk(progress, cover) {
  const w = inkCv.width, h = inkCv.height;
  inkCtx.clearRect(0, 0, w, h);
  const maxR = Math.hypot(w, h) * .62;
  const r = cover ? maxR * progress : maxR * (1 - progress);
  if (r <= 1) return;
  const cx = w / 2, cy = h / 2;
  inkCtx.beginPath();
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const rr = r * (1 + edgeNoise[i % 96] * (cover ? 1 : 1.6));
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    i ? inkCtx.lineTo(x, y) : inkCtx.moveTo(x, y);
  }
  inkCtx.closePath();
  const grad = inkCtx.createRadialGradient(cx, cy, r * .1, cx, cy, r);
  grad.addColorStop(0, '#1d1b17');
  grad.addColorStop(.8, '#26231e');
  grad.addColorStop(1, '#3a362e');
  inkCtx.fillStyle = grad;
  inkCtx.fill();
}
function inkTransition(midFn) {
  return new Promise(resolve => {
    transitioning = true;
    sizeInk();
    inkCv.classList.add('on');
    const fast = transCount > 0;
    const coverDur = fast ? 380 : 620, revealDur = fast ? 420 : 700;
    const t0 = performance.now();
    let midDone = false;
    trans = {
      tick(now) {
        const el = now - t0;
        if (el < coverDur) {
          drawInk(Math.min(1, el / coverDur), true);
        } else {
          if (!midDone) { midDone = true; midFn(); }
          const rp = Math.min(1, (el - coverDur) / revealDur);
          drawInk(rp, false);
          if (rp >= 1) {
            inkCtx.clearRect(0, 0, inkCv.width, inkCv.height);
            inkCv.classList.remove('on');
            trans = null; transitioning = false; transCount++;
            resolve();
          }
        }
      }
    };
  });
}

/* ── 模式切换 ── */
async function enterSpace() {
  if (transitioning) return;
  audio.unlock(); audio.whoosh();
  await inkTransition(() => {
    $('#workspace').classList.remove('active');
    $('#space').classList.add('active');
    try {
      scene.initScene();
    } catch (error) {
      console.error(error);
      $('#workspace').classList.add('active');
      $('#space').classList.remove('active');
      toast('洞天启动失败，请检查浏览器的 WebGL 支持', { seal: '墨' });
      return;
    }
    spaceActive = true;
    scene.resize();
    updateDustUI();
  });
}
async function backWork() {
  if (transitioning) return;
  scene.suspend();
  audio.whoosh();
  await inkTransition(() => {
    $('#space').classList.remove('active');
    $('#workspace').classList.add('active');
    spaceActive = false;
    updateDustUI();
  });
}

/* ── 声音开关 ── */
const ICON_ON = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>`;
const ICON_OFF = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>`;
function paintSound() {
  const on = state.settings.sound;
  $('#sound-btn').innerHTML = on ? ICON_ON : ICON_OFF;
  $('#sound-btn-space').innerHTML = on ? ICON_ON : ICON_OFF;
  $('#sound-btn').title = $('#sound-btn-space').title = on ? '声音：开（点击静音）' : '声音：关（点击开启）';
}
function toggleSound() {
  commit(s => { s.settings.sound = !s.settings.sound; }, { silent: true });
  audio.setEnabled(state.settings.sound);
  paintSound();
  if (state.settings.sound) audio.plink(2);
}

/* ── 弹走烦恼 ── */
function openWorry() {
  $('#worry-scrim').hidden = false; $('#worry-modal').hidden = false;
  $('#worry-text').value = '';
  setTimeout(() => $('#worry-text').focus(), 40);
}
function closeWorry() { $('#worry-scrim').hidden = true; $('#worry-modal').hidden = true; }

/* ── 主循环 ── */
function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden) return;
  if (trans) trans.tick(now);
  if ((spaceActive || transitioning) && scene.isReady()) scene.update(now);
}

/* ── 启动 ── */
function boot() {
  initWorkspace();
  paintSound();
  audio.setEnabled(state.settings.sound);

  $('#enter-space').onclick = enterSpace;
  $('#back-work').onclick = backWork;
  $('#sound-btn').onclick = toggleSound;
  $('#sound-btn-space').onclick = toggleSound;

  document.addEventListener('open-worry', openWorry);
  $('#worry-cancel').onclick = closeWorry;
  $('#worry-scrim').onclick = closeWorry;
  $('#worry-launch').onclick = () => {
    const text = $('#worry-text').value.trim();
    closeWorry();
    if (!text) { toast('写下一句，再弹走它', { seal: '烦' }); return; }
    if (spaceActive && scene.isReady()) scene.launchWorry();
  };
  $('#worry-text').addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('#worry-launch').click();
    if (e.key === 'Escape') closeWorry();
  });

  $('#scene-canvas').addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('resize', () => { sizeInk(); if (spaceActive) scene.resize(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { if (spaceActive) scene.resize(); }, 200));
  document.addEventListener('pointerdown', () => audio.unlock(), { once: true });

  requestAnimationFrame(loop);
}
boot();
if(location.hash!=='#original'){
 document.body.classList.add('playing-ink')
 $('#workspace').classList.remove('active');$('#space').classList.add('active')
 spaceActive=true
 scene.initScene();scene.resize()
 launch(scene)
}