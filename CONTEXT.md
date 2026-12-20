# 徽墨计划 · 协作上下文

本页记录当前工作和交接，长期运行与发布约定见 [AGENTS.md](AGENTS.md)。接手时先用 Git 和源码核实本页。共用目录的 Agent 可以直接看到保存的文件。独立工作区之间需要通过提交、合并或交接补丁同步，本页不会自动广播。

## 当前目标

2026-12-20，已把教程、P0 修复与 GitHub 两次更新合并。第一轮为 `43fd7e0`，第二轮为 `5abf4db`，包含 `08b8488` 的 1.2 倍追逐。V2.2 本机成果见 [验收总表](docs/V2.2验收.md) 和 [游戏入口](index.html)。当前本地客户端和房间需同时使用协议 26。没有部署 Cloudflare。GitHub 同步请核对 `git status -sb` 与远端，不能把本地提交当作已推送。

| 编号 | 状态 | 负责者 | 文件范围 | 最新进度与下一步 |
|---|---|---|---|---|
| MAP-3 | 本地已验收 | Codex、radar_check | [地图侦察](js/vision.js)、[地图显示](js/match-view.js)、[验证](hunter-radar.test.mjs) | 协议 26。追方地图共享 72 米，场景、AI 锁定和技能范围不变。固定 100 局一对一轨迹中，发现过逃方的由 79 局增到 84 局。构建一致、npm test、单人追逃、双方地图点选、实战教学、双端联机与同游通过。和 MAP-1 一并提交，未部署公网。 |
| MAP-2 | 已暂停 | Codex、bridge_bays、local_zone、path_cover | 地形、长桥、追逃寻路、小局选区 | 本机草稿已另存于 build/paused-map2，未进入游戏和提交。 |
| MAP-1 | 本地已验收 | Codex、map_surface、hunter_patrol、runner_discovery | [任务地图](js/map-jobs.js)、[地形](js/map-terrain.js)、[情报](js/balance-intel.js)、[墨卫](js/hunter-ai.js)、[逃方](js/runner-ai.js) | 逃方团队共享 120 米任务信号，抓方公开任务位置，双方敌情仍受视野限制。两端地图可点编号。构建一致、npm test、两端联机、三端接管重连、双方地图点选、七章和实战教学均通过。100 个普通单人种子有 21 局常规阶段零遭遇，需真人复测。随 MAP-3 提交。 |
| TUT-7 | 本地已验收 | Codex、rescue_ui、rescue_ai、rescue_sim | [新手教程与实战](docs/开发验收.md#实战教学)、[天赋训练](js/tutorial-drills.js)、[赛前练习](js/match.js)、[浏览器验收](fieldcheck.mjs) | 七章 15 步、五系各三练、追逃从零分打到结算、赛前练开门。保留旧版相同步骤进度。两份 HTML 一致，npm test、剧情、五系、实战胜负、单机、多人练习、同游及单人抓捕通过。与 TAL-5 一并提交 GitHub，未部署公网。 |
| TAL-5 | 本地已验收 | Codex、rescue_ui、rescue_ai、rescue_sim | [阵营技能](js/talents.js)、[门位](js/exit-gate.js)、[视野](js/vision.js)、[验收](docs/开发验收.md#正式对局的阵营技能) | 协议 24。正式追逃与单人抓捕启用 Q 位移、R 阵营技能、个人遮挡和队伍共享、墙边双印门与 AI。构建、npm test、离线单人、双端指令、同游和水系浏览器回归通过。练习和教程见 TUT-7。历史离线模拟保留，未部署。 |
| TUT-6 | 已验收 | Codex、rescue_ui、rescue_ai、rescue_sim | [实战教学](docs/开发验收.md#实战教学)、[逃方](js/lesson-run.js)、[追方](js/lesson-hunt.js)、[浏览器验收](fieldcheck.mjs) | 首页、七章目录和结业页可进两段实战短局。支持首抓后自救续战、切换任务、共同解封、协作得分、换门和换防，复盘后可衔接对应阵营大厅。构建与 npm test、两边实战胜负、原 17 步、暂停及续学均通过。仅本地。 |
| RES-1 | 已验收 | Codex、rescue_ui、rescue_ai、rescue_sim | [自救和协救](js/rescue.js)、[回归](rescue.test.mjs)、[联机](docs/联机同步.md) | 每拍一次、错按加时、共享救援进度和自动解封提示已在本地完成。客户端和房间协议 23，记录 V23-rescue1。构建一致、整套 npm test、Chrome 单机、双端抓捕与同游、教程、追方 AI、网络、接管、报告通过。未部署。 |
| TAL-4 | 仅设计 | Codex | [自救与协救](docs/天赋与守门设计.md#自救与协救) | 确认常规阶段自动解封、单逃第二抓达标及转撤离解封。建议每封前 3 次错按各加 2 秒，每题一次，保留两次封印的自救权。已推算时间，未实装或部署。 |
| TAL-3 | 仅设计 | Codex | [天赋与守门 · 自救与协救](docs/天赋与守门设计.md#自救与协救) | 首封、二封各 1,000 组种子验证了现有连续输入问题。提案改为每拍仅认第一次选择，多人自救最快 18、30 秒。另测共用进度的推算时间。未改正式规则与 AI，未做新规则整局实测。 |
| TAL-2 | 仅设计 | Codex | [天赋与守门](docs/天赋与守门设计.md)、[交互推演](reports/天赋与守门推演.html)、[离线复核](balance/gate-study.mjs) | 基于 c7d4c45。拟定个人遮挡视野与同队共享、五系十招、墙边正面双印。离线初筛 45 处陆地门位，复核旧门抓捕时序。Chrome 验证 3 种视角、10 张技能卡、243 个守门站位及 6 种屏宽。新机制尚未对局验证。按用户要求未实装，未部署。 |
| RUN-1 | 已验收 | Codex、runner_motion、runner_view、runner_stats | [单人抓捕与复测](docs/平衡性.md)、[决策](js/runner-ai.js)、[寻路](js/runner-motion.js)、[脚本](balance/hunt.mjs) | 玩家可对 1～3 名逃生 AI，配置 runner-ai-v1。构建一致，npm test、check:hunt、balance:browser、单人、水系、教程、双端抓捕与同游检查通过。种子 244 示例在浏览器 14.425 秒触发追逐。另做 30 局墨卫代打与 6 局复现，均结算。技能为部分招式，救援专项通过，但代打样本未出现协救成功。未部署。 |
| TAL-1 | 仅设计 | Codex | [天赋机制设计](docs/天赋机制设计.md)、[攻防手册](reports/天赋攻防手册.html)、[专项实验](balance/talent-study.mjs) | 基于 a968ec8。已做灵门、影跃、回锚与御金离线对照，御风为几何推算。手册核对 75 个追逐结果、20 组御金对照与 6 种屏宽。用户明确暂不实装。只保留设计稿、手册和离线实验，未改正式玩法。 |
| V22-M | 本地完成 | Codex | 合并、联机、整合验收 | 房间权威与世代、首包、聚合诊断、接管、过期包与情报过滤。见 [联机同步](docs/联机同步.md)。2026-12-20 已按用户要求推送，GitHub main 从 `08b8488` 更新为 `90b92de`。远端与本地 main 的提交号一致，独立 BAL 改动保留在工作区。仓库同级“开发评估”保留已验证的完整 Git bundle、独立 HTML、V2.2成果.html 与固定提交的普通推送脚本。 |
| V22-L | 本地完成 | design_systems | 工具与关卡报告 | 91 座桥、47 处灯渡双向通过。190 条直接路线冲刺换门不足 30 秒。下一步记录真人 3v3。 |
| V22-A | 本地完成 | design_art | 角色、动作、环境 | [美术与动画](docs/美术与动画.md)。低档保留原模型预算。远端姿态只影响显示。 |
| V22-G | 本地完成 | abilities | 键鼠、焦点、手感和设置 | [手感报告](reports/feel-baseline.md)，需补真人观察。 |
| V22-F | 本地完成 | design_systems | 音景、特效、性能 | [音画反馈](docs/音画反馈.md) 和 [性能记录](reports/performance.md)。矩阵缓存默认关闭，缺真实硬件对照。 |
| BAL-1 | 已完成 | Codex 平衡组 | balance/、js/balance-*.js、[平衡性](docs/平衡性.md)、js/match.js、js/game.js、js/match-view.js 与 package.json | 2026-12-20 · 一名墨卫对三人及困难一对一采用近门防守。试玩版和 V22 版均通过 Chrome 三端开局、仅主机记录和提前结束检查。V22 版补了房间确认前的重复落盘保护。已按 1.2 倍追逐规则完成 7,250 局配对实验，见[交互报告](reports/追逃平衡报告.html)。 |
| BAL-QA | 已完成 | Codex 平衡组 | js/ink-gel.js、js/room.js、match.test.mjs | 联调时保留御风原有悬浮起伏，补齐 Room.connect 末尾括号，九人同游夹具带上 PROTOCOL 并检查拒绝旧版。重跑用 npm test、npm run balance、npm run balance:browser 及 node balance/trio.mjs。 |
| P1-1 | 已完成 | Codex 平衡组 | js/balance-intel.js、js/match.js、js/game.js、js/match-view.js | 普通任务情报统一延迟 10 秒、50 米网格，特殊任务立即公开。区域内变更位置不影响 AI 巡逻，出口公开时机与接引光束已覆盖测试。 |
| BAL-2 | 已完成 | matrix | balance/duels.mjs 与 balance/duels.test.mjs | 五天赋 25 组 × 3 初距、单变量御金脚本实验及三档帧率复测通过 |
| BAL-3 | 已完成 | simulator | balance/simulate.mjs 与 balance/simulate.test.mjs | 分阵容固定种子完整模拟，BAL-1 补充巡逻对照与离线报告 |
| BAL-4 | 已完成 | records | js/balance-log.js、balance/log.test.mjs、balance/browser.mjs | 主机本地匿名记录，BAL-1 隔离接入，Chrome 验证开关、退出、导出和清空 |
| TUT-1 | 已完成 | Codex | `js/game.js`、`js/tutorial.js`、`js/tutorial-ui.js`、`js/scene.js`、`js/match-view.js`、`css/main.css` | 教程进度、七章 17 步、教学陪练、键位与界面、音效、文档及构建集成 |
| TUT-2 | 已完成 | guide3d、Codex | `js/tutorial-guide.js`、`tutorial.test.mjs` | 三维向导、桥面路径、飞行光环和墨花，12 项逻辑检查通过 |
| TUT-3 | 已完成 | drills、Codex | `js/tutorial-drills.js`、`drills.test.mjs` | 五种天赋各三项，按真实角色状态判定，15 项练习通过 |
| TUT-4 | 已完成 | tutorialcheck、Codex | `tutorialcheck.mjs`、`lessonplay.mjs` | 菜单和存档回归，Chrome 键鼠完整走通 17 步剧情与 15 步训练 |
| P0-1 | 已完成 | Codex | `js/match.js` 的 `final` | 整组抽取出口。扩图后 923 组双门和 11,590 组三门均已验证 |
| P0-2 | 已完成 | Codex | `js/match.js`、`js/game.js` | 预留任务地点，统一主机交互、追踪和界面提示。见下方接口 |
| QA-1 | 已完成 | Codex | `objectives.test.mjs`、`package.json`、`gamecheck.mjs`、`filecheck.mjs` | 10 项专项回归纳入 npm test。浏览器检查使用系统临时目录，增加远端任务追踪验证 |
| DOC-1 | 已完成 | Codex | `AGENTS.md`、本页、`docs/` | 已把本页接入交接流程，更新玩法和验收边界 |

## 下一轮建议

以下都是候选工作，尚未认领。协作者按当次开发目标选择。

| 编号 | 改动入口 | 下一步与完成标准 |
|---|---|---|
| TUT-5 | 首次上手观察、[开发验收](docs/开发验收.md) | 建议请几位首次接触的玩家独立体验，记录每章用时、反复重试的位置、通关后是否能独立完成首局。5～8 分钟是设计预估，尚无真实新手计时 |
| P1-2 | `js/game.js`、`js/link.js` | 测量 2～4 人真实设备的主机发送量、消息积压、换防时间与接管结果，再评估同步频率。主机 tick 后的本地记录只在本页手动开启时使用，不进入快照。 |
| 待定 | `js/speed.js`、`js/match.js` | 策划希望无天赋无传送时换门至少 30 秒。需明确是否计入持续 16 米/秒的 Shift 冲刺。现行 245 米是中心间距，不能据此认定满足时间目标 |

## V2.2 协作要点

- 查版本时同时查看 `git log --oneline -4`、`git status --short`、`git diff --cached` 与本页的任务范围。协作版中的 BAL 日志、定向巡逻和离线实验单独维护，不应被构建或同步操作覆盖。测试新旧倍率时分组，不能复用旧版胜率。
- 角色姿态、特效、音频与镜头不回写模拟位置。扩展表现通过 `js/ink-gel.js`、`js/feedback.js`、`js/audio-engine.js`。设置变化同时检查 `settingscheck.mjs` 和存档兼容。联机改动同时检查 `js/room.js`、`js/network.js`、`js/link.js` 及两个服务入口。
- `npm run check:v22` 依次验证设置、同机六端信道、断线恢复、三会话分权。诊断文件仅供本机检查。实测帧率和跨运营商未签收。请在真人测试后写清设备、网络和独立样本数量。

## 本轮接口与约束

### 初入墨境

- **第一阶段**　[教程控制器](js/tutorial-ui.js) 管理入口、分步界面、暂停、重试、跳过、章末和续学。浏览器本地 `inkLessons.v1` 存 `story`、`drills` 书签和 `done` 完成记录。章与步骤均从 0 开始。跳过只改变书签，最终页会定位到尚未完成的第一步。调整课程顺序或删步时注意迁移旧进度。房间邀请优先，教学不参与联机或排名。
- **第二阶段**　[七章与教学对局](js/tutorial.js) 用 `checkpoint` 创建独立状态，`advance` 在场景物理更新后推进。正式对局的定时器在教学时退出，避免重复计时。教学仅保留当步的任务、门或陪练，使用 `act` 与 `tick` 做交互、计分、救援、抓捕与撤离。墨卫等玩家起步后再追，任务、封印和撤离不因等待而失效。掉落、迷路、被追上只重置本步。
- **第三阶段**　[天赋练习](js/tutorial-drills.js) 按 `gifts` 顺序编排。每步包含出生点、朝向或目标、提示、示范、动作判定和动态反馈。读 `b.actor`、`b.flock`、`blink`、`pressed` 等实际状态，避免只按键就过关。定向弹射和空间锚点有效期间不触发 55 米迷路重置。训练暂停时停住物理更新以保留锚点时间。
- **第四阶段**　[场景向导](js/tutorial-guide.js) 只负责三维视觉，退出时释放资源。教学期间隐藏背景团子与普通传送阵，第三章才显示导航。视角默认采用航向跟随，退出恢复原操控方式。键位按玩家设置显示，解谜与自救优先读取数字 1～3。停滞 10 秒增强提示，20 秒演示按键顺序，音效沿用游戏音量开关。

### 对局基础修复

- `exitPairs` 与 `exitTriples` 从陆地候选点生成。抓捕方领先抽两门，其余抽三门，每对中心三维距离严格大于 245 米。地图改动时复核候选组合和测试中的数量，避免放宽间距补门。
- `job` 按地点 `id` 预留起点、交付点、当前及剩余路线。地点会随任务阶段改变。任务身份使用整局唯一的数值 `uid`，避免用地点或数组下标追踪。任务池至少保留一项单人任务。
- 逃跑者点选任务时发送 `track` 命令，参数为任务 `uid`。主机保留 `p.tracked`。抓捕者和观战者的浏览选择留在本地。协议 22 由房间决定主机和世代，普通视图与指定备用恢复快照分发不同。联调时让房间和所有页面加载同一版。
- `interactionTarget(s,p)` 由 HUD 和主机共同使用。范围内已有的长按目标优先，随后为附近救援、携宝交付、范围内追踪任务、最近任务。携宝者不能顺便推进其他任务。数字谜题只向当前题目输入。
- `p.use` 表示按住交互键，`p.useTarget` 只保存数值任务编号或字符串队友 ID。每帧的 `holding` 在主机内临时建立。不要把对象引用放入同步快照，备用主机需要从 JSON 恢复。松键、定身、离线、被抓和完成交互都会解除锁定。

## 验证记录

本轮使用 Windows、Node.js 24 和本机 Chrome。下列命令从仓库根目录执行。在 PowerShell 中可用 `npm.cmd` 代替 `npm`。若安装依赖时跳过了 Puppeteer 浏览器下载，将 `PUPPETEER_EXECUTABLE_PATH` 指向本机 Chrome。

| 检查 | 本轮结果 |
|---|---|
| `npm run build`、比较两个 HTML、`npm test`、`git diff --check` | 通过。两个入口字节一致，地图、海岸、对局、[对局专项](objectives.test.mjs)、[教程](tutorial.test.mjs)与[训练](drills.test.mjs)六组均通过。另有 test:v22 的手感、美术、音画、性能、网络与关卡检查 |
| `node tutorialcheck.mjs` | 通过。邀请直达、移动、改键、提示与按键示范、重试、暂停与键盘恢复、刷新续学、跳过不计完成、进入五门训练及回到普通赛前练习 |
| `node tutorialcheck.mjs --story` | 通过。保留旧存档将 B 技能绑到 2 的情形，不跳步完成七章 17 步，显示 7 / 7 并进入单人大厅 |
| `node lessonplay.mjs` | 通过。实际键鼠完成全部 15 步，含开镜、影跃和暂停保留空间锚点再返回 |
| `node gamecheck.mjs`、分别加 `--multi` 和 `--tour`、`node filecheck.mjs --water` | 单人、双页面追逐及任务追踪、自由探索与御水通过 |
| 另做的本机补测 | 四个任务同点时长按和数字输入只改变一个目标。三会话分设房主、主机和备用主机，主机离开约 15 秒后恢复，同名重入保留个人追踪。三会话脚本已纳入 node hostcheck.mjs。多目标重叠场景另有临时脚本 |

教程的浏览器实测使用本机无头 Chrome 和桌面键鼠输入。已检查首页、长街、桥面、飞行环、追捕、封印、撤离和通关截图。未进行真人新手可用性测试、音量听感评估、触屏全流程或跨浏览器验证。

旧版（497be25，扩图前）曾用工作区外层的评估脚本，按初始种子 `20261219` 对 1+1、2+1、3+1、9+3 四种逃跑者与 AI 数量各模拟 1,000 次开局，固定逃跑方达标触发三门。出口间距不合格由 1,135 局降到 0，开局任务同点由 229 局降到 0。专项测试还单独构造重叠光圈，避免只验证选点。样本不代表线上发生率。跨运营商、九台真机和低配满员性能尚未验证。

## 协作方式

1. **开始。** 在仓库根目录运行 `git status --short --branch`、`git rev-parse --short HEAD`、`git diff --stat` 和 `git diff --cached --stat`。看相关文件的未提交差异，包含未跟踪的新文件。认领一行，写明自己的标识、基线、要改的文件或函数、下一步。
2. **并行。** 不同 Agent 尽量按模块分工。需要同时改同一函数、状态字段或消息格式时，先在本页记录接口、消费者和负责人，再约定改动顺序。表格用于沟通，不能提供互斥锁。共享工作区出现意外差异时先核对来源，不覆盖他人编辑。
3. **集成。** 源码与对应测试一起交接。由一名集成人在合并源码后统一构建 `js/bundle.js`、`index.html` 和 `public/index.html`，避免各人分别生成后手工合并产物。
4. **交接。** 变更接口、遇到阻塞、测试结束或移交任务时，先重读本页，只改相关行。记录实际命令、结果、未覆盖范围、阻塞原因和下一步。区分本地已验证、已提交、已推送和已发布。不要写入凭据、私人房间号或聊天记录。
5. **维护。** 集成人交接时更新页首基线和验证日期。已落地的长期规则移至对应文档，旧轮次只保留仍约束当前开发的决定及其原因。冲突时按任务编号合并，保留未完成的行。

新增任务可直接复制此行。状态可用待认领、进行中、阻塞、待复核、已完成。

```text
| 编号 | 状态 | Agent 标识 | 文件或函数 | 日期 · 分支和基线 · 已做与证据 · 风险或阻塞 · 下一步 |
```

## 代码入口

- [对局规则](js/match.js) 由游戏主机运行。`act` 接收命令，`tick` 推进对局，`final` 开启撤离。[界面与输入](js/game.js) 处理按键、HUD 和同步，[场景标记](js/match-view.js) 绘制地图与光圈。
- [房间信令](js/room.js) 由 [本机入口](serve.mjs) 和 [公网入口](worker.js) 共用。[直连层](js/link.js) 使用 WebRTC。涉及状态字段时检查主机、普通玩家、备用主机和中途加入者的行为。
- [策划案](游戏策划案.md) 描述目标。[任务与事件](docs/任务与事件.md) 和 [开发验收](docs/开发验收.md) 说明可玩范围。行为有分歧时，记录可复现证据与尚待决定的取舍。
