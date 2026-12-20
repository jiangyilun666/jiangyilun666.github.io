# OMNI × ATS — Trust, Engineered. (v4)

为 Aether_J 的开源信任基础设施 **ATS V1** 与 **OMNI（Preview）** 制作的电影级宣传前端。
零构建、零第三方依赖、可离线直接打开：**初始页（Gate）→ 7.2 秒电影片头 → 带「OMNI 虚拟体验」的滚动叙事正片 → 电影级结尾名片**。

> **在线预览**：<https://aetherj.xin/>（自定义域名；旧地址 `jiangyilun666.github.io` 会自动 301 跳转）　·　**仓库**：<https://github.com/jiangyilun666/jiangyilun666.github.io>
>
> 本仓库即 GitHub Pages 站点源文件：`index.html` / `style.css` / `app.js` / `assets/`；推送到 `main` 后 Pages 自动重新发布。

> **相关 Demo ①**：TrustGate — MCP 信任平面（六层决定 + 可重放证据，浏览器可验）→ <https://aetherj.xin/trustgate/>　·　仓库 <https://github.com/jiangyilun666/trustgate>
>
> **相关 Demo ②**：MCP 工具投毒检测（在线审计台）→ <https://aetherj.xin/mcp-tool-poisoning-audit/>　·　仓库 <https://github.com/jiangyilun666/mcp-tool-poisoning-audit>
>
> 开发者：Aether_J　·　抖音号：78360838791　·　GitHub：[github.com/jiangyilun666](https://github.com/jiangyilun666)

---

## 一、v4 新增（相对 v3）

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

## 三、体验结构（10 个正片章节）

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
├─ index.html          页面结构与全部内容（Gate + 片头 + 10 章节，含 OMNI 虚拟体验）
├─ style.css           视觉系统 / 片头 / 交互组件 / 虚拟体验 / End Card / 响应式
├─ app.js              状态机 / WebGL / Canvas FX / Web Audio / 光标 / 试闸门 / 验证实验台 / 虚拟体验
├─ assets/omni/        5 张真实 OMNI 截图（agents / approval / tasks / digest / chat）
├─ CNAME               自定义域名（aetherj.xin）
├─ 404.html            自定义 404 页（GitHub Pages 自动使用）
├─ sitemap.xml / robots.txt / .nojekyll
├─ README.md           本文件
└─ screenshots/        实测截图（d-v4-* 桌面 1440×900；m-v4-* 移动 390×844）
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
| 改文案 / 数字 / 链接 | 在 GitHub 网页打开 `index.html`（或 `README.md`）→ 铅笔图标 → 改 → **Commit changes** | 约 1 分钟上线 |
| 改样式 / 交互 / 内容结构 | 本地改 `index.html` / `style.css` / `app.js` → 双击 `index.html` 预览 → `git add -A && git commit -m "..." && git push` | 约 1 分钟上线 |
| 不想碰代码 | 直接把要改的内容告诉 AI（例如「把 7.2s 改成 8s」「加一节 XX」），让 AI 改并推送 | 0 操作 |
| 更新截图 | 替换 `screenshots/` 里的 PNG（或加新图），push 即可 | 约 1 分钟上线 |

**只要记住 3 件事**：
1. **不要删除 `CNAME` 文件**（内容 `aetherj.xin`）——自定义域名靠它；`sitemap.xml` / `robots.txt` / `.nojekyll` 同理留着即可。
2. 图片放 `assets/` 或 `screenshots/`，用相对路径引用（例如 `assets/omni/agents.png`）；不要引用外链资源，站点才能离线打开。
3. 推送前可选的 10 秒自检：`node --check app.js` + 浏览器打开 `index.html` 点一遍（Gate → 片头 → 试闸门 → 试 OMNI → 结尾名片）。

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

---

开发者 **Aether_J** · 抖音号 **78360838791** · GitHub **github.com/jiangyilun666**

仓库：`agent-contract` · `agent-supply` · `agent-sandbox` · `agent-deal` · `omni` · `omni-guard` · `omni-receipt` · `omni-trust` · `omni-model-sign` · `omni-connector-contract` · `omni-evidence-demo`
