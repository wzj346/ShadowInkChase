/* 墨境 · 数据层：单一状态 + 订阅 + 本地持久化 + 撤销栈 + 灵尘经济 */

const KEY = 'mojing-v1';
const listeners = new Set();
let undoStack = [];

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
export const todayISO = (d = new Date()) => {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return todayISO(d); };

function seed() {
  const t = todayISO();
  const mkTask = (title, project, priority, due, tags, done, subtasks = [], note = '') => ({
    id: uid(), title, project, priority, due, tags, done, note,
    subtasks: subtasks.map(s => ({ id: uid(), title: s[0], done: s[1] })),
    createdAt: Date.now() - Math.random() * 86400000 * 6,
    completedAt: done ? Date.now() - Math.random() * 86400000 * 3 : null,
    pinnedToday: false, order: 0
  });
  const tasks = [
    mkTask('整理本周项目复盘文档', '工作', 2, t, ['复盘'], false, [['汇总各组进度', true], ['提炼三个改进点', false], ['发给团队评审', false]]),
    mkTask('完成水墨 shader 边缘晕染实验', '创作', 2, t, ['墨境', '技术'], false, [['噪声侵蚀 alpha 方案', true], ['对比三种飞白笔触', false]], '远山剪影的毛边决定整幅画的气质，今天必须定稿。'),
    mkTask('给母亲回电话', '日常', 1, t, ['家人'], false),
    mkTask('阅读《造境》第三章并做笔记', '学习', 1, daysAgo(-1), ['阅读'], false, [['读 30 页', false], ['摘录三段', false]]),
    mkTask('修复平板端摇杆漂移问题', '创作', 2, daysAgo(1), ['墨境', 'bug'], false, [], 'touchend 后速度未清零导致'),
    mkTask('采购下周食材与咖啡豆', '日常', 0, daysAgo(-2), ['采购'], false),
    mkTask('准备季度 OKR 对齐会材料', '工作', 1, daysAgo(-3), ['会议'], false, [['数据看板截图', false], ['风险清单', false]]),
    mkTask('晨间拉伸二十分钟', '日常', 0, t, ['健康'], true),
    mkTask('回复合作方邮件', '工作', 1, daysAgo(1), ['沟通'], true),
    mkTask('备份本月手稿到移动硬盘', '创作', 0, daysAgo(2), ['整理'], true),
  ];
  tasks.forEach((x, i) => x.order = i);
  tasks[0].pinnedToday = tasks[1].pinnedToday = tasks[2].pinnedToday = true;

  const notes = [
    {
      id: uid(), title: '墨境 · 造境札记', pinned: true, tags: ['墨境', '设计'],
      body: `# 造境札记\n\n灵质空间不是游戏，是**心境的地形**。\n\n- 观察是常态，化身是兴致\n- 树台有架空栈道，庭院下面还有洞湖\n- 穿过浮岛月门，去看看倒着长的楼阁\n\n> 去看看它们今天在做什么。\n\n相关：[[团子行为谱]] 与 [[水墨渲染管线]]`,
      createdAt: Date.now() - 86400000 * 5, updatedAt: Date.now() - 86400000 * 1
    },
    {
      id: uid(), title: '团子行为谱', pinned: false, tags: ['墨境', '行为'],
      body: `# 团子行为谱\n\n每只团子有性格种子：好奇心 / 活跃度 / 粘人度。\n\n1. 闲逛：抛物线小跳，落地压扁回弹\n2. 叠罗汉：就近结伴，塔身摇晃\n3. 追绣球：一碰就弹走\n4. 打瞌睡：挤在一起眯着眼\n5. 御金时，金片绕着团子飞行\n\n连戳三次会**分裂**——嘿咻的设定。\n\n回到 [[墨境 · 造境札记]]`,
      createdAt: Date.now() - 86400000 * 4, updatedAt: Date.now() - 86400000 * 2
    },
    {
      id: uid(), title: '水墨渲染管线', pinned: false, tags: ['技术', '墨境'],
      body: `# 水墨渲染管线\n\n- 远山：四层脊线剪影，alpha 噪声侵蚀做晕边\n- 浮岛：噪声位移 + toon 墨阶 + fresnel 勾边\n- 云海：fbm 双层流动，指针扰动场\n- 后期：纸纹颗粒 + 暗角，发光体用加色精灵\n\n\`\`\`glsl\nfloat ink = smoothstep(.2, .8, fbm(uv * 3.));\n\`\`\`\n\n详见 [[墨境 · 造境札记]]`,
      createdAt: Date.now() - 86400000 * 3, updatedAt: Date.now() - 86400000 * 1
    },
    {
      id: uid(), title: '读《造境》摘句', pinned: false, tags: ['阅读'],
      body: `# 摘句\n\n> 园不必大，有径则幽；径不必直，有折则深。\n\n> 观者不入画，画自入观者。\n\n第三章讲"活园"，与我们的洞天暗合。`,
      createdAt: Date.now() - 86400000 * 2, updatedAt: Date.now() - 3600000 * 5
    },
  ];

  const habits = [
    { id: uid(), name: '晨间拉伸', createdAt: Date.now() - 86400000 * 80, checks: {} },
    { id: uid(), name: '阅读三十分钟', createdAt: Date.now() - 86400000 * 60, checks: {} },
    { id: uid(), name: '睡前不看屏幕', createdAt: Date.now() - 86400000 * 45, checks: {} },
  ];
  habits.forEach((h, hi) => {
    for (let i = 1; i <= 70 - hi * 12; i++) {
      if (Math.random() < 0.68 + hi * 0.05) h.checks[daysAgo(i)] = true;
    }
    if (hi === 0) h.checks[t] = true;
  });

  const sessions = [];
  for (let d = 6; d >= 0; d--) {
    const n = d === 0 ? 2 : Math.floor(Math.random() * 4) + 1;
    for (let i = 0; i < n; i++) {
      sessions.push({
        id: uid(), taskId: tasks[Math.floor(Math.random() * 5)].id,
        minutes: [15, 25, 25, 50][Math.floor(Math.random() * 4)],
        endedAt: Date.now() - d * 86400000 - Math.random() * 36000000
      });
    }
  }

  const blobs = [];

  return {
    tasks, notes, habits,
    focus: { sessions, preset: 25 },
    dust: 14,
    blobs,
    projects: ['日常', '工作', '学习', '创作'],
    savedViews: [{ id: uid(), name: '本周要事', filter: { status: 'open', priority: 'high', due: 'week' } }],
    settings: { sound: true, quality: 'auto', universe: 'mist', population: 24, skin: 'plain' },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.tasks)) return s;
    }
  } catch (e) { /* 损坏则重播种 */ }
  const s = seed();
  persist(s);
  return s;
}
function persist(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* 存储满时静默 */ } }

export const state = load();

export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function commit(mutator, { silent = false } = {}) {
  mutator(state);
  persist(state);
  if (!silent) listeners.forEach(fn => fn(state));
}
export function notify() { listeners.forEach(fn => fn(state)); }

/* ── 撤销 ── */
export function pushUndo(label, restore) {
  undoStack.push({ label, restore, at: Date.now() });
  if (undoStack.length > 12) undoStack.shift();
}
export function popUndo() {
  const u = undoStack.pop();
  if (u) { u.restore(); persist(state); notify(); }
  return u;
}

/* ── 灵尘 ── */
export function addDust(n, reason) {
  commit(s => { s.dust += n; }, { silent: true });
  document.dispatchEvent(new CustomEvent('dust', { detail: { n, reason } }));
  notify();
}
export function spendDust(n) {
  if (state.dust < n) return false;
  commit(s => { s.dust -= n; });
  return true;
}

/* ── 任务助手 ── */
export const taskById = id => state.tasks.find(t => t.id === id);
export const noteById = id => state.notes.find(n => n.id === id);
export function streakOf(h) {
  let n = 0; const d = new Date();
  if (!h.checks[todayISO(d)]) d.setDate(d.getDate() - 1);
  while (h.checks[todayISO(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `墨境备份-${todayISO()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
export function importJSON(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      try {
        const s = JSON.parse(r.result);
        if (!s || !Array.isArray(s.tasks) || !Array.isArray(s.notes)) throw new Error('格式不符');
        Object.keys(state).forEach(k => delete state[k]);
        Object.assign(state, s);
        persist(state); notify(); res();
      } catch (e) { rej(e); }
    };
    r.onerror = rej;
    r.readAsText(file);
  });
}