# OMNI × ATS — Trust, Engineered. (v5 · 开源透明档案)

[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/jiangyilun666/jiangyilun666.github.io/badge)](https://scorecard.dev/viewer/?uri=github.com/jiangyilun666/jiangyilun666.github.io)


为 Aether_J 的开源信任基础设施 **ATS V1** 与 **OMNI（Preview）** 制作的电影级宣传前端 + **v5 开源透明档案**。
零构建、零第三方依赖、可离线直接打开：**初始页（Gate）→ 7.2 秒电影片头 → 10 章主叙事（含 OMNI 虚拟体验）→ CHAPTER II · BUILD IN PUBLIC（20 个新区块）→ 电影级结尾名片**。

> **在线预览**：<https://aetherj.xin/>（自定义域名；旧地址 `jiangyilun666.github.io` 会自动 301 跳转）　·　**仓库**：<https://github.com/jiangyilun666/jiangyilun666.github.io>
>
> 本仓库即 GitHub Pages 站点源文件：`index.html` / `style.css` / `app.js` / `v5.css` / `site-v5.js` / `site-data.js` / `feed.xml` / `assets/`；推送到 `main` 后 Pages 自动重新发布。

> **相关 Demo ①**：TrustGate — MCP 信任平面（六层决定 + 可重放证据，浏览器可验）→ <https://aetherj.xin/trustgate/>　·　仓库 <https://github.com/jiangyilun666/trustgate>
>
> **相关 Demo ②**：MCP 工具投毒检测（在线审计台）→ <https://aetherj.xin/mcp-tool-poisoning-audit/>　·　仓库 <https://github.com/jiangyilun666/mcp-tool-poisoning-audit>
>
> 开发者：Aether_J　·　抖音号：78360838791　·　GitHub：[github.com/jiangyilun666](https://github.com/jiangyilun666)

---

## 一、v5 新增（相对 v4，2026-12-20）

**CHAPTER II · BUILD IN PUBLIC（开源透明第二幕）**：v4 的 10 个章节、Gate、7.2 秒片头、WebGL、OMNI 虚拟体验、试闸门、验证实验台、End Card 全部保留；在其后新增 **20 个大型区域**，End Card 编号 10 → 30。总计 **31 个 `<section>`（10 旧 + 20 新 + End）**。

| 幕 | 新增区域（编号 / id） |
| --- | --- |
| **ACT I · 证据与数字** | ⑩ `#build` 开场 · ⑪ `#numbers` 数据墙 · ⑫ `#reverify` 数据复验面板（「点此复验」→ GitHub Actions / 复跑命令 / 终端记录值） · ⑬ `#projects` 项目矩阵（14 个仓库） |
| **ACT II · 进程透明** | ⑭ `#act-build` 开场 · ⑮ `#devlog` 开发日志（6 条真实记录、RSS、邮件订阅） · ⑯ `#changelog` 更新日志（7 张版本卡；Added / Fixed / Removed，含「删掉假实现」） · ⑰ `#roadmap` 路线图（✅ 已完成 / 🔄 进行中 / ⬜ 计划中） |
| **ACT III · 使用与判断** | ⑱ `#act-how` 开场 · ⑲ `#architecture` 架构图（10 个可点节点） · ⑳ `#compare` 诚实对比 + 何时不该用我们 · ㉑ `#use-cases` 谁该用 · ㉒ `#quickstart` 五分钟上手（4 tabs，可复制） · ㉓ `#security-model` 威胁模型（7 条） |
| **ACT IV · 社区与支持** | ㉔ `#act-community` 开场 · ㉕ `#glossary` 术语表（13 词） · ㉖ `#faq` FAQ（8 问） · ㉗ `#contact` 联系与反馈（公开邮箱 `3688079239@qq.com`） · ㉘ `#support` 支持与赞助（爱发电已开通：直接跳转 / 手机扫码 + 完整免责声明弹窗 / [`sponsor-disclaimer.html`](sponsor-disclaimer.html)） · ㉙ `#contributing` 参与 / 许可 / 安全披露 |

- **数据驱动**：`site-data.js` 是唯一内容源（Devlog / Changelog / Roadmap / 复验 claims / 项目矩阵 / FAQ / 术语表 / 架构节点 / 目录）；`site-v5.js` 渲染并接管交互；`v5.css` 负责第二幕样式。**以后写日志只改 `site-data.js`**。
- **导航**：桌面端 = 5 个核心入口 + 「透明 ▾」Mega Menu（四列）；≤820px = 「目录」全屏 TOC（6 组 30 项）；右侧 11 点 → **15 点章节轨**（旧 10 章 + 4 个 ACT + End），hover 显示标题；`app.js` 改为 anchor 委托 + `window.__omniJump`，并对懒加载图片造成的落点偏移做二次校正。
- **动效**：数字 count-up、遮罩标题 reveal、卡片 hover、时间线进度、章节轨/ToC 高亮、终端逐字（可跳过）、Tabs / 手风琴 / 筛选、支持区的模式切换滑块 / 扫码线 / 渐变 sheen / 弹窗入场；除扫码线 `top` 外均为 `transform/opacity`，无新 WebGL、无第三方库；`prefers-reduced-motion` 下全部退化。
- **订阅**：`feed.xml`（RSS 2.0，Devlog + Changelog，15 条）+ 邮件订阅入口；**无后端、不收集邮箱**。
- **日期 / 数字口径**：产品数据截至 **2026-12-20**，赞助页/Devlog 更新于 **2026-12-24**；ATS **2,183** tests（319 + 544 + 368 + 952；另有 2 skipped；第三方建议中的 2,182 未找到出处，本页按 2,183 并注明口径）；下一次 Devlog 不晚于 **2027-01-03**。复验面板对每条记录都标「README / CI 记录值」或「本机实测输出」。
- **联系 / 赞助**：邮箱 `3688079239@qq.com` 公开；**爱发电赞助通道已开通**（2026-12-24 认证通过）：`#support` 提供**直接跳转**（`https://afdian.com/a/aetherj666?utm_source=copylink&utm_medium=link`）与**手机扫码**（`assets/afdian-qr.png`，从爱发电卡片裁剪并校验可解码）两种入口；完整《赞助免责声明》在弹窗（`<dialog id="sponsorLegal">`）与独立页 [`sponsor-disclaimer.html`](sponsor-disclaimer.html) 同步；`#afdian-slot` 保留 `data-sponsor="afdian"` `data-state="live"`。赞助是虚拟性质自愿支持：无实物交付、不购买授权、不承诺 SLA、不因赞助改结论或开放付费墙；支付/订阅/退款由爱发电按其规则处理。
- **赞助区文件**：`index.html#support`（`#afdian-slot`, `data-sponsor="afdian"`, `data-state="live"`）+ `sponsor.css` + `site-v5.js` 的 `initSponsor`（模式切换 / 键盘导航 / 弹窗 / 背景点击关闭）+ `assets/afdian-qr.png`（560×547，45 KB，从爱发电卡片裁剪）+ `sponsor-disclaimer.html`（与弹窗同一套 7 节条款）。`#support` 下方保留「钱花在哪 / 承诺 / 现在就能帮的 3 件事」。
- **验证**：`node --check app.js site-v5.js site-data.js`；`node tools/build-feed.mjs`；本地 `python -m http.server` + Playwright（1440×1080 / 1024×768 / 390×844）；截图见 `screenshots/`（`d-v5-*` / `t-v5-*` / `m-v5-*`，本次含 `*-sponsor-jump/qr/legal` 与 `d-v5-sponsor-page`）；已实测直接链接 / 二维码可解码 / 复制 / 键盘切换 / ESC 与背景点击 / 独立页无横向溢出 / `prefers-reduced-motion`。

---

## 一·旧、v4 新增（相对 v3）

| 类别 | v4 新增内容 |
| --- | --- |
| **OMNI 虚拟体验**（核心新增，`#omni-demo`） | 把「OMNI 网页版」搬到宣传页里：一个可交互的脚本化 OMNI 应用界面（侧栏 + 对话 + Trust OS 状态栏）。**滚动到该区，输入框自动逐字填入「你是什么？」，自动发送并回复；随后自动填入「你能干什么？」并回复**；之后完全交给你 |
| **虚拟体验的交互** | 6 个快捷问题 + 任意输入（关键词路由）：「审查待合并的 PR」→ 预演计划 → 自动执行 → 回执；「给项目群发一条消息」→ 高风险审批卡 → **批准并执行 / 拒绝 / 模拟批准后参数被改（TOCTOU）** 三条分支；「读通讯录 → 发邮件」→ 序列/污点拦截 `SEC_SEQUENCE_BLOCKED`；「看看证据包」→ Evidence Pack v2 五级打勾 → `VERIFIED`；「你是什么 / 你能干什么」→ 介绍与能力卡；其他输入 → 引导文案。右侧 **TRUST OS** 栏实时同步 guard / decision / risk / receipt / evidence 与脱敏事件；`↻ 重播演示` / `＋ 新对话` 可重置并重播 |
| **问题卡可展开** | 首页 4 张失灵卡可点击 / 回车展开「解法 → agent-supply / omni-guard / omni-receipt」，再次点击收起 |
| **ATS 画廊导航** | 新增 `01–04` 组件按钮：点击平滑滚动到对应卡片（水平画廊自动定位），滚动时当前组件按钮自动高亮 |
| **章节重排** | 新增 `04 — TRY OMNI`，其余顺延：05 Trust OS、06 试闸门、07 证据链、08 验证、09 诚实、10 End Card；导航与右侧章节指示器同步 |
| **细节** | Gate 顶部与页脚标注 V4；导航在中等宽度自动收紧；demo 完整移动端适配；审批卡头部/参数在窄屏重排 |

> 上一版（v3）已具备：Gate 初始页、7.2 秒片头（HUD / 合成音效 / 全屏 / 静音）、试闸门九层交互、验证实验台、ATS 样本切换、5 张真实 OMNI 截图展示、自定义光标、回到顶部环形进度、Hero 打字机、生命周期流程、可点击篡改芯片、End Card 等。

---

## 二、OMNI 虚拟体验（重点）

位置：正片 `#omni-demo`（OMNI 章节之后、Trust OS 之前），导航「试 OMNI」。

### 自动演示
进入视口后（≥32% 可见）自动开始：
1. 输入框逐字打出 `你是什么？` → 停顿 → 自动发送 → 显示 Omni 自我介绍 + 3 张能力卡；
2. 再逐字打出 `你能干什么？` → 自动发送 → 6 张能力卡（审查 PR / 发消息 / 读通讯录→发邮件 / 证据包 / 本地模型 / 整理收件箱）；
3. 提示「现在轮到你 · 点上面的问题，或直接输入」，停止自动。任意用户输入/点击都会立即接管（取消自动）。

### 交互剧本
| 触发 | 发生什么 |
| --- | --- |
| 「审查待合并的 PR」/ 输入含 PR、审查、评审 | 预演 3 步（低 / 低 / 中风险·可逆）→ 自动批准执行 → 文字结果 + **AGENT ACTION RECEIPT**（双签、evidenceId、auditAnchor）；Trust 栏：ALLOW / 已签发 |
| 「给项目群发一条消息」/ 输入含 消息、群、发送、QQ | 预演（解析接收方 → 发送）→ 风险层 `APPROVAL_REQUIRED` → **审批卡**（参数 + 指纹 `a91f…4c2e` + 高风险/不可逆/外发标签）：<br>· 批准并执行（ES256）→ 已执行 + 回执；<br>· 拒绝 → 已拒绝、未调用工具；<br>· 模拟：批准后参数被改 → `APPR_PARAMS_CHANGED`（参数层）拦截 + 说明 |
| 「读通讯录 → 发邮件」/ 输入含 通讯录、邮件、外发、序列 | 预演 3 步 → 跨调用污点命中 → **`SEC_SEQUENCE_BLOCKED`**（第 4 层 序列/污点）拦截卡；没有发送任何邮件 |
| 「看看证据包」/ 输入含 证据、回执、验证 | **Evidence Pack v2**：signed supply / guard anchor / receipt / witnesses 2-of-3 / timestamp 五级依次打勾 → `VERIFIED · 2/3 quorum · 13 checks`；Trust 栏：已验证 |
| 「你是什么？/ 你能干什么？」 | 介绍 / 能力卡（6 项） |
| 输入含 参数、TOCTOU、指纹、调包 | 解释 + `APPR_PARAMS_CHANGED` 拦截卡，并提示可用审批卡里的「模拟：批准后参数被改」亲手触发 |
| 其他任意输入 | 说明这是本地脚本化演示，列出可试问题 |
| `↻ 重播演示` / `＋ 新对话` | 清空对话与 Trust 栏，重新自动演示 |
| 点击侧栏/快捷问题/回车/发送按钮 | 快捷问题 = 填入并发送；回车发送；用户输入自动取消自动演示 |

### 诚实标注（页面内多处）
- 标题下、演示窗口 chrome、Trust 栏、输入框下方、章节脚注均写明：**虚拟体验 / 脚本化演示 / 不连接服务 / 不调用模型 / 不发送消息 / 不运行真实策略与密码学**；
- 每个演示卡片带「演示」或「演示映射」小字；
- 章节脚注直链真实仓库：真实 OMNI 是 Electron 桌面应用（Preview），见 [github.com/jiangyilun666/omni](https://github.com/jiangyilun666/omni)。

---

## 三、体验结构（v5：主叙事 10 章 + 第二幕 20 区 = 30 个编号区块）

> 下表是 v4 的 10 章；v5 在 09 HONEST 与 End Card 之间插入 CHAPTER II（见「一、v5 新增」），End Card 编号改为 30。

| 章节 | 内容 |
| --- | --- |
| Hero | 打字机 6 句循环、三组速览、材质切换、仓库跑马灯、自定义光标 |
| 01 THE PROBLEM | 4 张失灵卡（自动扫光；**点击展开「解法」**） |
| 02 ATS · V1 | **组件导航 01–04** + 水平滚动画廊（自动迷你演示；`supply` 可切换 malicious / safe）→ **生命周期四段流程** → 统计 → 原则 |
| 03 OMNI · Preview | 五步流程 → 6 张能力卡 → **5 张真实界面截图展示**（自动轮播 / 手动切换 / 3D 倾斜）→ Preview 诚实边界 |
| 04 TRY OMNI | **OMNI 虚拟体验**（本版核心） |
| 05 TRUST OS | 6 张 Bento 卡（3D 倾斜 + 聚光）、九层闸门循环、回执链循环、全部数字与边界 |
| 06 试闸门 | 4 场景 × 九层评估 × 决策卡 × 实时日志（交互） |
| 07 证据链 | 四节点 + 公式 + assurance + **可点击篡改芯片 + 验证实验台** + 证明/不证明 |
| 08 VERIFICATION | 6 行数字滚动 + 流光进度条 |
| 09 HONEST | 我们不说 / 我们说 + 跑马灯 |
| 10 END CARD | 粒子光场 + 玻璃金属名牌（逐字银色姓名、金色签名、11 位翻牌 + 复制、GitHub、仓库芯片） |

### 键盘与快捷

| 键 | 作用 |
| --- | --- |
| `空格` / `Enter` | Gate：播放 7 秒片头；问题卡：展开/收起；按钮：触发 |
| `Esc` | 片头中跳过 |
| `M` / `F` | 片头中静音 / 全屏（也可点 `♪` / `⛶`） |
| 演示输入框 `Enter` | 发送 |
| `Tab` | 遍历所有按钮 / 选项卡 / 篡改芯片 / 演示输入框 |

---

## 四、文件结构

```
omni-trust-site/
├─ index.html          页面结构：Gate + 片头 + 主叙事 10 章 + CHAPTER II 20 区 + End Card（30）
├─ style.css           v4 视觉系统 / 片头 / 交互组件 / 虚拟体验 / End Card / 响应式
├─ v5.css              v5 第二幕 + Mega Menu / 移动目录 / 章节轨 / 复验面板 / 时间线 / 组件 / reduced-motion
├─ app.js              v4 状态机 / WebGL / Canvas FX / 试闸门 / 验证实验台 / 虚拟体验；v5 只加 anchor 委托 + __omniJump
├─ site-data.js        v5 唯一内容源（devlog / changelog / roadmap / claims / repos / faq / glossary / arch / toc）
├─ site-v5.js          v5 渲染与交互（复验终端、筛选、tabs、手风琴、TOC、mega、rail、count-up、reveal、deep link）
├─ feed.xml            RSS 2.0（由 tools/build-feed.mjs 从 site-data.js 生成）
├─ tools/build-feed.mjs  RSS 生成脚本（零依赖，可选运行）
├─ assets/omni/        5 张真实 OMNI 截图（agents / approval / tasks / digest / chat）
├─ CNAME               自定义域名（aetherj.xin）
├─ 404.html            自定义 404 页（GitHub Pages 自动使用）
├─ sitemap.xml / robots.txt / .nojekyll
├─ README.md           本文件
└─ screenshots/        实测截图（d-v4-* / m-v4-* 旧版；d-v5-* / t-v5-* / m-v5-* 本次；d-* / m-* / live-* 为 TrustGate / MCP 审计归档）
```

### 打开 / 部署

```bash
# 方式一：直接双击 index.html（file:// 可运行，无构建）
# 方式二：本地服务
python -m http.server 8080   # http://localhost:8080
# 方式三：线上（已配置好）：https://aetherj.xin/ —— git push origin main 即自动发布
```

### 后续更新（不烦）

**这个文件夹本身就是线上仓库**（`git remote` 指向 `jiangyilun666/jiangyilun666.github.io`），没有构建步骤、没有依赖安装、没有 CI 配置要维护：改完 → 推送 `main` → 约 1 分钟自动上线，HTTPS 证书自动续期。

| 你想改什么 | 怎么做 | 耗时 |
| --- | --- | --- |
| **写 Devlog / Changelog / Roadmap** | 改 `site-data.js` → 可选 `node tools/build-feed.mjs` 重新生成 `feed.xml` → push | 约 1 分钟 |
| **加一条「数据复验」** | 在 `site-data.js` 的 `claims[]` 加一条（数字 / 口径 / 命令 / GitHub Actions 链接 / 记录值）→ push | 约 1 分钟 |
| **维护爱发电赞助** | 已开通：直接跳转 + 扫码双入口在 `index.html#support`；二维码在 `assets/afdian-qr.png`；免责声明同时写在弹窗与 `sponsor-disclaimer.html`（两处需同步）；改动后在 Devlog 写一条 | 约 2 分钟 |
| **更新下一期 Devlog 日期** | 改 `site-data.js` 的 `nextDevlog`（当前 2027-01-03） | 几秒 |
| 改文案 / 数字 / 链接 | 在 GitHub 网页打开 `index.html`（或 `README.md`）→ 铅笔图标 → 改 → **Commit changes** | 约 1 分钟上线 |
| 改样式 / 交互 / 内容结构 | 本地改 `index.html` / `style.css` / `app.js` → 双击 `index.html` 预览 → `git add -A && git commit -m "..." && git push` | 约 1 分钟上线 |
| 不想碰代码 | 直接把要改的内容告诉 AI（例如「把 7.2s 改成 8s」「加一节 XX」），让 AI 改并推送 | 0 操作 |
| 更新截图 | 替换 `screenshots/` 里的 PNG（或加新图），push 即可 | 约 1 分钟上线 |

**只要记住 4 件事**：
1. **不要删除 `CNAME` 文件**（内容 `aetherj.xin`）——自定义域名靠它；`sitemap.xml` / `robots.txt` / `.nojekyll` 同理留着即可。
2. 图片放 `assets/` 或 `screenshots/`，用相对路径引用（例如 `assets/omni/agents.png`）；不要引用外链资源，站点才能离线打开。
3. 推送前可选的 10 秒自检：`node --check app.js && node --check site-v5.js && node --check site-data.js` + 浏览器打开 `index.html` 点一遍（Gate → 片头 → 试闸门 → 试 OMNI → 结尾名片）。
4. **会变的内容只改 `site-data.js`**（Devlog / Changelog / Roadmap / claims / repos / FAQ / 术语表 / 架构节点）；数字口径以页面标注为准（ATS 2,183；2 skipped；agent-deal 覆盖率未重测）。

> 目录里的 `404.html` 是自定义 404 页（GitHub Pages 自动使用）；`screenshots/`、`README.md` 不会影响站点运行，只是文档与归档。

### 调整入口

- **OMNI 虚拟体验**：`index.html` `#omni-demo`（`.demo-app` / `.da-*` / `#demoChat` / `#demoInput` / `#demoChips` / `#trGuard` 等）；`app.js` `initOmniDemo()`：
  - `scenes`：`what / caps / pr / qq / seq / evidence / toctouExplain / fallback` 各场景回复（可改文案、风险、回执）；
  - `route(text)`：输入关键词 → 场景；
  - `approval()` / `receipt()` / `blocked()` / `evidenceCard()` / `plan()` / `caps()`：卡片模板；
  - 自动演示在 `autoPlay()`（改 `autoType('你是什么？')` / `autoType('你能干什么？')` 即可换自动问题，或改 `chips` 快捷问题）。
- **自动演示触发**：`initOmniDemo()` 末尾的 IntersectionObserver（`threshold: 0.32`）。
- **问题卡解法**：`index.html` `.p-card` 内 `.p-fix`；`app.js` `initProblemCards()`。
- **ATS 画廊导航**：`index.html` `.gal-nav`；`app.js` `initGalNav()`；高亮逻辑在 `updateScrollDriven` 的 `galBtns` 段。
- **片头**：`const T = 7.2;`、`camStatic`、`*Keys`、`captions`、`updateFilm`（标题 5.74 / 黑边 6.45 / 正片 6.64）；音效 `startAudio()`。
- **试闸门 / 验证实验台 / 展示区 / 结尾名片**：`initPlayground()` / `initVerifyLab()` / `initShowcase()` / `initEndCard()`。
- **调试钩子**：`window.__site`（`pause / resume / gateAt(t) / filmAt(t) / finishIntro() / pageAt(y) / audioInfo()`），仅用于确定性截图与调试，可整块删除。
- **纯展示**（保留上一层叠字）：v3 的 Gate、片头、End Card、试闸门、验证实验台、真实截图层均保留；v4 只做**新增 + 重排**。

---

## 五、实测（Windows 11 · Edge 158 无头 · 真实 GPU ANGLE/D3D11）

### v5（2026-12-20，1440×900 / 1024×768 / 390×844）

- 31 个 `<section>`（10 旧 + 20 新 + End）；动态渲染：wall 6 / claims 11 / repos 14 / devlog 6 / changelog 7 / roadmap 7+6+6 / faq 8 / glossary 13 / arch 10 节点 / TOC 30 项。
- 交互：Mega Menu 开合与跳转；claims 筛选（TrustGate 4 项）+ 切换 + 终端逐字 / 跳过 / 复制；repos 筛选；devlog 标签筛选（TrustGate 2 条）；changelog 筛选（OMNI 1 条）；架构节点切换（receipt → 详情）；tabs 点击 + 方向键；FAQ / 威胁手风琴（互斥）；邮箱 / 命令复制；移动端「目录」打开 → 点 `#devlog` → 关闭并跳转；深链 `#faq` 落点 0px；reduced-motion 下数字直接终值、终端直接完整、reveal 无位移。
- 无 console error、无 404 资源请求；1440 / 1024 / 390 停稳后 `scrollWidth === innerWidth`；全页 reveal 走完后无未显示项。
- **性能（live，Edge 无头，Windows 11）**：片头长任务为 v4 既有（headless 下 WebGL 编译；对照 v4 3.6s / v5 0.88s，均发生在片头阶段，v5 未新增）；Home 状态交互（Mega / claims / 终端 / FAQ / Tabs / 架构图）**0 个 >50ms 长任务**；快速程序化走页偶发 1 次 ~60ms（大图解码）；长距离平滑锚点滑动 headless 实测约 **49 fps**（真实 GPU / 正常滚动下更高）。
- 诚实说明：① headless 下合成层动画（旧站 End Card aura、跑马灯、ATS 横向画廊，以及 v5 四幕 glow 浮动）会让瞬时 `documentElement.scrollWidth` 偶尔读到 > 视口的值（最高约 1543/1440；停稳后恢复到 1440/1440，无可见横向滚动——body 已隐藏横向滚动，v5 新区块另设 `overflow-x: clip`）；这是瞬时读数而非持久溢出，但如实记录；② 移动端模拟中程序化平滑滚动期间偶尔短暂报告布局视口宽度波动（停稳与截图为 390/390）；真实触屏滚动不受自定义 wheel 逻辑影响。


- 1440×900 与 390×844：**无 JS 报错、无横向溢出**（`scrollWidth === innerWidth`，全页滚动过一遍）。
- 虚拟体验（桌面 + 移动）：
  - 滚动到 `#omni-demo` → 输入框自动出现 `你是什么？` → 自动发送 → 回复 + 能力卡；随后 `你能干什么？` → 回复 + 6 卡；提示「现在轮到你」；
  - 快捷问题 / 任意输入：PR → plan + receipt；QQ 消息 → approval → 「批准并执行」→ 已批准 + 回执 + Trust 栏 `APPROVED` / `已签发`；「读通讯录 → 发邮件」→ `SEC_SEQUENCE_BLOCKED`；「看看证据包」→ 5 级打勾 + `VERIFIED` / `已验证`；自定义输入「参数被改」→ `APPR_PARAMS_CHANGED`；审批卡「模拟：批准后参数被改」→ 拦截卡；`↻ 重播演示` → 清空并重新自动演示；
  - 移动端：侧栏与 Trust 栏隐藏、聊天区 470px 内滚动、快捷问题换行、审批卡按钮与说明正常。
- 其它交互：问题卡点击/回车展开收起（`aria-expanded` 同步）；ATS 导航点击定位到第 3 张卡（`hTrack` 平移 + 按钮高亮）；试闸门 `seq` / `send` / `toctou` 分支；验证实验台 `witness` 篡改 → 第 4 级失败；ATS `safe.py` 切换；End Card 复制、回到顶部等均通过（v3 回归）。
- 降级：无 `AudioContext` 隐藏声音按钮；WebGL 不可用隐藏画布；`prefers-reduced-motion` 下自动打字跳过、循环动画停止。

---

## 六、诚实边界（内容与页面本身）

- **OMNI 虚拟体验是脚本化演示**：不是真实 OMNI 构建，不连接网络、不调用真实模型、不执行任何工具、不发送任何消息；对话、审批、回执、证据均为前端脚本生成的演示数据（`agent-ada · demo`、`a91f…4c2e`、`9a5d9d8d…6f90` 等为示例）。
- 演示中的策略判定、payload 名、证据结构映射自仓库测试语义（omni-guard 层序 / `SEC_SEQUENCE_BLOCKED` / `APPR_PARAMS_CHANGED` / `approval_required`；omni-evidence-demo 的 6/6 篡改、五级 assurance、46/46 一致），但**不运行真实策略引擎或真实密码学**，不构成安全评估。真实规则见 `omni-guard`（75 tests、92,160 states、11/11、6/6、`npm run formal`）与 `omni-evidence-demo`（`node demo/run.mjs`）。
- 页面数字来自各仓库当前实际运行结果（ATS 319 / 544 / 368 / 952 → 2,183；omni-guard 75 tests、92,160 states、11/11、6/6、11,296 序列 / 45,184 转移 / 8/8；omni-receipt 233 tests、130/130 conformance、13 schemas、TS × Python 46/46；omni-evidence-demo 73 assertions、6/6 tamper、Python verifier 92 tests、46/46 + 10/10；omni-trust 11 tests / 119 assertions；omni-connector-contract 30 tests / 21 issue codes；omni-model-sign 4 tests；OMNI 18 routes / axe 0 / 74 screenshots / 首次可交互 290ms），不是第三方审计。
- 5 张真实截图来自 `omni/docs/shots`（预览版界面），仅说明界面形态；截图内「真实：无 · 仅演示」等原始提示如实保留。
- 试闸门与验证实验台同样是前端可视化演示，不运行真实策略 / 密码学。
- OMNI 为 `1.0.0-alpha.1` Preview：无签名安装包、无自动更新、无商业发布；仅 Windows 11 真机验证；GitHub / Notion / Gitea / OneBot 协议用本机回环替身测试，未对真实在线服务发起调用；Gmail 仅连接演示，微信仅草稿辅助；CI 中部分目录审计与服务端检查仍需 WebKit 分片。
- ATS V1 四个组件均为参考实现，未经第三方审计；agent-deal 覆盖率本轮未重测。
- 证据链：一致性 ≠ 签发者诚实；TSA 为 pinned key 测试 TSA（不做 X.509 链/CRL 校验）；多签是 m-of-n 而非 FROST；无 gossip / 公共透明日志。
- 页面没有虚构客户、融资、认证、用户量或生产使用数据；`agent-ada`、`alice@example.com`、`a91f…4c2e`、`c03e…9f11` 等为说明性示例。
- **v5 的 Devlog / Changelog / Roadmap 是手写维护**：截至 2026-12-24 共 7 条 Devlog；更新节奏是承诺，不是自动生成；若停更，日志会显示停滞——这正是公开日志的意义。
- **v5 的复验面板不在浏览器里跑测试**：它打开真实 GitHub Actions / 结果文件，或给出可复制命令；终端输出明确标注「README / CI 记录值」或「本机实测输出」；数字口径以页面标注为准（2,183；2 skipped；agent-deal 覆盖率未重测）。
- **支持 / 赞助**：爱发电已开通（`https://afdian.com/a/aetherj666`）。赞助为虚拟性质自愿支持、无实物交付；不构成商品买卖/商业服务采购/投资建议/金融产品/股权或收益承诺；不购买软件授权，不构成定制开发、商业托管、SLA 或必然技术支持；不改变开源许可、安全结论与审计状态；不承诺路线图日期。支付、订阅、扣款、退款、隐私与账号服务由爱发电平台按其规则处理；未成年人须经监护人知情并同意。完整条款见 `sponsor-disclaimer.html` 与弹窗。二维码取自创作者提供的爱发电卡片，已校验可解码；如扫码异常请用直接跳转入口。
- **架构图是职责图，不是部署拓扑**；各仓库可单独采用。
- v5 的 FAQ 许可说明：Apache-2.0 / MIT；可商用（按许可证），但全部参考实现、未经第三方审计，不提供担保 / 合规认证。

---

开发者 **Aether_J** · 抖音号 **78360838791** · GitHub **github.com/jiangyilun666**

仓库：`agent-contract` · `agent-supply` · `agent-sandbox` · `agent-deal` · `omni` · `omni-guard` · `omni-receipt` · `omni-trust` · `omni-model-sign` · `omni-connector-contract` · `omni-evidence-demo`