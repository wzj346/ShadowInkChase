/* 墨境 · 工作台：今日 / 诸事 / 笔墨 / 修行 / 观照 + 抽屉 + 命令面板 + 撤销 */
import {
  state, commit, subscribe, uid, todayISO, addDust, pushUndo, popUndo,
  taskById, noteById, streakOf, exportJSON, importJSON
} from './store.js';
import * as audio from './audio.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PRI = ['寻常', '要事', '紧要'];
const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

let activeView = 'today';
let taskFilter = { q: '', status: 'all', project: 'all', priority: 'all', sort: 'manual' };
let noteQ = '';
let bulkMode = false, bulkSel = new Set();
let taskViewMode = 'list';
let drawerState = null;

/* ───────── 工具 ───────── */
export function toast(msg, opts = {}) {
  const zone = $('#toast-zone');
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="seal-mini">${opts.seal || '印'}</span><span>${esc(msg)}</span>` +
    (opts.undo ? `<button class="undo">撤销</button>` : '');
  zone.appendChild(t);
  const kill = () => { t.classList.add('out'); setTimeout(() => t.remove(), 320); };
  if (opts.undo) t.querySelector('.undo').onclick = () => { popUndo(); kill(); };
  setTimeout(kill, opts.undo ? 5200 : 2600);
}
function dueChip(t) {
  if (!t.due) return '';
  const today = todayISO();
  const md = esc(String(t.due).slice(5).replace('-', '/'));
  if (t.done) return `<span class="chip">${md}</span>`;
  if (t.due < today) return `<span class="chip overdue">逾期 ${md}</span>`;
  if (t.due === today) return `<span class="chip due-today">今日</span>`;
  const d = new Date(t.due + 'T00:00:00');
  const diff = Math.round((d - new Date(today + 'T00:00:00')) / 86400000);
  if (diff === 1) return `<span class="chip">明日</span>`;
  if (diff < 7) return `<span class="chip">周${WEEK[d.getDay()]}</span>`;
  return `<span class="chip">${md}</span>`;
}
const subProgress = t => t.subtasks.length ? `${t.subtasks.filter(s => s.done).length}/${t.subtasks.length}` : '';

/* ───────── 视图切换 ───────── */
export function switchView(name) {
  activeView = name;
  document.querySelectorAll('.rail-item').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  renderActive();
  $('#main').scrollTop = 0;
}
export function renderActive(force = false) {
  const ae = document.activeElement;
  if (!force && ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && ae.closest('#main,#drawer')) return;
  ({ today: renderToday, tasks: renderTasks, notes: renderNotes, habits: renderHabits, stats: renderStats })[activeView]();
}
export const getActiveView = () => activeView;

/* ───────── 今日 ───────── */
const POEMS = [
  ['行到水穷处，坐看云起时。', '王维 · 终南别业'],
  ['人闲桂花落，夜静春山空。', '王维 · 鸟鸣涧'],
  ['采菊东篱下，悠然见南山。', '陶渊明 · 饮酒'],
  ['小舟从此逝，江海寄余生。', '苏轼 · 临江仙'],
  ['晚来天欲雪，能饮一杯无。', '白居易 · 问刘十九'],
  ['松风吹解带，山月照弹琴。', '王维 · 酬张少府'],
  ['掬水月在手，弄花香满衣。', '于良史 · 春山夜月'],
];
function renderToday() {
  const t = todayISO();
  const poem = POEMS[Math.floor(Date.now() / 86400000) % POEMS.length];
  const todayTasks = state.tasks.filter(x => !x.done && (x.due === t || x.pinnedToday))
    .sort((a, b) => (b.priority - a.priority) || a.order - b.order);
  const doneToday = state.tasks.filter(x => x.done && x.completedAt && todayISO(new Date(x.completedAt)) === t).length;
  const weekMin = state.focus.sessions.filter(s => s.endedAt > Date.now() - 7 * 86400000).reduce((a, s) => a + s.minutes, 0);
  const bestStreak = Math.max(0, ...state.habits.map(streakOf));
  const openTasks = state.tasks.filter(x => !x.done).sort((a, b) => b.priority - a.priority).slice(0, 12);

  $('#view-today').innerHTML = `
    <div class="view-head"><h2>今日</h2><span class="sub">${t.replace(/-/g, ' / ')} · 周${WEEK[new Date().getDay()]}</span>
      <span class="spacer"></span><button class="btn small" data-act="goto-tasks">诸事全景 →</button></div>
    <div class="brush-divider"></div>
    <div class="today-grid">
      <div class="today-col">
        <div class="card poem-card"><span class="vert">心远地自偏</span>
          <div class="verse">${poem[0]}</div><div class="src">—— ${poem[1]}</div></div>
        <div class="card focus-card">
          <div class="card-h" style="justify-content:center;padding-top:4px"><span class="dot"></span>专注 · 圆相</div>
          <div class="enso-wrap">
            <svg viewBox="0 0 190 190">
              <circle class="enso-track" cx="95" cy="95" r="82"/>
              <circle id="enso-prog" class="enso-prog" cx="95" cy="95" r="82" stroke-dasharray="515.2" stroke-dashoffset="515.2"/>
            </svg>
            <div class="enso-center"><div class="enso-time" id="enso-time">${String(focus.preset).padStart(2, '0')}:00</div>
              <div class="enso-state" id="enso-state">未 启</div></div>
          </div>
          <div class="focus-presets">${[15, 25, 50].map(m => `<button class="preset ${focus.preset === m ? 'active' : ''}" data-preset="${m}">${m} 分</button>`).join('')}</div>
          <div class="focus-controls">
            <button class="btn cinnabar" id="focus-toggle">${focus.running ? '暂停' : (focus.left < focus.total ? '继续' : '开始专注')}</button>
            <button class="btn ghost" id="focus-reset">重置</button>
          </div>
          <select class="focus-task" id="focus-task">
            <option value="">不绑定事项</option>
            ${openTasks.map(x => `<option value="${x.id}" ${focus.taskId === x.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}
          </select>
        </div>
        <div class="stat-row">
          <div class="stat-tile c1"><b>${doneToday}</b><span>今日已成</span></div>
          <div class="stat-tile c2"><b>${weekMin}</b><span>本周专注·分</span></div>
          <div class="stat-tile c3"><b>${bestStreak}</b><span>最长相续</span></div>
        </div>
      </div>
      <div class="today-col">
        <div class="card">
          <div class="card-h"><span class="dot"></span>今日要事<span class="more">${todayTasks.length} 件</span></div>
          <div id="today-list">${todayTasks.length ? todayTasks.map(taskRow).join('') :
            `<div class="empty"><span class="brush">闲</span>今日无事挂心头，去灵质空间看看团子吧</div>`}</div>
          <div class="task-add"><input id="today-add" type="text" placeholder="＋ 落笔一件事，回车即成（默认今日）" maxlength="80"></div>
        </div>
        <div class="card">
          <div class="card-h"><span class="dot" style="background:var(--bamboo)"></span>今日修行
            <button class="more" data-act="goto-habits">全部 →</button></div>
          <div style="padding:2px 18px 16px">
            ${state.habits.map(h => {
              const done = !!h.checks[t];
              return `<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px dashed rgba(201,194,174,.45)">
                <button class="habit-check ${done ? 'done' : ''}" data-habit="${h.id}" style="width:36px;height:36px;font-size:15px">${done ? '成' : '修'}</button>
                <span style="flex:1;font-size:14px;${done ? 'color:var(--ink-4)' : ''}">${esc(h.name)}</span>
                <span class="streak">${streakOf(h)} 天</span></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>`;
  updateEnso();
}

/* ───────── 任务行 ───────── */
function taskRow(t) {
  return `<div class="task-row ${t.done ? 'done' : ''}" data-id="${t.id}">
    ${bulkMode ? `<input type="checkbox" class="bulk-check" data-bulk="${t.id}" ${bulkSel.has(t.id) ? 'checked' : ''}>` : ''}
    <button class="task-check ${t.done ? 'done' : ''}" data-check="${t.id}" aria-label="完成">
      <svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
    <div class="task-main" data-open="${t.id}">
      <span class="task-title">${esc(t.title)}</span>
      <div class="task-meta">
        <span class="pri-dot p${t.priority}" title="${PRI[t.priority]}"></span>
        <span class="chip proj">${esc(t.project)}</span>
        ${dueChip(t)}
        ${t.tags.map(g => `<span class="chip tag">${esc(g)}</span>`).join('')}
        ${subProgress(t) ? `<span class="chip">子事 ${subProgress(t)}</span>` : ''}
      </div>
    </div>
    <div class="task-side">
      <button class="row-act" data-pin="${t.id}" title="${t.pinnedToday ? '移出今日' : '钉入今日'}">${t.pinnedToday ? '◉' : '○'}</button>
      <button class="row-act" data-del="${t.id}" title="删除">✕</button>
    </div>
  </div>`;
}
function filteredTasks() {
  let list = [...state.tasks];
  const f = taskFilter, t = todayISO();
  if (f.q) { const q = f.q.toLowerCase(); list = list.filter(x => (x.title + x.note + x.tags.join('') + x.project).toLowerCase().includes(q)); }
  if (f.status === 'open') list = list.filter(x => !x.done);
  if (f.status === 'done') list = list.filter(x => x.done);
  if (f.project !== 'all') list = list.filter(x => x.project === f.project);
  if (f.priority === 'high') list = list.filter(x => x.priority >= 1);
  if (f.priority === 'top') list = list.filter(x => x.priority === 2);
  if (f.due === 'week') { const end = todayISO(new Date(Date.now() + 7 * 86400000)); list = list.filter(x => x.due && x.due <= end); }
  if (f.due === 'today') list = list.filter(x => x.due === t);
  if (f.sort === 'due') list.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
  else if (f.sort === 'priority') list.sort((a, b) => b.priority - a.priority);
  else if (f.sort === 'created') list.sort((a, b) => b.createdAt - a.createdAt);
  else list.sort((a, b) => a.order - b.order);
  return list;
}

/* ───────── 诸事 ───────── */
function renderTasks() {
  const list = filteredTasks();
  const f = taskFilter;
  $('#view-tasks').innerHTML = `
    <div class="view-head"><h2>诸事</h2><span class="sub">${state.tasks.filter(x => !x.done).length} 件未了 · ${state.tasks.filter(x => x.done).length} 件已成</span>
      <span class="spacer"></span>
      <button class="btn small ${bulkMode ? 'cinnabar' : ''}" data-act="bulk-toggle">${bulkMode ? '退出批量' : '批量'}</button>
      <button class="btn small cinnabar" data-act="new-task">＋ 新建</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar">
      <div class="search"><svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="task-q" type="text" placeholder="搜索诸事…" value="${esc(f.q)}"></div>
      <div class="seg">
        <button data-status="all" class="${f.status === 'all' ? 'active' : ''}">全部</button>
        <button data-status="open" class="${f.status === 'open' ? 'active' : ''}">未了</button>
        <button data-status="done" class="${f.status === 'done' ? 'active' : ''}">已成</button>
      </div>
      <select class="filter" id="f-project"><option value="all">全部项目</option>
        ${state.projects.map(p => `<option ${f.project === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select>
      <select class="filter" id="f-priority">
        <option value="all" ${f.priority === 'all' ? 'selected' : ''}>全部轻重</option>
        <option value="high" ${f.priority === 'high' ? 'selected' : ''}>要事以上</option>
        <option value="top" ${f.priority === 'top' ? 'selected' : ''}>紧要</option></select>
      <select class="filter" id="f-sort">
        <option value="manual" ${f.sort === 'manual' ? 'selected' : ''}>手排</option>
        <option value="due" ${f.sort === 'due' ? 'selected' : ''}>按截止</option>
        <option value="priority" ${f.sort === 'priority' ? 'selected' : ''}>按轻重</option>
        <option value="created" ${f.sort === 'created' ? 'selected' : ''}>按新近</option></select>
      <select class="filter" id="f-views">
        <option value="">常用视图…</option>
        ${state.savedViews.map(v => `<option value="${v.id}">${esc(v.name)}</option>`).join('')}
        <option value="__save">＋ 保存当前筛选</option></select>
      <div class="seg" style="margin-left:auto">
        <button data-vm="list" class="${taskViewMode === 'list' ? 'active' : ''}">列表</button>
        <button data-vm="kanban" class="${taskViewMode === 'kanban' ? 'active' : ''}">看板</button></div>
    </div>
    ${bulkMode && bulkSel.size ? `<div class="bulk-bar"><span>已选 ${bulkSel.size} 件</span>
      <button class="btn" data-bulk-act="done">批量完成</button>
      <button class="btn danger" data-bulk-act="del">批量删除</button>
      <button class="btn" data-bulk-act="clear" style="margin-left:auto">取消选择</button></div>` : ''}
    ${taskViewMode === 'list' ? `
      <div class="card"><div id="task-list">
        ${list.length ? list.map(taskRow).join('') : `<div class="empty"><span class="brush">空</span>此处无一事，落笔生花</div>`}
      </div>
      <div class="task-add"><input id="task-add" type="text" placeholder="＋ 落笔一件事，回车即成" maxlength="80"></div></div>`
    : kanbanHTML(list)}`;
  if (taskViewMode === 'list') makeSortable($('#task-list'), '.task-row', ids => {
    commit(s => ids.forEach((id, i) => { const t = s.tasks.find(x => x.id === id); if (t) t.order = i; }));
  });
  else makeKanbanDrag();
}
function kanbanHTML(list) {
  const cols = [
    { key: 'todo', name: '待办', items: list.filter(x => !x.done && !x.pinnedToday) },
    { key: 'doing', name: '在做', items: list.filter(x => !x.done && x.pinnedToday) },
    { key: 'done', name: '已成', items: list.filter(x => x.done) },
  ];
  return `<div class="kanban">${cols.map(c => `
    <div class="kan-col" data-col="${c.key}"><h4>${c.name} <b>${c.items.length}</b></h4>
      ${c.items.map(t => `<div class="kan-card ${t.done ? 'done' : ''}" data-id="${t.id}">
        <div class="t">${esc(t.title)}</div>
        <div class="task-meta"><span class="pri-dot p${t.priority}"></span><span class="chip proj">${esc(t.project)}</span>${dueChip(t)}</div>
      </div>`).join('') || '<div class="empty" style="padding:18px 6px;font-size:11px">虚位以待</div>'}
    </div>`).join('')}</div>`;
}

/* ───────── 笔墨 ───────── */
function renderNotes() {
  let list = [...state.notes].sort((a, b) => (b.pinned - a.pinned) || b.updatedAt - a.updatedAt);
  if (noteQ) { const q = noteQ.toLowerCase(); list = list.filter(n => (n.title + n.body + n.tags.join('')).toLowerCase().includes(q)); }
  $('#view-notes').innerHTML = `
    <div class="view-head"><h2>笔墨</h2><span class="sub">${state.notes.length} 篇 · 双链交织</span>
      <span class="spacer"></span><button class="btn small cinnabar" data-act="new-note">＋ 新篇</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar"><div class="search" style="flex:0 1 300px">
      <svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="note-q" type="text" placeholder="全文搜索笔墨…" value="${esc(noteQ)}"></div></div>
    <div class="notes-grid">${list.map(n => `
      <div class="note-card ${n.pinned ? 'pinned' : ''}" data-note="${n.id}">
        <h3>${esc(n.title)}</h3>
        <div class="excerpt">${esc(n.body.replace(/[#>*`\[\]-]/g, '').slice(0, 120))}</div>
        <div class="foot">${n.tags.map(g => `<span class="chip tag">${esc(g)}</span>`).join('')}
          <span class="date">${new Date(n.updatedAt).toLocaleDateString('zh-CN')}</span></div>
      </div>`).join('') || `<div class="empty" style="grid-column:1/-1"><span class="brush">白</span>纸上无一字，静候第一笔</div>`}
    </div>`;
}

/* ───────── 修行 ───────── */
function renderHabits() {
  const t = todayISO();
  $('#view-habits').innerHTML = `
    <div class="view-head"><h2>修行</h2><span class="sub">日拱一卒，功不唐捐</span></div>
    <div class="brush-divider"></div>
    ${state.habits.map(h => {
      const done = !!h.checks[t];
      const days = []; const start = new Date(); start.setDate(start.getDate() - 181);
      const dow = (start.getDay() + 6) % 7; start.setDate(start.getDate() - dow);
      for (let d = new Date(start); d <= new Date(); d.setDate(d.getDate() + 1)) days.push(todayISO(d));
      const checks = Object.keys(h.checks).length;
      return `<div class="card habit-card">
        <div class="habit-head"><h3>${esc(h.name)}</h3><span class="streak">相续 ${streakOf(h)} 天</span>
          <span class="chip">累计 ${checks} 日</span>
          <button class="row-act" style="opacity:1" data-habit-edit="${h.id}" title="改名">✎</button>
          <button class="row-act" style="opacity:1" data-habit-del="${h.id}" title="删除">✕</button>
          <button class="habit-check ${done ? 'done' : ''}" data-habit="${h.id}">${done ? '成' : '修'}</button></div>
        <div class="heatmap">${days.map(d => {
          const on = h.checks[d];
          return `<div class="hm-cell ${on ? 'l4' : ''} ${d === t ? 'today' : ''}" title="${d}${on ? ' · 已修' : ''}"></div>`;
        }).join('')}</div>
        <div class="hm-legend"><span>少</span><div class="hm-cell"></div><div class="hm-cell l1"></div><div class="hm-cell l3"></div><div class="hm-cell l4"></div><span>多</span>
          <span style="margin-left:auto">近半年 · 每格一日</span></div>
      </div>`;
    }).join('')}
    <div class="card" style="padding:14px 18px;display:flex;gap:10px;align-items:center">
      <input id="habit-add" type="text" placeholder="＋ 立一门新修行，回车即立" maxlength="24"
        style="flex:1;border:none;background:none;outline:none;font-size:14px;font-family:var(--serif)">
    </div>`;
}

/* ───────── 观照 ───────── */
function renderStats() {
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const focusByDay = days.map(d => state.focus.sessions.filter(s => todayISO(new Date(s.endedAt)) === todayISO(d)).reduce((a, s) => a + s.minutes, 0));
  const maxF = Math.max(30, ...focusByDay);
  const days14 = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); return d; });
  const doneByDay = days14.map(d => state.tasks.filter(t => t.done && t.completedAt && todayISO(new Date(t.completedAt)) === todayISO(d)).length);
  const maxD = Math.max(3, ...doneByDay);
  const projCount = state.projects.map(p => state.tasks.filter(t => t.project === p).length);
  const projDone = state.projects.map(p => state.tasks.filter(t => t.project === p && t.done).length);
  const projColors = ['var(--dai)', 'var(--cinnabar)', 'var(--gamboge)', 'var(--bamboo)', 'var(--ochre)', 'var(--info)'];
  const totalFocus = state.focus.sessions.reduce((a, s) => a + s.minutes, 0);
  const totalDone = state.tasks.filter(t => t.done).length;

  const W = 460, H = 150, pad = 26;
  const barW = (W - pad * 2) / 7 * 0.52;
  const bars = focusByDay.map((v, i) => {
    const x = pad + (W - pad * 2) / 7 * (i + 0.5) - barW / 2;
    const h = (v / maxF) * (H - 40);
    return `<rect x="${x}" y="${H - 24 - h}" width="${barW}" height="${Math.max(h, 1)}" rx="4" fill="${i === 6 ? 'var(--cinnabar)' : 'var(--dai)'}" opacity="${i === 6 ? 1 : .72}"/>
      <text x="${x + barW / 2}" y="${H - 28 - h}" text-anchor="middle" font-size="10" fill="var(--ink-3)" font-family="var(--sans)">${v || ''}</text>
      <text x="${x + barW / 2}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--ink-4)">周${WEEK[days[i].getDay()]}</text>`;
  }).join('');
  const pts = doneByDay.map((v, i) => `${pad + (W - pad * 2) / 13 * i},${H - 24 - (v / maxD) * (H - 44)}`).join(' ');
  const area = `${pad},${H - 24} ${pts} ${W - pad},${H - 24}`;
  const projMax = Math.max(1, ...projCount);
  const projBars = state.projects.map((p, i) => {
    const y = 16 + i * 34, w = (projCount[i] / projMax) * (W - 150), wd = (projDone[i] / projMax) * (W - 150);
    return `<text x="4" y="${y + 13}" font-size="12" fill="var(--ink-2)">${esc(p)}</text>
      <rect x="70" y="${y}" width="${Math.max(w, 2)}" height="18" rx="5" fill="${projColors[i % 6]}" opacity=".28"/>
      <rect x="70" y="${y}" width="${Math.max(wd, 0)}" height="18" rx="5" fill="${projColors[i % 6]}"/>
      <text x="${76 + Math.max(w, 2)}" y="${y + 13}" font-size="10.5" fill="var(--ink-3)" font-family="var(--sans)">${projDone[i]}/${projCount[i]}</text>`;
  }).join('');

  $('#view-stats').innerHTML = `
    <div class="view-head"><h2>观照</h2><span class="sub">看见自己的节奏</span></div>
    <div class="brush-divider"></div>
    <div class="stat-row" style="margin-bottom:18px">
      <div class="stat-tile c1"><b>${totalDone}</b><span>累计已成</span></div>
      <div class="stat-tile c2"><b>${totalFocus}</b><span>累计专注·分</span></div>
      <div class="stat-tile c3"><b>${state.dust}</b><span>灵尘所积</span></div>
    </div>
    <div class="stats-grid">
      <div class="card chart-card"><h3>本周专注 · 分钟</h3>
        <svg viewBox="0 0 ${W} ${H}">${bars}</svg>
        <div class="chart-legend"><span><i style="background:var(--dai)"></i>往日</span><span><i style="background:var(--cinnabar)"></i>今日</span></div></div>
      <div class="card chart-card"><h3>完成趋势 · 近十四日</h3>
        <svg viewBox="0 0 ${W} ${H}">
          <polygon points="${area}" fill="var(--cinnabar)" opacity=".1"/>
          <polyline points="${pts}" fill="none" stroke="var(--cinnabar)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          ${doneByDay.map((v, i) => `<circle cx="${pad + (W - pad * 2) / 13 * i}" cy="${H - 24 - (v / maxD) * (H - 44)}" r="3" fill="var(--surface)" stroke="var(--cinnabar)" stroke-width="1.8"/>`).join('')}
          <text x="${pad}" y="${H - 6}" font-size="10" fill="var(--ink-4)">${todayISO(days14[0]).slice(5)}</text>
          <text x="${W - pad}" y="${H - 6}" font-size="10" fill="var(--ink-4)" text-anchor="end">${todayISO(days14[13]).slice(5)}</text>
        </svg>
        <div class="chart-legend"><span><i style="background:var(--cinnabar)"></i>每日完成件数</span></div></div>
      <div class="card chart-card"><h3>诸事分布 · 按项目</h3>
        <svg viewBox="0 0 ${W} ${16 + state.projects.length * 34 + 8}">${projBars}</svg>
        <div class="chart-legend">${state.projects.map((p, i) => `<span><i style="background:${projColors[i % 6]}"></i>${esc(p)}</span>`).join('')}<span style="margin-left:auto">实色为已成</span></div></div>
      <div class="card chart-card"><h3>修行相续</h3>
        ${state.habits.map((h, i) => {
          const st = streakOf(h); const checks = Object.keys(h.checks).length;
          const w = Math.min(100, st * 7);
          return `<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
            <span>${esc(h.name)}</span><span style="font-family:var(--sans);color:var(--ink-3)">${st} 天 · 累计 ${checks}</span></div>
            <div style="height:9px;border-radius:6px;background:var(--surface-2);overflow:hidden">
              <div style="height:100%;width:${w}%;border-radius:6px;background:${['var(--bamboo)', 'var(--ochre)', 'var(--dai)'][i % 3]}"></div></div></div>`;
        }).join('') || '<div class="empty">尚未立修行</div>'}
        <div class="chart-legend"><span>条形为当前连续天数（满格 14 天）</span></div></div>
    </div>`;
}

/* ───────── 专注计时 ───────── */
const focus = { preset: state.focus.preset || 25, total: 0, left: 0, running: false, endsAt: 0, taskId: '' };
focus.total = focus.left = focus.preset * 60;
function updateEnso() {
  const time = $('#enso-time'), prog = $('#enso-prog'), st = $('#enso-state');
  if (!time) return;
  const m = Math.floor(focus.left / 60), s = Math.floor(focus.left % 60);
  time.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  const p = 1 - focus.left / focus.total;
  prog.style.strokeDashoffset = String(515.2 * (1 - p));
  prog.classList.toggle('running', focus.running);
  st.textContent = focus.running ? '专 注 中' : (focus.left < focus.total ? '已 暂 停' : '未 启');
  const btn = $('#focus-toggle');
  if (btn) btn.textContent = focus.running ? '暂停' : (focus.left < focus.total ? '继续' : '开始专注');
}
setInterval(() => {
  if (!focus.running) return;
  focus.left = Math.max(0, (focus.endsAt - Date.now()) / 1000);
  updateEnso();
  if (focus.left <= 0) completeFocus();
}, 250);
function completeFocus() {
  focus.running = false;
  commit(s => s.focus.sessions.push({ id: uid(), taskId: focus.taskId || null, minutes: focus.preset, endedAt: Date.now() }));
  addDust(5, '专注圆满');
  audio.bell();
  toast(`专注 ${focus.preset} 分钟圆满 · 灵尘 +5`, { seal: '专' });
  focus.left = focus.total = focus.preset * 60;
  renderActive();
}
function toggleFocus() {
  audio.unlock();
  if (focus.running) { focus.running = false; audio.paper(); }
  else { focus.endsAt = Date.now() + focus.left * 1000; focus.running = true; audio.plink(2); }
  updateEnso();
}

/* ───────── 抽屉 ───────── */
function openDrawer(html, stateObj) {
  drawerState = stateObj;
  $('#drawer').innerHTML = html;
  $('#drawer').hidden = false; $('#drawer-scrim').hidden = false;
}
export function closeDrawer() {
  $('#drawer').hidden = true; $('#drawer-scrim').hidden = true; drawerState = null;
}
function openTaskDrawer(id) {
  const t = taskById(id); if (!t) return;
  openDrawer(`
    <div class="drawer-h"><h3>事之细目</h3><button class="btn ghost small" data-drawer-close>✕ 关闭</button></div>
    <div class="drawer-body">
      <div class="field"><label>事 名</label><input type="text" id="d-title" value="${esc(t.title)}" maxlength="80"></div>
      <div class="field-row">
        <div class="field"><label>项 目</label><select id="d-project">${state.projects.map(p => `<option ${p === t.project ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></div>
        <div class="field"><label>轻 重</label><select id="d-priority">${PRI.map((p, i) => `<option value="${i}" ${i === t.priority ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>截 止</label><input type="date" id="d-due" value="${t.due || ''}"></div>
        <div class="field"><label>标 签（逗号分隔）</label><input type="text" id="d-tags" value="${esc(t.tags.join('，'))}"></div>
      </div>
      <div class="field"><label>备 注</label><textarea id="d-note" rows="3">${esc(t.note)}</textarea></div>
      <div class="field"><label>子 事</label><div id="d-subs">
        ${t.subtasks.map(s => `<div class="subtask ${s.done ? 'done' : ''}" data-sid="${s.id}">
          <button class="task-check ${s.done ? 'done' : ''}" data-subcheck="${s.id}" style="width:20px;height:20px"><svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
          <input type="text" value="${esc(s.title)}" data-subtitle="${s.id}" maxlength="60">
          <button class="del" data-subdel="${s.id}">✕</button></div>`).join('')}
      </div><button class="btn ghost small" id="d-subadd" style="margin-top:8px">＋ 添子事</button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>钉入今日要事</span><button class="switch ${t.pinnedToday ? 'on' : ''}" id="d-pin"></button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>标记已成</span><button class="switch ${t.done ? 'on' : ''}" id="d-done"></button></div>
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-del" style="color:var(--cinnabar)">删除此事</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>收笔</button></div>`,
    { kind: 'task', id });
}
function openNoteDrawer(id) {
  const n = noteById(id); if (!n) return;
  const backlinks = state.notes.filter(x => x.id !== id && x.body.includes(`[[${n.title}]]`));
  openDrawer(`
    <div class="drawer-h"><h3>笔墨</h3>
      <button class="btn ghost small" id="d-pin-note">${n.pinned ? '取消置顶' : '置顶'}</button>
      <button class="btn ghost small" data-drawer-close>✕</button></div>
    <div class="drawer-body">
      <div class="field"><input type="text" id="d-ntitle" value="${esc(n.title)}" maxlength="50" style="font-size:18px;font-weight:600"></div>
      <div class="field"><label>标 签（逗号分隔）</label><input type="text" id="d-ntags" value="${esc(n.tags.join('，'))}"></div>
      <div class="field"><label>正 文 · 支持 Markdown 与 [[双链]]</label>
        <textarea id="d-nbody" rows="12">${esc(n.body)}</textarea></div>
      <div class="seg" style="margin-bottom:12px"><button id="d-edit-tab" class="active">书写</button><button id="d-prev-tab">预览</button></div>
      <div id="d-preview" class="md-preview" hidden></div>
      ${backlinks.length ? `<div class="backlinks"><h4>反链 · 谁引用了此篇</h4>
        ${backlinks.map(b => `<button data-open-note="${b.id}">《${esc(b.title)}》</button>`).join('')}</div>` : ''}
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-ndel" style="color:var(--cinnabar)">删除此篇</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>收笔</button></div>`,
    { kind: 'note', id });
}

/* ───────── Markdown 轻量渲染 ───────── */
function md(src) {
  const lines = esc(src).split('\n');
  let out = '', inCode = false, inList = false, listType = '';
  const inline = s => s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[\[([^\]]+)\]\]/g, '<a class="wikilink" data-wiki="$1">$1</a>');
  const closeList = () => { if (inList) { out += listType === 'ol' ? '</ol>' : '</ul>'; inList = false; } };
  for (const raw of lines) {
    if (raw.startsWith('```')) {
      closeList();
      out += inCode ? '</code></pre>' : '<pre><code>';
      inCode = !inCode; continue;
    }
    if (inCode) { out += raw + '\n'; continue; }
    const h = raw.match(/^(#{1,3})\s+(.*)/);
    if (h) { closeList(); out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; continue; }
    if (/^&gt;\s?/.test(raw)) { closeList(); out += `<blockquote>${inline(raw.replace(/^&gt;\s?/, ''))}</blockquote>`; continue; }
    const todo = raw.match(/^[-*]\s+\[([ x])\]\s+(.*)/);
    if (todo) {
      if (!inList || listType !== 'ul') { closeList(); out += '<ul>'; inList = true; listType = 'ul'; }
      out += `<li class="todo">${todo[1] === 'x' ? '☑' : '☐'} ${inline(todo[2])}</li>`; continue;
    }
    const ul = raw.match(/^[-*]\s+(.*)/);
    if (ul) { if (!inList || listType !== 'ul') { closeList(); out += '<ul>'; inList = true; listType = 'ul'; } out += `<li>${inline(ul[1])}</li>`; continue; }
    const ol = raw.match(/^\d+\.\s+(.*)/);
    if (ol) { if (!inList || listType !== 'ol') { closeList(); out += '<ol>'; inList = true; listType = 'ol'; } out += `<li>${inline(ol[1])}</li>`; continue; }
    closeList();
    if (raw.trim() === '') continue;
    out += `<p>${inline(raw)}</p>`;
  }
  closeList(); if (inCode) out += '</code></pre>';
  return out;
}

/* ───────── 拖拽排序（指针通用，触屏可用） ───────── */
function makeSortable(container, itemSel, onReorder) {
  if (!container) return;
  let drag = null;
  container.addEventListener('pointerdown', e => {
    const item = e.target.closest(itemSel);
    if (!item || e.target.closest('button,input,select,textarea')) return;
    const startX = e.clientX, startY = e.clientY;
    const id = item.dataset.id;
    let ghost = null, target = null, above = true;
    const move = ev => {
      if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 7) {
        ghost = item.cloneNode(true);
        ghost.style.cssText = `position:fixed;z-index:99;pointer-events:none;width:${item.offsetWidth}px;opacity:.85;box-shadow:var(--shadow-2);border-radius:10px;background:var(--surface);transform:rotate(-.6deg)`;
        document.body.appendChild(ghost);
        item.classList.add('dragging');
      }
      if (!ghost) return;
      ghost.style.left = ev.clientX - item.offsetWidth / 2 + 'px';
      ghost.style.top = ev.clientY - 22 + 'px';
      const under = document.elementsFromPoint(ev.clientX, ev.clientY).find(el => el.matches && el.matches(itemSel) && el !== item);
      container.querySelectorAll('.drop-above,.drop-below').forEach(el => el.classList.remove('drop-above', 'drop-below'));
      if (under) {
        const r = under.getBoundingClientRect();
        above = ev.clientY < r.top + r.height / 2;
        under.classList.add(above ? 'drop-above' : 'drop-below');
        target = under;
      } else target = null;
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      if (ghost) {
        ghost.remove(); item.classList.remove('dragging');
        container.querySelectorAll('.drop-above,.drop-below').forEach(el => el.classList.remove('drop-above', 'drop-below'));
        if (target) {
          const ids = [...container.querySelectorAll(itemSel)].map(el => el.dataset.id).filter(x => x !== id);
          const ti = ids.indexOf(target.dataset.id);
          ids.splice(above ? ti : ti + 1, 0, id);
          onReorder(ids);
        }
      }
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  });
}
function makeKanbanDrag() {
  document.querySelectorAll('.kan-card').forEach(card => {
    card.addEventListener('pointerdown', e => {
      if (e.target.closest('button,input')) return;
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, hoverCol = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 7) {
          ghost = card.cloneNode(true);
          ghost.style.cssText = `position:fixed;z-index:99;pointer-events:none;width:${card.offsetWidth}px;opacity:.88;transform:rotate(-1.2deg);box-shadow:var(--shadow-2)`;
          document.body.appendChild(ghost); card.classList.add('dragging');
        }
        if (!ghost) return;
        ghost.style.left = ev.clientX - card.offsetWidth / 2 + 'px';
        ghost.style.top = ev.clientY - 20 + 'px';
        const col = document.elementsFromPoint(ev.clientX, ev.clientY).find(el => el.classList && el.classList.contains('kan-col'));
        document.querySelectorAll('.kan-col').forEach(c => c.classList.toggle('drop-hover', c === col));
        hoverCol = col;
      };
      const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        if (ghost) {
          ghost.remove(); card.classList.remove('dragging');
          document.querySelectorAll('.kan-col').forEach(c => c.classList.remove('drop-hover'));
          if (hoverCol) {
            const id = card.dataset.id, col = hoverCol.dataset.col;
            commit(s => {
              const t = s.tasks.find(x => x.id === id); if (!t) return;
              if (col === 'done' && !t.done) { t.done = true; t.completedAt = Date.now(); addDust(2, '完成事项'); audio.paper(); }
              if (col !== 'done') { t.done = false; t.completedAt = null; t.pinnedToday = col === 'doing'; }
            });
            audio.thud();
          }
        }
      };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
    });
  });
}

/* ───────── 任务操作 ───────── */
function addTask(title, dueToday = false) {
  title = title.trim(); if (!title) return;
  commit(s => s.tasks.unshift({
    id: uid(), title, project: '日常', priority: 0, due: dueToday ? todayISO() : null,
    tags: [], done: false, note: '', subtasks: [], createdAt: Date.now(), completedAt: null,
    pinnedToday: dueToday, order: -Date.now()
  }));
  audio.paper();
}
function toggleTask(id) {
  const t = taskById(id); if (!t) return;
  const toDone = !t.done;
  commit(s => { const x = s.tasks.find(y => y.id === id); x.done = toDone; x.completedAt = toDone ? Date.now() : null; });
  if (toDone) { addDust(2, '完成事项'); audio.plink(Math.floor(Math.random() * 5)); }
  else audio.paper();
}
function deleteTask(id) {
  const t = taskById(id); if (!t) return;
  const idx = state.tasks.indexOf(t);
  pushUndo('删除事项', () => state.tasks.splice(Math.min(idx, state.tasks.length), 0, t));
  commit(s => { s.tasks = s.tasks.filter(x => x.id !== id); });
  audio.pop();
  toast(`已删「${t.title.slice(0, 12)}」`, { undo: true, seal: '删' });
  if (drawerState?.kind === 'task' && drawerState.id === id) closeDrawer();
}

/* ───────── 命令面板 ───────── */
let palSel = 0, palItems = [];
export function openPalette() {
  $('#palette').hidden = false; $('#palette-scrim').hidden = false;
  $('#palette-input').value = '';
  buildPalette('');
  setTimeout(() => $('#palette-input').focus(), 30);
}
function closePalette() { $('#palette').hidden = true; $('#palette-scrim').hidden = true; }
function buildPalette(q) {
  palItems = [];
  const query = q.trim();
  if (query) {
    palItems.push({ kind: 'capture', label: `收集「${query}」入诸事`, hint: '↵ 落笔', run: () => { addTask(query); toast('已收集入诸事', { seal: '收' }); switchView('tasks'); } });
    palItems.push({ kind: 'capture', label: `收集「${query}」为笔墨`, hint: '新篇', run: () => { const id = uid(); commit(s => s.notes.unshift({ id, title: query.slice(0, 30), body: query, tags: ['随记'], pinned: false, createdAt: Date.now(), updatedAt: Date.now() })); switchView('notes'); openNoteDrawer(id); } });
  }
  const cmds = [
    ['前往 · 今日', () => switchView('today')], ['前往 · 诸事', () => switchView('tasks')],
    ['前往 · 笔墨', () => switchView('notes')], ['前往 · 修行', () => switchView('habits')],
    ['前往 · 观照', () => switchView('stats')],
    ['进入灵质空间', () => document.getElementById('enter-space').click()],
    ['新建笔墨', () => { const id = uid(); commit(s => s.notes.unshift({ id, title: '无题', body: '', tags: [], pinned: false, createdAt: Date.now(), updatedAt: Date.now() })); switchView('notes'); openNoteDrawer(id); }],
    ['导出全部数据', () => { exportJSON(); toast('已导出 JSON 备份', { seal: '存' }); }],
  ];
  cmds.forEach(([label, run]) => {
    if (!query || label.includes(query)) palItems.push({ kind: 'cmd', label, run });
  });
  if (query) {
    const ql = query.toLowerCase();
    state.tasks.filter(t => t.title.toLowerCase().includes(ql)).slice(0, 5).forEach(t =>
      palItems.push({ kind: 'task', label: t.title, hint: t.done ? '已成' : t.project, run: () => { switchView('tasks'); openTaskDrawer(t.id); } }));
    state.notes.filter(n => (n.title + n.body).toLowerCase().includes(ql)).slice(0, 4).forEach(n =>
      palItems.push({ kind: 'note', label: n.title, hint: '笔墨', run: () => { switchView('notes'); openNoteDrawer(n.id); } }));
  }
  palSel = 0;
  renderPalette();
}
function renderPalette() {
  $('#palette-list').innerHTML = palItems.map((it, i) => `
    <div class="pal-item ${i === palSel ? 'sel' : ''}" data-pal="${i}">
      <span class="kind ${it.kind}">${{ capture: '收集', cmd: '指令', task: '事', note: '笔' }[it.kind]}</span>
      <span>${esc(it.label)}</span>${it.hint ? `<span class="hint">${esc(it.hint)}</span>` : ''}
    </div>`).join('') || '<div class="empty" style="padding:20px">无匹配</div>';
}
function runPal(i) {
  const it = palItems[i]; if (!it) return;
  closePalette(); it.run();
}

/* ───────── 事件接线 ───────── */
export function initWorkspace() {
  const d = new Date();
  $('#today-date').textContent = `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 周${WEEK[d.getDay()]}`;

  document.querySelectorAll('.rail-item').forEach(b => b.onclick = () => { switchView(b.dataset.view); audio.paper(); });

  /* 主区事件委托 */
  $('#main').addEventListener('click', e => {
    const el = e.target;
    const act = el.closest('[data-act]')?.dataset.act;
    if (act === 'goto-tasks') return switchView('tasks');
    if (act === 'goto-habits') return switchView('habits');
    if (act === 'bulk-toggle') { bulkMode = !bulkMode; bulkSel.clear(); return renderTasks(); }
    if (act === 'new-task') { addTask('新的事', true); renderTasks(); const first = $('#task-list .task-row'); if (first) openTaskDrawer(first.dataset.id); return; }
    if (act === 'new-note') { const id = uid(); commit(s => s.notes.unshift({ id, title: '无题', body: '', tags: [], pinned: false, createdAt: Date.now(), updatedAt: Date.now() })); renderNotes(); openNoteDrawer(id); return; }

    const check = el.closest('[data-check]'); if (check) return toggleTask(check.dataset.check);
    const pin = el.closest('[data-pin]'); if (pin) { commit(s => { const t = s.tasks.find(x => x.id === pin.dataset.pin); t.pinnedToday = !t.pinnedToday; }); audio.paper(); return; }
    const del = el.closest('[data-del]'); if (del) return deleteTask(del.dataset.del);
    const open = el.closest('[data-open]'); if (open) return openTaskDrawer(open.dataset.open);
    const note = el.closest('[data-note]'); if (note) return openNoteDrawer(note.dataset.note);
    const habit = el.closest('[data-habit]');
    if (habit) {
      const id = habit.dataset.habit, t = todayISO();
      const h = state.habits.find(x => x.id === id);
      const toOn = !h.checks[t];
      commit(s => { const hh = s.habits.find(x => x.id === id); if (toOn) hh.checks[t] = true; else delete hh.checks[t]; });
      if (toOn) { addDust(1, '修行打卡'); audio.plink(3); toast(`「${h.name}」今日已修 · 灵尘 +1`, { seal: '修' }); }
      else audio.paper();
      return;
    }
    const hdel = el.closest('[data-habit-del]');
    if (hdel) {
      const id = hdel.dataset.habitDel; const idx = state.habits.findIndex(x => x.id === id); const h = state.habits[idx];
      pushUndo('删除修行', () => state.habits.splice(Math.min(idx, state.habits.length), 0, h));
      commit(s => { s.habits = s.habits.filter(x => x.id !== id); });
      toast(`已删修行「${h.name}」`, { undo: true, seal: '删' }); return;
    }
    const hedit = el.closest('[data-habit-edit]');
    if (hedit) {
      const h = state.habits.find(x => x.id === hedit.dataset.habitEdit);
      openDrawer(`<div class="drawer-h"><h3>修行</h3><button class="btn ghost small" data-drawer-close>✕</button></div>
        <div class="drawer-body"><div class="field"><label>名 目</label><input type="text" id="d-hname" value="${esc(h.name)}" maxlength="24"></div></div>
        <div class="drawer-foot"><span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>收笔</button></div>`,
        { kind: 'habit', id: h.id });
      return;
    }
    const preset = el.closest('[data-preset]');
    if (preset) { focus.preset = +preset.dataset.preset; focus.total = focus.left = focus.preset * 60; focus.running = false; commit(s => s.focus.preset = focus.preset, { silent: true }); renderToday(); return; }
    if (el.closest('#focus-toggle')) return toggleFocus();
    if (el.closest('#focus-reset')) { focus.running = false; focus.left = focus.total; updateEnso(); audio.paper(); return; }

    const status = el.closest('[data-status]'); if (status) { taskFilter.status = status.dataset.status; return renderTasks(); }
    const vm = el.closest('[data-vm]'); if (vm) { taskViewMode = vm.dataset.vm; return renderTasks(); }
    const bulkAct = el.closest('[data-bulk-act]');
    if (bulkAct) {
      const a = bulkAct.dataset.bulkAct;
      if (a === 'clear') { bulkSel.clear(); return renderTasks(); }
      if (a === 'done') {
        let n = 0;
        commit(s => s.tasks.forEach(t => { if (bulkSel.has(t.id) && !t.done) { t.done = true; t.completedAt = Date.now(); n++; } }));
        if (n) { addDust(n * 2, '批量完成'); audio.plink(4); }
        bulkSel.clear(); toast(`批量完成 ${n} 件 · 灵尘 +${n * 2}`, { seal: '成' }); return;
      }
      if (a === 'del') {
        const removed = state.tasks.filter(t => bulkSel.has(t.id));
        pushUndo('批量删除', () => state.tasks.push(...removed));
        commit(s => { s.tasks = s.tasks.filter(t => !bulkSel.has(t.id)); });
        toast(`已删 ${removed.length} 件`, { undo: true, seal: '删' });
        bulkSel.clear(); return;
      }
    }
    const pal = el.closest('[data-pal]'); if (pal) return runPal(+pal.dataset.pal);
  });

  $('#main').addEventListener('change', e => {
    const el = e.target;
    if (el.id === 'f-project') { taskFilter.project = el.value; renderTasks(); }
    if (el.id === 'f-priority') { taskFilter.priority = el.value; renderTasks(); }
    if (el.id === 'f-sort') { taskFilter.sort = el.value; renderTasks(); }
    if (el.id === 'f-views') {
      if (el.value === '__save') {
        const name = `视图 ${state.savedViews.length + 1}`;
        commit(s => s.savedViews.push({ id: uid(), name, filter: { ...taskFilter } }));
        toast(`已保存「${name}」`, { seal: '存' });
      } else if (el.value) {
        const v = state.savedViews.find(x => x.id === el.value);
        if (v) { taskFilter = { q: '', status: 'all', project: 'all', priority: 'all', sort: 'manual', ...v.filter }; renderTasks(); }
      }
    }
    if (el.id === 'focus-task') focus.taskId = el.value;
    if (el.dataset.bulk !== undefined) {
      if (el.checked) bulkSel.add(el.dataset.bulk); else bulkSel.delete(el.dataset.bulk);
      renderTasks();
    }
  });
  $('#main').addEventListener('input', e => {
    if (e.target.id === 'task-q') { taskFilter.q = e.target.value; renderTasks(); const inp = $('#task-q'); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    if (e.target.id === 'note-q') { noteQ = e.target.value; renderNotes(); const inp = $('#note-q'); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });
  $('#main').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    if (e.target.id === 'task-add' || e.target.id === 'today-add') {
      const id = e.target.id;
      addTask(e.target.value, id === 'today-add');
      renderActive(true);
      const inp = document.getElementById(id);
      if (inp) { inp.value = ''; inp.focus(); }
    }
    if (e.target.id === 'habit-add') {
      const name = e.target.value.trim(); if (!name) return;
      commit(s => s.habits.push({ id: uid(), name, createdAt: Date.now(), checks: {} }));
      renderActive(true);
      const inp = document.getElementById('habit-add'); if (inp) { inp.value = ''; inp.focus(); }
      audio.plink(1); toast(`已立修行「${name}」`, { seal: '修' });
    }
  });

  /* 抽屉事件 */
  $('#drawer').addEventListener('click', e => {
    const el = e.target;
    if (el.closest('[data-drawer-close]')) return closeDrawer();
    if (!drawerState) return;
    const { kind, id } = drawerState;
    if (kind === 'task') {
      const t = taskById(id); if (!t) return;
      const subcheck = el.closest('[data-subcheck]');
      if (subcheck) { commit(s => { const x = s.tasks.find(y => y.id === id); const st = x.subtasks.find(z => z.id === subcheck.dataset.subcheck); st.done = !st.done; }); audio.paper(); openTaskDrawer(id); return; }
      const subdel = el.closest('[data-subdel]');
      if (subdel) { commit(s => { const x = s.tasks.find(y => y.id === id); x.subtasks = x.subtasks.filter(z => z.id !== subdel.dataset.subdel); }); openTaskDrawer(id); return; }
      if (el.closest('#d-subadd')) { commit(s => s.tasks.find(y => y.id === id).subtasks.push({ id: uid(), title: '子事', done: false })); openTaskDrawer(id); setTimeout(() => { const inputs = document.querySelectorAll('[data-subtitle]'); inputs[inputs.length - 1]?.select(); }, 40); return; }
      if (el.closest('#d-pin')) { commit(s => { const x = s.tasks.find(y => y.id === id); x.pinnedToday = !x.pinnedToday; }); openTaskDrawer(id); return; }
      if (el.closest('#d-done')) { toggleTask(id); openTaskDrawer(id); return; }
      if (el.closest('#d-del')) return deleteTask(id);
    }
    if (kind === 'note') {
      const n = noteById(id); if (!n) return;
      if (el.closest('#d-pin-note')) { commit(s => { const x = s.notes.find(y => y.id === id); x.pinned = !x.pinned; }); openNoteDrawer(id); return; }
      if (el.closest('#d-ndel')) {
        const idx = state.notes.indexOf(n);
        pushUndo('删除笔墨', () => state.notes.splice(Math.min(idx, state.notes.length), 0, n));
        commit(s => { s.notes = s.notes.filter(x => x.id !== id); });
        closeDrawer(); toast(`已删《${n.title.slice(0, 12)}》`, { undo: true, seal: '删' }); return;
      }
      if (el.closest('#d-edit-tab')) { $('#d-preview').hidden = true; $('#d-nbody').hidden = false; $('#d-edit-tab').classList.add('active'); $('#d-prev-tab').classList.remove('active'); return; }
      if (el.closest('#d-prev-tab')) { $('#d-preview').innerHTML = md($('#d-nbody').value); $('#d-preview').hidden = false; $('#d-nbody').hidden = true; $('#d-prev-tab').classList.add('active'); $('#d-edit-tab').classList.remove('active'); return; }
      const wiki = el.closest('[data-wiki]');
      if (wiki) {
        const title = wiki.dataset.wiki;
        let target = state.notes.find(x => x.title === title);
        if (!target) { const nid = uid(); commit(s => s.notes.unshift({ id: nid, title, body: `# ${title}\n\n`, tags: [], pinned: false, createdAt: Date.now(), updatedAt: Date.now() })); target = noteById(nid); }
        openNoteDrawer(target.id); return;
      }
      const openNote = el.closest('[data-open-note]'); if (openNote) return openNoteDrawer(openNote.dataset.openNote);
    }
    if (kind === 'habit' && el.closest('[data-drawer-close]')) closeDrawer();
  });
  $('#drawer').addEventListener('change', e => {
    if (!drawerState) return;
    const { kind, id } = drawerState; const el = e.target;
    if (kind === 'task') {
      const map = { 'd-title': 'title', 'd-project': 'project', 'd-due': 'due', 'd-note': 'note' };
      if (map[el.id]) commit(s => { const t = s.tasks.find(x => x.id === id); t[map[el.id]] = el.value; });
      if (el.id === 'd-priority') commit(s => { s.tasks.find(x => x.id === id).priority = +el.value; });
      if (el.id === 'd-tags') commit(s => { s.tasks.find(x => x.id === id).tags = el.value.split(/[，,]/).map(x => x.trim()).filter(Boolean); });
      if (el.dataset.subtitle) commit(s => { const t = s.tasks.find(x => x.id === id); t.subtasks.find(z => z.id === el.dataset.subtitle).title = el.value; });
    }
    if (kind === 'note') {
      if (el.id === 'd-ntitle') commit(s => { const n = s.notes.find(x => x.id === id); n.title = el.value || '无题'; n.updatedAt = Date.now(); });
      if (el.id === 'd-ntags') commit(s => { const n = s.notes.find(x => x.id === id); n.tags = el.value.split(/[，,]/).map(x => x.trim()).filter(Boolean); n.updatedAt = Date.now(); });
      if (el.id === 'd-nbody') commit(s => { const n = s.notes.find(x => x.id === id); n.body = el.value; n.updatedAt = Date.now(); });
    }
    if (kind === 'habit' && el.id === 'd-hname') commit(s => { s.habits.find(x => x.id === id).name = el.value || '修行'; });
  });
  $('#drawer-scrim').onclick = closeDrawer;

  /* 命令面板 */
  $('#search-btn').onclick = openPalette;
  $('#palette-scrim').onclick = closePalette;
  $('#palette-input').addEventListener('input', e => buildPalette(e.target.value));
  $('#palette-input').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palSel + 1, palItems.length - 1); renderPalette(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(palSel - 1, 0); renderPalette(); }
    if (e.key === 'Enter') { e.preventDefault(); runPal(palSel); }
    if (e.key === 'Escape') closePalette();
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#palette').hidden ? openPalette() : closePalette(); }
    if (e.key === 'Escape') { if (!$('#palette').hidden) closePalette(); else if (!$('#drawer').hidden) closeDrawer(); }
  });

  /* 导出导入 */
  $('#export-btn').onclick = () => { exportJSON(); toast('已导出 JSON 备份', { seal: '存' }); };
  $('#import-btn').onclick = () => $('#import-file').click();
  $('#import-file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { await importJSON(f); toast('数据已导入', { seal: '收' }); renderActive(); }
    catch { toast('导入失败：文件格式不符', { seal: '误' }); }
    e.target.value = '';
  };

  subscribe(() => { renderActive(); updateDustUI(); });
  renderToday();
  updateDustUI();
}
export function updateDustUI() {
  $('#dust-count').textContent = state.dust;
  const sp = $('#dust-count-space'); if (sp) sp.textContent = state.dust;
}
document.addEventListener('dust', e => {
  updateDustUI();
  const pill = $('#dust-pill');
  pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
});