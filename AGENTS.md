# 徽墨计划游戏版 · AI 维护交接

协作开发时先读 [CONTEXT.md](CONTEXT.md)，核对分支、工作区和正在进行的任务。认领、交接、验证或发现阻塞时，更新自己负责的记录，保留其他协作者的改动。

**用户说“修改游戏”时，完成本地修改、构建和测试。用户明确说“上线”“发布”或“更新公网版本”时，再更新现有 Cloudflare 服务。** 如果同一条请求已包含发布，测试通过后直接继续，无需重复确认。上一次发布的授权只适用于当次版本。

## 先认准项目

- 本文件所在目录是游戏版的独立 Git 仓库。不要改旁边的原版或生日版。以下命令均在本文件所在目录运行。本机可用 `cd '/home/walkingbaby/006/徽墨计划 (游戏版）'`。
- 玩家共用 [公网大厅](https://huimo-room.huimo-play.workers.dev/) 和 [自由探索入口](https://huimo-room.huimo-play.workers.dev/?explore=1)。更新时保持原网址、原账号和原 Worker 名称 `huimo-room`。用户要求免费，不开通付费服务。
- 先看 `git status --short` 和相关文件的差异，保留已有工作。玩法和验收见 [开发验收](docs/开发验收.md)。[游戏策划案](游戏策划案.md) 包含未实现的设计，判断现状要结合代码和实测。

## 修改哪些文件

| 要改的内容 | 优先查看 |
|---|---|
| 网页结构、样式、程序入口 | `index.template.html`、`css/main.css`、`js/app.js` |
| 大厅、按键、界面和对局规则 | `js/game.js`、`js/scene.js`、`js/match-view.js`、`js/match.js` |
| 新手教程与天赋训练 | `js/tutorial.js`、`js/tutorial-ui.js`、`js/tutorial-guide.js`、`js/tutorial-drills.js` |
| 速度、天赋、地形 | `js/speed.js`、`js/flock.js`、各天赋模块、`js/terrain.js`、`js/frontier.js` |
| 联机与服务端 | `js/link.js`、`js/room.js`、本地入口 `serve.mjs`、公网入口 `worker.js`、部署配置 `wrangler.toml` |

Cloudflare 托管网页并帮玩家建立连接，指定主机计算对局，玩家通过 WebRTC 直连。当前没有 TURN 中继。公共房间协议有改动时，客户端和两个服务入口都要检查。

## 本地修改与验收

本机已用 Node.js 22 和 npm 验证。新机器首次准备依赖时运行 `npm ci`。修改源码和对应测试后，按顺序运行以下命令，遇到失败先排查。

```bash
npm run build
cmp index.html public/index.html
npm test
git diff --check
```

`build.mjs` 会生成 `js/bundle.js`、`index.html` 和 `public/index.html`。直接编辑这些文件会在下次构建时被覆盖。只改本地文件或提交 Git 不会自动更新当前公网服务。

- 单人开局用 `node gamecheck.mjs`。涉及水系或飞行时补跑 `node filecheck.mjs --water`。
- 教程菜单和续学用 `node tutorialcheck.mjs`。完整剧情和天赋实练分别用 `node tutorialcheck.mjs --story`、`node lessonplay.mjs`，两项都要在构建后执行。
- 联机修改或正式发布前运行 `node gamecheck.mjs --multi` 和 `node gamecheck.mjs --tour`。它们会自行启动临时本机房间服务，分别测试追逐和探索。
- 手动联调运行 `npm start`，在两个浏览器窗口打开 [本机大厅](http://127.0.0.1:18475/)，用不同昵称加入同一房间。本机链接仅在这台电脑可用。直接双击 HTML 可测离线模式。

## 发布到原网址

1. 确认用户要发布的版本，检查 `git status --short` 和 `public/` 内容。当前只需发布 `public/index.html` 及 Worker 代码。保留 `wrangler.toml` 中的 `ROOM` 绑定、`Lobby` 类和已有迁移记录。
2. 本机 `.env` 已配置 `CLOUDFLARE_ACCOUNT_ID`，由 Git 忽略。不要把它、登录凭据或授权码写入网页、仓库或聊天。下面的账号检查只需在本机核对，向用户报告时隐藏邮箱和账号 ID。

```bash
npx --yes wrangler@4 whoami
npx --yes wrangler@4 deployments list --name huimo-room
npx --yes wrangler@4 deploy --dry-run
```

3. 未登录时，让用户在自己的终端运行 `npx --yes wrangler@4 login --device --browser=false`，按终端打印的最新地址在 Cloudflare 官方页面输入临时码。再核对账号。若提示已有 Worker 不存在，先检查账号和目录，避免误建新站。
4. 记录发布前正在使用的版本 ID，保留可恢复的源码快照。确认测试与试打包均通过后，执行下面的正式发布命令。此操作会更新公网。

```bash
npx --yes wrangler@4 deploy
```

5. 保存新版本 ID 和发布网址。用下面的命令比对公网首页，随后用两个独立浏览器会话打开公网网址，实际验证房间服务。

```bash
set -o pipefail
curl -fsSL --max-time 30 'https://huimo-room.huimo-play.workers.dev/' | cmp - public/index.html
```

   - 追逐模式验证建房、复制邀请、第二人加入、准备、练习和正式开局。
   - 自由探索验证中途加入、会合和房主退出后继续游玩。测试完退出房间。
   - 告知用户是否已发布、网址、版本 ID、通过和未通过的检查。提醒已打开旧版的玩家结束当前对局后刷新。两窗口测试无法证明不同运营商或九台电脑都能直连。

## 出现问题时

先区分网页加载、房间连接和玩家直连三个环节。网页可打开但玩家一直显示「连接中」时，检查 WebSocket 房间连接和 WebRTC 状态。不要仅凭首页返回成功就宣布联机正常。

需要恢复线上旧版时，核对发布前记录的版本 ID 和用户的回退授权。确认没有阻止回退的 Durable Object 类变更后，执行 `npx --yes wrangler@4 rollback <旧版本ID>`，把占位符连同尖括号替换成真实 ID。重新核对部署记录，用旧版快照比对页面并复测两种房间。线上回退不会还原本地源码或数据。详见 [Cloudflare 回退说明](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)。
