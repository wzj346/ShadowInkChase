import puppeteer from 'puppeteer';
import fs from 'fs';

const target = new URL('index.html',import.meta.url).href;
const dir=fs.mkdtempSync('/tmp/huimo-regression-');
console.log(dir);
const errors = [];
const shot = (name) => `${dir}/${name}.png`;


const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1440,900'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('requestfailed', r => { if (!r.url().includes('fonts')) errors.push('reqfail: ' + r.url()); });

const sleep = ms => new Promise(r => setTimeout(r, ms));
const step = async (name, fn) => {
  try { await fn(); console.log('PASS', name); }
  catch (e) { errors.push(`STEP ${name}: ${e.message}`); console.log('FAIL', name, e.message); }
};

await page.setRequestInterception(true);
page.on('request',r=>r.url().startsWith('http')?r.respond({status:200,contentType:'text/css',body:''}):r.continue());
await page.goto(target, { waitUntil: 'networkidle2', timeout: 30000 });
await sleep(800);
await page.screenshot({ path: shot('01-workspace-today') });

await step('今日页渲染', async () => {
  const n = await page.$$eval('#today-list .task-row', els => els.length);
  if (n < 1) throw new Error('今日要事为空');
  const enso = await page.$('#enso-time');
  if (!enso) throw new Error('专注圆环缺失');
});

await step('新增任务', async () => {
  await page.type('#today-add', '测试：给墨团子起名');
  await page.keyboard.press('Enter');
  await sleep(300);
  const found = await page.$$eval('#today-list .task-title', els => els.some(e => e.textContent.includes('测试：给墨团子起名')));
  if (!found) throw new Error('新任务未出现');
});

await step('完成任务+灵尘', async () => {
  const before = await page.$eval('#dust-count', e => +e.textContent);
  await page.click('#today-list .task-row .task-check');
  await sleep(400);
  const after = await page.$eval('#dust-count', e => +e.textContent);
  if (after !== before + 2) throw new Error(`灵尘未+2: ${before}->${after}`);
});

await step('诸事视图+筛选+看板', async () => {
  await page.click('.rail-item[data-view="tasks"]');
  await sleep(300);
  await page.screenshot({ path: shot('02-tasks-list') });
  await page.click('[data-status="open"]');
  await sleep(200);
  await page.click('[data-vm="kanban"]');
  await sleep(300);
  const cols = await page.$$eval('.kan-col', els => els.length);
  if (cols !== 3) throw new Error('看板列数错误');
  await page.screenshot({ path: shot('03-tasks-kanban') });
  await page.click('[data-vm="list"]');
});

await step('任务抽屉编辑', async () => {
  await page.click('#task-list .task-row .task-main');
  await sleep(400);
  const drawer = await page.$eval('#drawer', e => !e.hidden);
  if (!drawer) throw new Error('抽屉未打开');
  await page.screenshot({ path: shot('04-task-drawer') });
  await page.select('#d-priority', '2');
  await page.click('#d-subadd');
  await sleep(200);
  await page.click('[data-drawer-close]');
  await sleep(300);
});

await step('删除+撤销', async () => {
  const count0 = await page.$$eval('#task-list .task-row', e => e.length);
  await page.click('#task-list .task-row [data-del]');
  await sleep(300);
  const count1 = await page.$$eval('#task-list .task-row', e => e.length);
  if (count1 !== count0 - 1) throw new Error('删除未生效');
  await page.click('.toast .undo');
  await sleep(400);
  const count2 = await page.$$eval('#task-list .task-row', e => e.length);
  if (count2 !== count0) throw new Error('撤销未恢复');
});

await step('笔墨+双链+预览', async () => {
  await page.click('.rail-item[data-view="notes"]');
  await sleep(300);
  await page.screenshot({ path: shot('05-notes') });
  await page.click('.note-card');
  await sleep(400);
  await page.click('#d-prev-tab');
  await sleep(200);
  const wiki = await page.$('.md-preview .wikilink');
  if (!wiki) throw new Error('双链未渲染');
  await page.screenshot({ path: shot('06-note-preview') });
  await wiki.click();
  await sleep(300);
  await page.click('[data-drawer-close]');
});

await step('修行打卡', async () => {
  await page.click('.rail-item[data-view="habits"]');
  await sleep(300);
  await page.screenshot({ path: shot('07-habits') });
  const cells = await page.$$eval('.hm-cell', e => e.length);
  if (cells < 100) throw new Error('热力图缺失');
  await page.click('#view-habits .habit-check:not(.done)');
  await sleep(300);
});

await step('观照图表', async () => {
  await page.click('.rail-item[data-view="stats"]');
  await sleep(300);
  const svgs = await page.$$eval('.chart-card svg', e => e.length);
  if (svgs < 3) throw new Error('图表缺失');
  await page.screenshot({ path: shot('08-stats') });
});

await step('命令面板', async () => {
  await page.keyboard.down('Control'); await page.keyboard.press('k'); await page.keyboard.up('Control');
  await sleep(300);
  await page.type('#palette-input', 'shader');
  await sleep(200);
  await page.screenshot({ path: shot('09-palette') });
  const items = await page.$$eval('.pal-item', e => e.length);
  if (items < 2) throw new Error('面板无结果');
  await page.keyboard.press('Escape');
});

await step('进入灵质空间', async () => {
  await page.click('#enter-space');
  await sleep(2600);
  const active = await page.$eval('#space', e => e.classList.contains('active'));
  if (!active) throw new Error('空间未激活');
  await page.screenshot({ path: shot('10-space-mist') });
  const gl = await page.evaluate(() => {
    const cv = document.getElementById('scene-canvas');
    const g = cv.getContext('webgl2') || cv.getContext('webgl');
    return !!g;
  });
  if (!gl) throw new Error('WebGL 上下文丢失');
});

await step('洞天与造境',async()=>{
  await page.click('#settings-toggle');
  await page.$eval('#pace',el=>{
    el.value='1.2'; el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'));
  });
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('mojing-v1')));
  if(state.settings.pace!==1.2||state.blobs.length!==24)throw new Error('设置未同步');
  await page.screenshot({path:shot('11-space-params')});
});

await step('宇宙切换·夜', async () => {
  await page.select('#ctl-universe', 'night');
  await sleep(1600);
  await page.screenshot({ path: shot('12-space-night') });
  const title = await page.$eval('#universe-title', e => e.textContent);
  if (!title.includes('夜')) throw new Error('宇宙标题未更新');
});

await step('宇宙切换·白描', async () => {
  await page.select('#ctl-universe', 'line');
  await sleep(1600);
  await page.screenshot({ path: shot('13-space-line') });
  await page.select('#ctl-universe', 'mist');
  await sleep(1400);
});

await step('化身入园+移动', async () => {
  await page.click('#panel-fold');
  await page.click('#embody-btn');
  await sleep(900);
  await page.screenshot({ path: shot('14-embody') });
  await page.keyboard.down('w'); await sleep(900); await page.keyboard.up('w');
  await page.keyboard.down('d'); await sleep(600); await page.keyboard.up('d');
  await sleep(300);
  await page.screenshot({ path: shot('15-embody-moved') });
});

await step('团子出游与剖视', async()=>{
  await page.click('#settings-toggle');
  await page.click('#outing');
  await sleep(1000);
  await page.click('[data-at=lake]');
  await sleep(1100);
  if(await page.$eval('#place',e=>e.textContent)!=='伏泉洞')throw new Error('洞湖定位失败');
  await page.screenshot({path:shot('16-lake')});
});

await step('拖拽环视', async () => {
  const cv = await page.$('#scene-canvas');
  const box = await cv.boundingBox();
  await page.mouse.move(box.x + box.width * .5, box.y + box.height * .5);
  await page.mouse.down();
  for (let i = 0; i < 12; i++) { await page.mouse.move(box.x + box.width * .5 + i * 14, box.y + box.height * .5 + i * 3); await sleep(16); }
  await page.mouse.up();
  await sleep(500);
  await page.screenshot({ path: shot('17-orbit') });
});

await step('导出明信片', async () => {
  const client = await page.createCDPSession();
  await client.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  await page.click('#settings-toggle');
  await page.click('#ctl-export');
  await sleep(1200);
});

await step('弹走烦恼', async () => {
  await page.click('#ctl-worry');
  await sleep(300);
  await page.type('#worry-text', '测试烦恼：截稿日');
  await page.click('#worry-launch');
  await sleep(2200);
  await page.screenshot({ path: shot('18-worry') });
  if(!fs.readdirSync(dir).some(n=>n.startsWith('栖墨洞天-')))throw new Error('明信片导出失败');
});

await step('返回工作台+反复切换', async () => {
  await page.click('#back-work');
  await sleep(1600);
  for (let i = 0; i < 3; i++) {
    await page.click('#enter-space'); await sleep(1500);
    await page.click('#back-work'); await sleep(1500);
  }
  const active = await page.$eval('#workspace', e => e.classList.contains('active'));
  if (!active) throw new Error('反复切换后状态错误');
});

await step('平板竖屏 820x1180', async () => {
  await page.setViewport({ width: 820, height: 1180, isMobile: true, hasTouch: true });
  await sleep(600);
  await page.screenshot({ path: shot('19-tablet-work') });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
  if (overflow) throw new Error('工作台横向溢出');
  await page.click('#enter-space');
  await sleep(2400);
  await page.screenshot({ path: shot('20-tablet-space') });
  await page.click('#embody-btn');
  await sleep(800);
  const joy = await page.$eval('#joy', e => !e.hidden);
  if (!joy) throw new Error('平板摇杆未显示');
  await page.screenshot({ path: shot('21-tablet-embody') });
});

await step('平板横屏 1024x768', async () => {
  await page.setViewport({ width: 1024, height: 768, isMobile: true, hasTouch: true });
  await sleep(600);
  await page.screenshot({ path: shot('22-tablet-land-space') });
  await page.click('#back-work');
  await sleep(1600);
  await page.screenshot({ path: shot('23-tablet-land-work') });
});

await step('手机 390x844', async () => {
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await sleep(500);
  await page.screenshot({ path: shot('24-phone-work') });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
  if (overflow) throw new Error('手机横向溢出');
});

console.log('\n════ 错误汇总 ════');
if (errors.length) { errors.forEach(e => console.log('✗', e)); process.exitCode = 1; }
else console.log('✓ 无运行时错误');
await browser.close();