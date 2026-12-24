/* ============================================================
   AETHER · SITE DATA (v5)
   所有会变的内容都在这里：Devlog / Changelog / Roadmap / 复验数字 /
   项目矩阵 / FAQ / 术语表 / 架构节点。
   更新方式：改本文件 → 可选 `node tools/build-feed.mjs` 重新生成 feed.xml → push main。
   事实口径：2026-12-20。每条 claim 的“记录值”来自各仓库 README / CI / 本机实测，
   终端输出在卡片上明确标注为“README / CI 记录值”或“本机实测输出”。
   ============================================================ */
window.AETHER_V5 = {
  updated: '2026-12-20',
  nextDevlog: '2027-01-03',
  email: '3688079239@qq.com',

  /* ---------- 数据墙（#numbers） ---------- */
  wall: [
    { value: 2183, suffix: '', label: 'ATS tests', note: '4 仓合计：319 + 544 + 368 + 952；另有 2 skipped', claim: 'ats-tests' },
    { value: 97.4, suffix: '%', decimal: 1, label: '三仓覆盖率均值', note: '97.32 / 97.77 / 97.09；agent-deal 本轮未重测', claim: 'ats-coverage' },
    { value: 961, suffix: '', label: 'OMNI assertions', note: '71 test files；10 项凭据门控跳过（10 credential-gated skipped）', claim: 'omni-checks' },
    { value: 24, suffix: '', label: 'TrustGate tests', note: '11/11 决策重放 · 7/7 篡改被拒 · 真实 server 3/3', claim: 'trustgate-tests' },
    { value: 73, suffix: '', label: 'Evidence Demo assertions', note: '6/6 篡改被拒 · 独立 Python 验证器 92 tests', claim: 'evidence-demo' },
    { value: 14, suffix: '', label: '公开仓库与 Demo', note: '11 个信任栈仓库 + TrustGate + MCP 审计 + 本站', claim: 'projects' }
  ],

  /* ---------- 数据复验（#reverify） ---------- */
  claims: [
    {
      id: 'ats-tests', cat: 'ATS', value: '2,183', label: 'ATS 测试总数',
      def: '四个 ATS 仓库的 pytest 通过数之和；agent-deal 另有 2 项 skipped。',
      source: 'agent-contract 319 · agent-supply 544 · agent-sandbox 368 · agent-deal 952',
      note: '不是基准测试，不是第三方审计；以各仓库当前 CI / 本地运行结果为准。',
      primary: { label: '点此复验 · agent-contract CI ↗', href: 'https://github.com/jiangyilun666/agent-contract/actions/workflows/ci.yml' },
      links: [
        { label: 'agent-supply CI ↗', href: 'https://github.com/jiangyilun666/agent-supply/actions/workflows/ci.yml' },
        { label: 'agent-sandbox CI ↗', href: 'https://github.com/jiangyilun666/agent-sandbox/actions/workflows/ci.yml' },
        { label: 'agent-deal CI ↗', href: 'https://github.com/jiangyilun666/agent-deal/actions/workflows/ci.yml' }
      ],
      terminal: {
        label: 'README / CI 记录值',
        cmd: ['# 四个仓库各自运行', 'cd agent-contract && python -m pytest -q', 'cd agent-supply && python -m pytest -q', 'cd agent-sandbox && python -m pytest -q', 'cd agent-deal && python -m pytest -q'],
        out: ['agent-contract  319 passed', 'agent-supply    544 passed', 'agent-sandbox   368 passed', 'agent-deal      952 passed, 2 skipped', '合计            2,183 passed (+2 skipped)']
      }
    },
    {
      id: 'ats-coverage', cat: 'ATS', value: '97.4%', label: '三仓覆盖率均值',
      def: 'agent-contract / agent-supply / agent-sandbox 的覆盖率均值（97.32 / 97.77 / 97.09）；agent-deal 本轮未重测，CI 门禁 95%。',
      source: 'agent-contract 97.32% · agent-supply 97.77% · agent-sandbox 97.09%',
      note: '覆盖率不是正确性证明；它只说明测试走过了哪些分支。',
      primary: { label: '点此复验 · agent-supply CI ↗', href: 'https://github.com/jiangyilun666/agent-supply/actions/workflows/ci.yml' },
      links: [
        { label: 'agent-contract CI ↗', href: 'https://github.com/jiangyilun666/agent-contract/actions/workflows/ci.yml' },
        { label: 'agent-sandbox CI ↗', href: 'https://github.com/jiangyilun666/agent-sandbox/actions/workflows/ci.yml' },
        { label: 'agent-deal README ↗', href: 'https://github.com/jiangyilun666/agent-deal' }
      ],
      terminal: {
        label: 'README / CI 记录值',
        cmd: ['# 覆盖率输出取决于各仓库 pytest 配置', 'cd agent-supply && python -m pytest -q', '# 其余仓库同：见各自 README'],
        out: ['agent-contract  97.32%', 'agent-supply    97.77%', 'agent-sandbox   97.09%', 'agent-deal      本轮未重测（CI 门禁 95%）', '三仓均值        97.4%']
      }
    },
    {
      id: 'omni-checks', cat: 'OMNI', value: '961', label: 'OMNI assertions',
      def: 'OMNI preview 的 71 个测试文件里的断言通过数；10 项凭据门控检查被跳过，3 个文件需要真实凭据。',
      source: 'omni 1.0.0-alpha.1 preview · 18 routes axe 0 · 74 screenshots',
      note: '首版 alpha（2026-12-13）是 20 个测试文件 456 checks；目前 87/100 路线图项完成（5 项带保留说明，8 项 partial/未开始）。仍是 alpha：无签名安装包、无自动更新、未对真实在线服务发起调用。',
      primary: { label: '点此复验 · omni CI ↗', href: 'https://github.com/jiangyilun666/omni/actions/workflows/ci.yml' },
      links: [{ label: 'omni README ↗', href: 'https://github.com/jiangyilun666/omni' }],
      terminal: {
        label: 'README / CI 记录值',
        cmd: ['cd omni', 'npm ci', 'npm run verify'],
        out: ['typecheck ✓ · tests ✓ · docs ✓ · machines ✓ · build ✓', '961 assertions passing · 71 test files', '10 credential-gated checks skipped · 3 files need real credentials']
      }
    },
    {
      id: 'trustgate-tests', cat: 'TrustGate', value: '24', label: 'TrustGate tests',
      def: '策略引擎、审批绑定、gateway 端到端、跨验证器与篡改、真实 filesystem 策略（node --test）。',
      source: 'trustgate v0.1.0 + real-client validation',
      note: '24 tests 覆盖的是已写下的规则与已知边界；不是形式化证明。',
      primary: { label: '点此复验 · TrustGate CI ↗', href: 'https://github.com/jiangyilun666/trustgate/actions/workflows/pages.yml' },
      links: [{ label: 'TrustGate README ↗', href: 'https://github.com/jiangyilun666/trustgate' }],
      terminal: {
        label: '本机实测输出（2026-12-20）',
        cmd: ['cd trustgate', 'node --test'],
        out: ['tests 24', 'pass 24', 'fail 0']
      }
    },
    {
      id: 'trustgate-replay', cat: 'TrustGate', value: '11/11', label: '决策重放一致',
      def: '合成 demo 会话 11 次调用：Node 验证器用策略快照 + 调用 + 审批把每个决定重算一遍，逐条一致；独立 Python 验证器同样 VERIFIED。',
      source: 'demo/out/evidence.json · verify-node.json · verify-python.json',
      note: '3 allow · 6 deny · 2 approval_required；7 种篡改 7/7 被两种验证器拒绝。',
      primary: { label: '点此复验 · TrustGate CI ↗', href: 'https://github.com/jiangyilun666/trustgate/actions/workflows/pages.yml' },
      links: [
        { label: 'evidence.json ↗', href: 'https://github.com/jiangyilun666/trustgate/blob/main/demo/out/evidence.json' },
        { label: 'verify-python.json ↗', href: 'https://github.com/jiangyilun666/trustgate/blob/main/demo/out/verify-python.json' }
      ],
      terminal: {
        label: '本机实测输出（2026-12-20）',
        cmd: ['node bin/trustgate.mjs verify \\', '  --evidence demo/out/evidence.json \\', '  --public-key keys/issuer.pub.json'],
        out: ['✓ decision replay (11/11 decisions reproduced)', 'RESULT: VERIFIED — evidence is intact, signed and every decision reproduces']
      }
    },
    {
      id: 'trustgate-tamper', cat: 'TrustGate', value: '7/7', label: '篡改被拒（Node + Python）',
      def: '改参数 / 改决定 / 改策略快照 / 删最后一条 / 断哈希链 / 改签名 / 移除审批 → 两个独立验证器全部拒绝。',
      source: 'src/tamper.mjs · demo/tamper.mjs · demo/out/tamper-report.json',
      note: '篡改被拒 ≠ 能防住所有攻击；它说明证据链的检查真的在工作。',
      primary: { label: '点此复验 · TrustGate CI ↗', href: 'https://github.com/jiangyilun666/trustgate/actions/workflows/pages.yml' },
      links: [{ label: 'tamper-report.json ↗', href: 'https://github.com/jiangyilun666/trustgate/blob/main/demo/out/tamper-report.json' }],
      terminal: {
        label: '本机实测输出（2026-12-20）',
        cmd: ['cd trustgate', 'node demo/tamper.mjs'],
        out: ['clean evidence: Node VERIFIED · Python VERIFIED', 'tamper cases rejected by both verifiers: 7/7']
      }
    },
    {
      id: 'trustgate-real', cat: 'TrustGate', value: '3/3', label: '真实 MCP server 实测',
      def: '标准 stdio MCP 客户端 → TrustGate → 官方 @modelcontextprotocol/server-filesystem（真实磁盘读写）。read_file(README.md) 放行；read_file(.ssh/id_rsa) 与数组参数 read_multiple_files 被 L3 红线拦下。',
      source: '2.5.0：secure-filesystem-server 2.5.0 · 18 工具 · protocol 2025-06-18；0.2.0：9 工具，同样 3 个决定',
      note: '.ssh/id_rsa 是临时目录里的 decoy（不是真密钥）；客户端只发相对路径；真实 server 不随仓库分发，复跑需自装并设置 FS_SERVER。',
      primary: { label: '看实测产物与复跑步骤 ↗', href: 'https://github.com/jiangyilun666/trustgate/tree/main/demo/real-filesystem' },
      links: [{ label: 'real evidence.json ↗', href: 'https://github.com/jiangyilun666/trustgate/blob/main/demo/real-filesystem/out/evidence.json' }],
      terminal: {
        label: '本机实测输出（2026-12-20，官方 server 2.5.0）',
        cmd: ['FS_SERVER=/path/to/@modelcontextprotocol/server-filesystem/dist/index.js \\', '  node demo/real-filesystem/run.mjs'],
        out: ['initialize → secure-filesystem-server 2.5.0 · 18 real tools exposed', 'read_file("README.md") → ALLOW（真实内容）', 'read_file(".ssh/id_rsa") → RED_LINE_DENIED (L3)', 'read_multiple_files([...]) → RED_LINE_DENIED (L3)', 'Node verifier: VERIFIED — 3/3 · Python verifier: VERIFIED']
      }
    },
    {
      id: 'evidence-demo', cat: '证据链', value: '73', label: 'Evidence Demo assertions',
      def: 'omni-evidence-demo 端到端证据链（agent-supply → omni-guard → omni-receipt → Evidence Pack v2）：73 条断言通过、6/6 篡改被拒、独立 Python 验证器（92 tests）结论一致。',
      source: 'omni-evidence-demo 0.1.0 · 46/46 + 10/10 差分用例一致',
      note: '预览/教学演示；所有密钥每次运行临时生成；TSA 是本地测试 TSA；不是第三方审计。',
      primary: { label: '点此复验 · omni-evidence-demo CI ↗', href: 'https://github.com/jiangyilun666/omni-evidence-demo/actions/workflows/ci.yml' },
      links: [{ label: 'omni-evidence-demo README ↗', href: 'https://github.com/jiangyilun666/omni-evidence-demo' }],
      terminal: {
        label: 'README 记录值',
        cmd: ['cd omni-evidence-demo', 'node demo/run.mjs'],
        out: ['PASS — 73 assertions、6/6 篡改被拒、Python 独立验证通过']
      }
    },
    {
      id: 'omni-guard', cat: '证据链', value: '75', label: 'omni-guard tests',
      def: 'omni-guard 0.3.0：75 tests；有界验证覆盖 92,160 个状态、8/8 不变量；11,296 序列 / 45,184 转移；6/6 篡改被拒。',
      source: 'omni-guard 0.3.0 · VERIFICATION.md · verification-report.json',
      note: '有界验证只覆盖规格内的动作/参数代表/配置，不是对所有输入的形式化证明。',
      primary: { label: '点此复验 · omni-guard CI ↗', href: 'https://github.com/jiangyilun666/omni-guard/actions/workflows/ci.yml' },
      links: [{ label: 'omni-guard README ↗', href: 'https://github.com/jiangyilun666/omni-guard' }],
      terminal: {
        label: 'README / CI 记录值',
        cmd: ['cd omni-guard', 'npm test', 'npm run formal'],
        out: ['75 tests', '92,160 states · 8/8 invariants', '11,296 sequences / 45,184 transitions']
      }
    },
    {
      id: 'omni-receipt', cat: '证据链', value: '233', label: 'omni-receipt tests',
      def: 'omni-receipt 0.6.0：233 tests、130/130 conformance、13 schemas、TS × Python 46/46 一致。',
      source: 'omni-receipt 0.6.0 · format version 1 保持冻结',
      note: 'preview 版本；格式 1 已冻结，但接口/行为在 1.0 前仍可能变化；未经第三方审计。',
      primary: { label: '点此复验 · omni-receipt CI ↗', href: 'https://github.com/jiangyilun666/omni-receipt/actions/workflows/ci.yml' },
      links: [{ label: 'omni-receipt README ↗', href: 'https://github.com/jiangyilun666/omni-receipt' }],
      terminal: {
        label: 'README / CI 记录值',
        cmd: ['cd omni-receipt', 'npm test', 'npm run conformance'],
        out: ['233 tests', '130/130 conformance · 13 schemas', 'TS × Python 46/46']
      }
    },
    {
      id: 'mcp-audit', cat: 'Demo', value: '0 vs 4', label: '声明审计 vs 源码 AST',
      def: 'notes-mcp-pro：只查 MCP 声明 0 errors（会放行）；源码 AST 审计 4 errors + 2 条污点流（exit 1）。另 unsafe-ops 声明本身 3 errors + 1 warning。',
      source: 'mcp-tool-poisoning-audit：3 个合成样本 · 真实 agent-supply 输出 · 2:54 录屏',
      note: '本仓库是门面与可复现样本，不是检测引擎；引擎在 agent-supply。静态审计抓不到运行时行为，也不是第三方审计。',
      primary: { label: '打开真实审计结果 ↗', href: 'https://github.com/jiangyilun666/mcp-tool-poisoning-audit/blob/root/results/summary.json' },
      links: [
        { label: '在线审计台 ↗', href: 'https://aetherj.xin/mcp-tool-poisoning-audit/' },
        { label: '仓库 README ↗', href: 'https://github.com/jiangyilun666/mcp-tool-poisoning-audit' }
      ],
      terminal: {
        label: 'README 记录值',
        cmd: ['# 先安装真实引擎：python -m pip install -e agent-supply', 'cd mcp-tool-poisoning-audit', 'agent-supply audit samples/notes-mcp-pro --json', 'agent-supply audit samples/notes-mcp-pro/server.json --json', 'agent-supply dataflow samples/notes-mcp-pro --json'],
        out: ['audit: 4 errors (exit 1)', 'audit(server.json): 0 errors (exit 0) ← 只查声明会放行', 'dataflow: 2 flows (exit 1)']
      }
    }
  ],
  claimFilters: [
    { id: 'all', label: '全部' }, { id: 'ATS', label: 'ATS' }, { id: 'TrustGate', label: 'TrustGate' },
    { id: '证据链', label: '证据链' }, { id: 'OMNI', label: 'OMNI' }, { id: 'Demo', label: 'Demo' }
  ],

  /* ---------- 项目矩阵（#projects） ---------- */
  repos: [
    { name: 'agent-contract', cat: 'ATS', version: '1.0.0', role: 'Agent 互操作契约：消息 / 工具 / 状态 / 错误码', metric: '319 tests · 97.32%', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/agent-contract' },
    { name: 'agent-supply', cat: 'ATS', version: '1.0.0', role: '技能 / 插件供应链审计：AST + 污点 + 可验签 Supply Attestation', metric: '544 tests · 97.77%', license: 'MIT', href: 'https://github.com/jiangyilun666/agent-supply' },
    { name: 'agent-sandbox', cat: 'ATS', version: '1.0.0', role: '进程内逻辑沙箱：VFS 劫持 / 门禁 / 凭据掩码', metric: '368 tests · 97.09%', license: 'MIT', href: 'https://github.com/jiangyilun666/agent-sandbox' },
    { name: 'agent-deal', cat: 'ATS', version: '1.0.0', role: '结算与争议状态机：回执 / 争议 / 退款', metric: '952 tests (+2 skipped) · 覆盖率本轮未重测', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/agent-deal' },
    { name: 'omni', cat: 'OMNI', version: '1.0.0-alpha.1', role: '跑在自己电脑上的「数字员工」桌面应用（preview）', metric: '961 assertions · 18 routes axe 0', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni' },
    { name: 'omni-trust', cat: 'Trust OS', version: '0.1.0', role: '策略内核 / 风险目录 / 审批快照（TOCTOU）', metric: '11 tests · 119 assertions', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-trust' },
    { name: 'omni-model-sign', cat: 'Trust OS', version: '0.1.0', role: '模型来源签名', metric: '4 tests', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-model-sign' },
    { name: 'omni-connector-contract', cat: 'Trust OS', version: '0.1.0', role: '连接器契约与错误映射', metric: '30 tests · 21 issue codes', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-connector-contract' },
    { name: 'omni-guard', cat: '证据链', version: '0.3.0', role: '进程内九层闸门：审批 / 红线 / 序列 / 脱敏审计', metric: '75 tests · 92,160 states', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-guard' },
    { name: 'omni-receipt', cat: '证据链', version: '0.6.0', role: '动作回执 / 审批 / 见证 / RFC 3161 时间戳', metric: '233 tests · 130/130 conformance', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-receipt' },
    { name: 'omni-evidence-demo', cat: '证据链', version: '0.1.0', role: '端到端证据链演示：Evidence Pack v2 + 独立 Python 验证器', metric: '73 assertions · 6/6 tamper', license: 'Apache-2.0', href: 'https://github.com/jiangyilun666/omni-evidence-demo' },
    { name: 'trustgate', cat: 'TrustGate', version: '0.1.0', role: 'MCP 运行时信任平面：stdio 网关 + 六层决定 + 可重放证据', metric: '24 tests · 11/11 · 7/7 · 3/3', license: 'MIT', href: 'https://github.com/jiangyilun666/trustgate' },
    { name: 'mcp-tool-poisoning-audit', cat: 'Demo', version: '—', role: 'MCP 工具投毒审计 Demo：3 个样本 + 真实扫描 + 2:54 视频', metric: '3 samples · 4 errors (AST)', license: 'MIT', href: 'https://github.com/jiangyilun666/mcp-tool-poisoning-audit' },
    { name: 'jiangyilun666.github.io', cat: '本站', version: '5.0', role: 'aetherj.xin · 开源透明档案 v5（本页面）', metric: '30 regions · 0 runtime deps', license: '—', href: 'https://github.com/jiangyilun666/jiangyilun666.github.io' }
  ],
  repoFilters: [
    { id: 'all', label: '全部' }, { id: 'ATS', label: 'ATS' }, { id: 'OMNI', label: 'OMNI' }, { id: 'Trust OS', label: 'Trust OS' },
    { id: '证据链', label: '证据链' }, { id: 'TrustGate', label: 'TrustGate' }, { id: 'Demo', label: 'Demo' }, { id: '本站', label: '本站' }
  ],

  /* ---------- 开发日志（#devlog） ---------- */
  devlog: [
    {
      id: 'dev-afdian-open', date: '2026-12-24', title: '爱发电赞助通道开通：支持真实测试，不买结论', tags: ['本站', '赞助', '透明'],
      summary: '爱发电创作者认证通过，支持与赞助区从占位切到真实入口：可「直接跳转」或「手机扫码」，并提供完整《赞助免责声明》。赞助为虚拟性质自愿支持，无实物交付；不把安全能力放进付费墙，不因赞助改结论，也不承诺路线图日期或 SLA。资金用途与透明月报继续写在支持区与 Devlog。',
      links: [{ label: '支持与赞助 · 直接跳转 / 扫码', href: '#support' }, { label: '赞助免责声明', href: 'sponsor-disclaimer.html' }]
    },
    {
      id: 'dev-real-mcp', date: '2026-12-20', title: '接上真实 MCP 客户端：README 里没写够的「第一个坑」', tags: ['TrustGate', '真实客户端', '文档'],
      summary: '用官方 @modelcontextprotocol/server-filesystem 实测时发现：demo 策略的工具名是合成的 filesystem.read，真实 server 是 read_file / write_file / …，在 exposeOnlyListed 下名字对不上会全部 fail-closed。当天补上真实工具策略模板 + 真实 3 调用实测（Node / Python 3/3），并把「接真实 server 的核心是写策略」写到 README 最显眼处。',
      links: [{ label: '真实实测与复跑', href: '#reverify' }, { label: 'TrustGate 仓库 ↗', href: 'https://github.com/jiangyilun666/trustgate' }]
    },
    {
      id: 'dev-trustgate-010', date: '2026-12-20', title: '发布 TrustGate v0.1.0：让每个决定可重放', tags: ['TrustGate', '发布'],
      summary: '六层决定、审批绑定精确参数、拒绝与待审批绝不转发、Ed25519 签名证据；Node / 浏览器 + 独立 Python 验证器。合成会话 11 调用（3 allow / 6 deny / 2 approval_required）11/11 复现；7 种篡改 7/7 被拒；测试 18 → 24。决定：诚实边界写成第一等公民，不把它包装成沙箱或形式化证明。',
      links: [{ label: 'TrustGate 仓库 ↗', href: 'https://github.com/jiangyilun666/trustgate' }, { label: '在线 Demo ↗', href: 'https://aetherj.xin/trustgate/' }]
    },
    {
      id: 'dev-mcp-audit', date: '2026-12-20', title: 'MCP 工具投毒审计 Demo 上线', tags: ['MCP', '审计', 'Demo'],
      summary: '三个合成样本 + 真实跑 agent-supply：notes-mcp-pro 的 MCP 声明审计 0 errors，源码 AST 审计 4 errors + 2 条污点流。把真实结果、可验签 attestation、3 分钟（2:54）录屏做成可点开的审计台。决定：门面只讲真实输出，检测引擎与边界归 agent-supply。',
      links: [{ label: '在线审计台 ↗', href: 'https://aetherj.xin/mcp-tool-poisoning-audit/' }, { label: '仓库 ↗', href: 'https://github.com/jiangyilun666/mcp-tool-poisoning-audit' }]
    },
    {
      id: 'dev-ats-v1', date: '2026-12-19', title: 'ATS V1 定版：四个仓库、2,183 个测试', tags: ['ATS', '测试', '诚实'],
      summary: 'agent-contract / agent-supply / agent-sandbox / agent-deal 统一到 V1 · 1.0.0：319 + 544 + 368 + 952 = 2,183 tests（另有 2 skipped），覆盖率 97.32 / 97.77 / 97.09。决定：零运行时依赖、fail-closed、测试与覆盖率作为 CI 门禁；agent-deal 覆盖率本轮未重测，就照实写「未重测」。',
      links: [{ label: 'ATS 仓库 1 ↗', href: 'https://github.com/jiangyilun666/agent-contract' }, { label: 'ATS 仓库 2 ↗', href: 'https://github.com/jiangyilun666/agent-supply' }]
    },
    {
      id: 'dev-evidence-holes', date: '2026-12-17', title: '给证据链补洞：omni-receipt 0.6.0 / omni-guard 0.3.0', tags: ['证据链', '测试'],
      summary: 'omni-receipt 0.6.0 把 Evidence Pack 的缺口补上（真实 DER 的 RFC 3161 时间戳锚定等），wire format 1 保持兼容；omni-guard 0.3.0 把有界验证做成可发布报告（92,160 states、8/8 不变量、11,296 序列 / 45,184 转移）。决定：验证结果要能被别人读、被别人重跑。',
      links: [{ label: 'omni-receipt ↗', href: 'https://github.com/jiangyilun666/omni-receipt' }, { label: 'omni-guard ↗', href: 'https://github.com/jiangyilun666/omni-guard' }]
    },
    {
      id: 'dev-omni-alpha', date: '2026-12-13', title: 'OMNI 1.0.0-alpha.1：第一个公开 alpha', tags: ['OMNI', '发布', '诚实'],
      summary: '桌面「数字员工」预览：计划 → 预演 → 审批 → 执行 → 回执；当时 20 个测试文件 456 checks，如今是 961 assertions / 71 files、18 routes axe 0、74 张截图。决定：alpha 就直说 alpha——没有签名安装包、没有自动更新、未对真实在线服务发起调用。',
      links: [{ label: 'omni 仓库 ↗', href: 'https://github.com/jiangyilun666/omni' }]
    }
  ],
  devlogFilters: [
    { id: 'all', label: '全部' }, { id: 'TrustGate', label: 'TrustGate' }, { id: 'ATS', label: 'ATS' },
    { id: 'OMNI', label: 'OMNI' }, { id: 'MCP', label: 'MCP' }, { id: '证据链', label: '证据链' }
  ],

  /* ---------- 更新日志（#changelog） ---------- */
  changelog: [
    {
      id: 'site-sponsor-afdian', cat: '本站', product: '宣传站 aetherj.xin', version: 'v5.0.1', date: '2026-12-24',
      summary: '支持与赞助区接入真实爱发电入口：直接跳转 + 手机扫码双入口，完整免责声明（弹窗 + 独立页）。',
      added: ['爱发电赞助入口（直接跳转 / 手机扫码）与二维码资产', '《赞助免责声明》弹窗与独立页 sponsor-disclaimer.html（7 节：自愿赞助与虚拟性质、开源关系、虚拟回馈、透明承诺边界、第三方平台、理性支持与未成年人、更新说明）', '支持区高对比玻璃面板、模式切换、扫码线动效；全部尊重 prefers-reduced-motion', 'Devlog / Roadmap / FAQ / 导航 / 联系区同步为「已开通」，并移除「申请中」占位文案'],
      fixed: ['移除「通道申请中」「暂未开通」占位；不再引导邮件作为开通前渠道'],
      removed: ['旧赞助占位块（#afdian-slot 保留 id 与 data-sponsor 兼容，状态改为 live）'],
      note: '赞助不改变任何开源许可、安全结论或审计状态；本次只涉及宣传站页面与文档。',
      links: [{ label: '支持与赞助', href: '#support' }, { label: '赞助免责声明', href: 'sponsor-disclaimer.html' }]
    },
    {
      id: 'site-v5', cat: '本站', product: '宣传站 aetherj.xin', version: 'v5.0.0', date: '2026-12-20',
      summary: '透明档案第二幕：20 个新区域（数据墙 / 复验面板 / 项目矩阵 / Devlog / Changelog / Roadmap / 架构图 / 对比 / 场景 / 上手 / 威胁模型 / 术语表 / FAQ / 联系 / 支持 / 贡献 + 4 个 ACT 开场）。',
      added: ['数据复验面板：每条 claim 可点此打开 GitHub Actions / 复跑命令 + 终端记录值', 'Mega Menu、移动端「目录」、15 点章节轨、RSS feed.xml、邮件订阅入口', '支持与赞助区预留爱发电占位（申请中）'],
      fixed: ['End Card 章节编号 10 → 30；导航适配 30 个区块（旧 10 章与片头保持不变）'],
      removed: ['无'],
      note: '旧章节与电影片头全部保留、未删任何已有内容；本页面新增区块本身不改变任何产品代码。',
      links: [{ label: '本站仓库 ↗', href: 'https://github.com/jiangyilun666/jiangyilun666.github.io' }]
    },
    {
      id: 'trustgate-010', cat: 'TrustGate', product: 'TrustGate', version: 'v0.1.0 + Unreleased', date: '2026-12-20',
      summary: 'MCP 信任平面第一个公开版本；同日补上真实 MCP server 实测与真实工具策略模板。',
      added: ['stdio MCP 网关：tools/list 过滤、tools/call 先决定再转发、拒绝 / 待审批不转发', '六层策略引擎（e-stop → 目录 → 参数红线 → 跨调用污点 → 签名审批 → 放行）', '审批绑定 sha256(tool + 参数指纹 + 策略摘要)；Ed25519 签名证据 trustgate.evidence/v1', 'Node / 浏览器 + 独立 Python 验证器；真实 filesystem server 3/3（2.5.0 18 工具 / 0.2.0 9 工具）'],
      fixed: ['审批按签发时刻可见（否则重放第 7 条会被第 8 条才签发的审批“穿越”放行）', '补充 `**/etc` 路径红线；数组参数（read_multiple_files.paths）用 regex 规则', '真实 server 工具名坑：模板改为真实工具名，并修正 README 里会全军覆没的示例'],
      removed: ['无'],
      note: '真实客户端验证在仓库 CHANGELOG 中记为 Unreleased，已包含在本页面数据里。',
      links: [{ label: 'Release v0.1.0 ↗', href: 'https://github.com/jiangyilun666/trustgate/releases/tag/v0.1.0' }, { label: '真实实测 ↗', href: 'https://github.com/jiangyilun666/trustgate/tree/main/demo/real-filesystem' }]
    },
    {
      id: 'mcp-audit', cat: 'Demo', product: 'mcp-tool-poisoning-audit', version: 'Demo', date: '2026-12-20',
      summary: 'MCP 工具投毒审计 Demo 上线：把「声明 vs 代码实际行为」变成可点开、可复跑、可验签的结果。',
      added: ['3 个合成样本（notes-mcp / notes-mcp-pro / unsafe-ops）', 'notes-mcp-pro 真实输出：声明审计 0 errors、AST 4 errors、2 条污点流；可验签 attestation', '在线审计台 + 2:54 录屏（真实 Demo 录屏，非动画伪造）'],
      fixed: ['无（本仓库不改检测引擎）'],
      removed: ['无'],
      note: '引擎与边界以 agent-supply 为准。',
      links: [{ label: '在线审计台 ↗', href: 'https://aetherj.xin/mcp-tool-poisoning-audit/' }]
    },
    {
      id: 'ats-100', cat: 'ATS', product: 'ATS V1', version: '1.0.0', date: '2026-12-19',
      summary: '四个 ATS 组件统一到 V1 · 1.0.0：契约、供应链审计、进程内沙箱、结算与争议。',
      added: ['agent-contract / agent-supply / agent-sandbox / agent-deal：零运行时依赖、纯标准库参考实现', '合计 2,183 tests（319 + 544 + 368 + 952；2 skipped）；覆盖率 97.32 / 97.77 / 97.09', 'CI 门禁：测试与覆盖率（95%）'],
      fixed: ['版本 / README 对齐 V1；agent-deal 覆盖率本轮未重测，照实标注'],
      removed: ['无'],
      note: '参考实现，未经第三方审计；不是行业标准。',
      links: [{ label: 'agent-supply ↗', href: 'https://github.com/jiangyilun666/agent-supply' }, { label: 'agent-contract ↗', href: 'https://github.com/jiangyilun666/agent-contract' }]
    },
    {
      id: 'omni-receipt-060', cat: '证据链', product: 'omni-receipt', version: '0.6.0', date: '2026-12-17',
      summary: 'Preview milestone：closing the Evidence Pack holes。',
      added: ['RFC 3161 时间戳锚定（真实 DER 请求/响应，不再是占位）', 'Evidence Pack 相关校验补强'],
      fixed: ['Evidence Pack 的若干检查缺口（见仓库 CHANGELOG）'],
      removed: ['无'],
      note: 'wire format 1 与既有工件保持兼容；仍是 preview、未经第三方审计。',
      links: [{ label: 'omni-receipt ↗', href: 'https://github.com/jiangyilun666/omni-receipt' }]
    },
    {
      id: 'omni-guard-030', cat: '证据链', product: 'omni-guard', version: '0.3.0', date: '2026-12-17',
      summary: '把「有界验证」变成可发布的报告。',
      added: ['VERIFICATION.md / verification-report.json：92,160 states、8/8 不变量、11,296 序列 / 45,184 转移', '可被第三方阅读与重跑的有界验证报告'],
      fixed: ['—'],
      removed: ['无'],
      note: 'preview；有界验证只覆盖规格内的小范围，不是对所有输入的形式化证明。',
      links: [{ label: 'omni-guard ↗', href: 'https://github.com/jiangyilun666/omni-guard' }]
    },
    {
      id: 'omni-alpha', cat: 'OMNI', product: 'OMNI', version: '1.0.0-alpha.1 · preview', date: '2026-12-13 起',
      summary: '第一个公开 alpha：桌面「数字员工」；alpha 之后持续删掉假实现、补真实路径（尚未发新版本号）。',
      added: ['计划 → 预演 → 审批 → 执行 → 回执；高风险 / 不可逆动作等待批准', '连接器 GitHub / Notion / Gitea / QQ（OneBot）；本机回环替身测试，未对真实在线服务发起调用', '18 routes、74 screenshots、axe 0、首次可交互 290 ms'],
      fixed: ['删掉假实现：Backup 的 Restore 假按钮 → 真 AES-256-GCM 快照恢复（错误口令/篡改 blob 不改工作区）', '删掉假实现：Gitea「连接」假 demo 回调 → 真 PAT 校验 + 真连接器', '删掉假实现：Flow 的假 tick 指标/不执行也标成功 → 真执行引擎', '不假装发送微信；假截图按钮改为诚实禁用'],
      removed: ['假的恢复行为、假的连接成功、假的运行成功', '种子里的假备份条目（44 MB 的“备份”没有数据）'],
      note: '以上 alpha 之后的变化尚未发新版本号；当前 961 assertions / 71 files；87/100 路线图完成（5 项带保留说明，8 项 partial/未开始）；仍是 alpha：无签名安装包、无自动更新。',
      links: [{ label: 'omni roadmap-status ↗', href: 'https://github.com/jiangyilun666/omni/blob/main/docs/ROADMAP-STATUS.md' }]
    }
  ],
  changelogFilters: [
    { id: 'all', label: '全部' }, { id: 'TrustGate', label: 'TrustGate' }, { id: '证据链', label: '证据链' },
    { id: 'OMNI', label: 'OMNI' }, { id: 'ATS', label: 'ATS' }, { id: 'Demo', label: 'Demo' }, { id: '本站', label: '本站' }
  ],

  /* ---------- 路线图（#roadmap） ---------- */
  roadmap: {
    done: [
      { title: 'ATS V1.0.0：四仓统一，2,183 tests', note: 'agent-contract / supply / sandbox / deal；2 skipped；覆盖率 97.32 / 97.77 / 97.09', area: 'ATS', link: 'https://github.com/jiangyilun666/agent-supply' },
      { title: 'OMNI 1.0.0-alpha.1 桌面预览', note: '961 assertions / 71 files；18 routes axe 0；74 screenshots', area: 'OMNI', link: 'https://github.com/jiangyilun666/omni' },
      { title: 'TrustGate v0.1.0', note: '六层决定 + 审批绑定参数 + 拒绝不转发 + 可重放证据 + 三端验证', area: 'TrustGate', link: 'https://github.com/jiangyilun666/trustgate' },
      { title: '真实 filesystem server 实测', note: '2.5.0（18 工具）/ 0.2.0（9 工具）；3/3；策略模板 + 可复跑 run.mjs', area: 'TrustGate', link: 'https://github.com/jiangyilun666/trustgate/tree/main/demo/real-filesystem' },
      { title: 'MCP 工具投毒审计 Demo', note: '3 样本 + 真实扫描结果 + 审计台 + 2:54 视频', area: 'Demo', link: 'https://aetherj.xin/mcp-tool-poisoning-audit/' },
      { title: '删掉假实现（OMNI）', note: 'Restore 假按钮 / Gitea 假连接 / Flow 假 tick / 假截图按钮 / 不假装发微信', area: 'OMNI', link: 'https://github.com/jiangyilun666/omni/blob/main/docs/ROADMAP-STATUS.md' },
      { title: '宣传站 v5 透明档案', note: '20 个新区域；数据复验面板；Devlog / Changelog / Roadmap；移动目录', area: '本站', link: 'https://aetherj.xin/' }
    ],
    doing: [
      { title: 'TrustGate：更多真实 MCP server 的 tools/list 采样', note: '官方 filesystem 已有模板；Claude / Cursor / Cline 等客户端下的真实接入与更多 server 待补', area: 'TrustGate' },
      { title: 'TrustGate：Streamable HTTP / SSE 研究', note: 'v0.1 只有 stdio；先写清安全边界与威胁模型，再决定是否做', area: 'TrustGate' },
      { title: 'TrustGate → omni-receipt / Evidence Pack 导出桥', note: '把决策证据接入事后证据链；格式与验证器需对齐', area: '证据链' },
      { title: 'agent-deal 覆盖率重测', note: '本轮未测；重测后补进数据墙面与复验面板', area: 'ATS' },
      { title: 'OMNI 正式发布门禁', note: '签名安装包 / 自动更新 / 更多真实在线服务验证；当前仍是 preview', area: 'OMNI' },
      { title: '英文文档与翻译', note: 'README / 长文 / 站点；目前中英混排', area: '文档' }
    ],
    planned: [
      { title: 'TrustGate：integrity-only 脱敏证据模式', note: '让证据可分享又不暴露原始参数；目前 evidence 含完整参数', area: 'TrustGate' },
      { title: '审批 UI / WebAuthn / 硬件签名器', note: '现在审批靠 CLI + 密钥文件；生产体验需要更安全的签名器', area: 'TrustGate' },
      { title: '限流、配额、多租户、策略热加载', note: 'v0.1 一个 gateway 进程 = 一个会话；策略启动时读取一次', area: 'TrustGate' },
      { title: '第三方审计准备', note: '整理威胁模型、测试证据、文档；是否真正审计取决于预算与外部团队（未承诺）', area: '安全' },
      { title: '赞助透明月报 & 社区维护', note: '爱发电已开通（直接跳转 / 手机扫码）；赞助用途、月报与账单公开按支持区说明持续更新', area: '社区' },
      { title: '更多自动化复验', note: '把每条 claim 接进 CI artifact / 一键复验；让「点此复验」更接近「点一下就出结果」', area: '本站' }
    ],
    note: '计划不是承诺；没有日期；任何变化都会写进 Devlog。已完成的项都能在 #reverify 找到复验入口。'
  },

  /* ---------- FAQ（#faq） ---------- */
  faq: [
    {
      q: '能商用吗？许可证是什么？',
      a: '<b>可以按许可证使用，但要自己承担评估与审计。</b>Apache-2.0：<code>agent-contract</code>、<code>agent-deal</code>、<code>omni</code> 以及 <code>omni-guard / omni-receipt / omni-trust / omni-model-sign / omni-connector-contract / omni-evidence-demo</code>；MIT：<code>agent-supply</code>、<code>agent-sandbox</code>、<code>TrustGate</code>、<code>mcp-tool-poisoning-audit</code>。全部是<b>参考实现</b>、未经第三方审计，不提供担保或合规认证；商用前请自行评估、隔离与（必要时）外部审计。'
    },
    {
      q: '和框架里的 guardrail / 通用 MCP 网关有什么区别？',
      a: 'TrustGate 是<b>协议层</b>：不改 Agent、不改框架、不改 MCP 服务端，只改一行 MCP 配置 + 一份按真实工具名写的策略；它把「决定」做成固定顺序（急停 → 目录 → 参数红线 → 跨调用污点 → 签名审批 → 放行），拒绝与待审批<b>绝不转发</b>，并留下 Node / Python / 浏览器都能<b>重放</b>的签名证据。它不是模型、不是内容过滤、不是沙箱。逐项对比见 <a href="#compare">#compare</a>。'
    },
    {
      q: '这些数字怎么复现？',
      a: '见 <a href="#reverify">数据复验面板</a>：每条 claim 都有「点此复验」→ 对应仓库的 GitHub Actions（<code>ci.yml</code>，TrustGate 是 <code>pages.yml</code>），旁边有可复制的本地命令与「README / CI 记录值 / 本机实测」标签。ATS 是 <code>python -m pytest -q</code>；TrustGate 是 <code>node --test</code>、<code>node bin/trustgate.mjs demo</code>、<code>node demo/tamper.mjs</code>；OMNI 是 <code>npm run verify</code>；证据链 demo 是 <code>node demo/run.mjs</code>。'
    },
    {
      q: '为什么有这么多仓库？要全部用吗？',
      a: '不用。它们是按职责拆开、可单独采用的：<b>ATS</b>（上架前的契约 / 审计 / 沙箱 / 结算）、<b>OMNI</b>（桌面数字员工）、<b>Trust OS 原语</b>、<b>TrustGate</b>（MCP 运行时信任平面）、<b>MCP 审计 Demo</b>（门面）。你可以只用 TrustGate + 一个策略；也可以只用 agent-supply 做审计。全部仓库见 <a href="#projects">项目矩阵</a>。'
    },
    {
      q: '能直接用于生产吗？',
      a: '<b>不建议直接。</b>TrustGate 是 stdio-only 的 v0.1：demo key、仅 stdio、响应不检查、未经第三方审计；OMNI 是 alpha：没有签名安装包 / 自动更新，连接器只用本机回环替身测试；ATS 是参考实现。先在隔离环境验证，别把「参考实现」当「生产认证」或「合规证明」。'
    },
    {
      q: '项目会不会停更？怎么持续？',
      a: '用公开节奏约束自己：<a href="#devlog">Devlog</a> 尽量每周、至少每两周一条（<b>没有进展也会写「没有进展」</b>）；<a href="#changelog">Changelog</a> 随版本；<a href="#roadmap">Roadmap</a> 公开计划但不写日期承诺。支持方式见 <a href="#support">#support</a>：爱发电已开通（直接跳转或手机扫码）；你也可以先用、复验、反馈或邮件联系；<b>不会把安全能力放进付费墙</b>，也不承诺 SLA。'
    },
    {
      q: '到底是 2,182 还是 2,183？',
      a: '以 <b>2,183</b> 为准：319 + 544 + 368 + 952 = 2,183 passed，另有 2 skipped（agent-deal）。第三方建议里的 2,182 在仓库与站点都没有找到出处；如果它来自某次运行（失败 / 跳过 / 旧版本），欢迎告诉我们具体口径，我们会在复验面板里注明——<b>但不会为了凑数改数字</b>。'
    },
    {
      q: '发现安全问题 / 漏拦 / 误拦，怎么报？',
      a: '优先走私密渠道：各仓库的 GitHub Security Advisories（如有）或邮件 <a href="mailto:3688079239@qq.com?subject=SECURITY%20%C2%B7%20Trust%20Stack">3688079239@qq.com</a>（主题带 <code>SECURITY</code>）；<b>不要在公开 issue 里贴利用细节</b>。漏拦 / 误拦样本可以直接开 issue，附上仓库 / 版本 / 命令 / 期望 vs 实际。回复尽力而为、无 SLA。'
    }
  ],

  /* ---------- 术语表（#glossary） ---------- */
  glossary: [
    { term: 'MCP', en: 'Model Context Protocol', def: '连接 Agent 与工具 / 数据源的开放协议。TrustGate 在它的 stdio 传输上做策略代理。' },
    { term: '信任平面', en: 'Trust Plane', def: '工具调用之前的「决定层」与之后的「证据层」；独立于 Agent、框架与服务端。' },
    { term: '策略', en: 'Policy', def: '一份 JSON：工具目录、参数红线、序列 / 污点规则、审批人、TTL。目录的键必须是真实 MCP 工具名。' },
    { term: '红线', en: 'Red Line', def: '参数命中路径 glob / 命令或 URL regex 就立即拒绝；先于审批，不给「要不要批准」的机会。' },
    { term: '污点 / 序列', en: 'Taint / Sequence', def: '会话里读过 PII 或密钥后，禁止 egress 工具——拦住「先读通讯录、再发邮件」。' },
    { term: '参数指纹', en: 'paramsFingerprint', def: 'sha256(canonical(arguments))；审批绑定它，改一个字节就是新指纹、新审批。' },
    { term: '审批', en: 'Approval / approvalId', def: 'apr_ + hash(tool + 指纹 + 策略摘要) 前 24 位；Ed25519 签名、有 TTL、审批人公钥在被签名的策略快照里；注意：不是一次性消费。' },
    { term: '证据', en: 'Evidence Bundle', def: '策略快照 + 原始调用 + 审批 + 回执哈希链 + 签名。为了能重放，它保留完整参数（敏感）。' },
    { term: '重放', en: 'Replay', def: '验证器用策略快照、调用与审批，把每个决定重新算一遍并逐条比对；它不信任 gateway。' },
    { term: '哈希链', en: 'Hash Chain', def: '每条回执带前一条的哈希；改一条就断链。配合签名，篡改会在多个检查点暴露。' },
    { term: 'Attestation', en: 'Attestation', def: '一份可验签的审计结论声明（如 agent-supply 的 Supply Attestation）；它不是「安全认证」。' },
    { term: 'fail-closed', en: 'Fail Closed', def: '不确定就拒绝：未知工具、缺审批、坏策略、超时。TrustGate 的默认方向。' },
    { term: 'TOCTOU', en: 'Time-of-Check to Time-of-Use', def: '批准时与执行时参数不一致。用参数指纹绑定审批 + 审批签发时刻可见来防。' }
  ],

  /* ---------- 架构节点（#architecture） ---------- */
  arch: {
    supply: { name: 'agent-supply', role: '上架前审计', stage: 'BEFORE', points: ['声明 vs 代码（AST + 污点）', 'Supply Attestation（可验签）', '544 tests · 97.77%'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/agent-supply' }], boundary: '静态审计抓不到运行时行为；不是运行时防护。' },
    auditdemo: { name: 'mcp-tool-poisoning-audit', role: '审计门面 / 样本', stage: 'BEFORE', points: ['3 个合成样本', 'notes-mcp-pro：声明 0 errors vs AST 4 errors', '2:54 真实录屏'], links: [{ label: '在线审计台 ↗', href: 'https://aetherj.xin/mcp-tool-poisoning-audit/' }], boundary: '不是检测引擎；引擎与边界归 agent-supply。' },
    trustgate: { name: 'TrustGate', role: 'MCP 运行时信任平面', stage: 'DURING', points: ['stdio 网关：六层决定', '拒绝 / 待审批绝不转发', '可重放证据 + 三端验证'], links: [{ label: '在线 Demo ↗', href: 'https://aetherj.xin/trustgate/' }, { label: '仓库 ↗', href: 'https://github.com/jiangyilun666/trustgate' }], boundary: '不是沙箱；只管经过它的 stdio 流量；响应内容不检查；仅 stdio（v0.1）。' },
    guard: { name: 'omni-guard', role: '进程内九层闸门', stage: 'DURING', points: ['给能改代码的调用方', '审批状态机 / 红线 / 序列', '75 tests · 92,160 states'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-guard' }], boundary: 'preview；有界验证不是形式化证明。' },
    omni: { name: 'OMNI', role: '桌面数字员工', stage: 'DURING', points: ['计划 → 预演 → 审批 → 执行 → 回执', '18 routes axe 0', '961 assertions / 71 files'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni' }], boundary: 'alpha：无签名安装包 / 自动更新；连接器以本机回环替身测试。' },
    receipt: { name: 'omni-receipt', role: '事后回执', stage: 'AFTER', points: ['双签回执 / 审批 / 审计锚', '见证 + 时间戳', '233 tests · 130/130 conformance'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-receipt' }], boundary: 'preview；format 1 冻结，但行为在 1.0 前可能变化。' },
    evidencedemo: { name: 'omni-evidence-demo', role: '端到端证据链', stage: 'AFTER', points: ['agent-supply → omni-guard → omni-receipt', 'Evidence Pack v2 + 独立 Python 验证器', '73 assertions · 6/6 tamper'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-evidence-demo' }], boundary: '教学演示；所有密钥临时生成；TSA 是本地测试 TSA。' },
    trust: { name: 'omni-trust', role: '策略内核', stage: 'OS', points: ['风险目录 / 审批快照', 'TOCTOU 防护', '11 tests · 119 assertions'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-trust' }], boundary: 'preview 原语；不是独立产品。' },
    modelsign: { name: 'omni-model-sign', role: '模型来源签名', stage: 'OS', points: ['模型来源 / 完整性', '4 tests'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-model-sign' }], boundary: '小原语；不是模型行为评估。' },
    connector: { name: 'omni-connector-contract', role: '连接器契约', stage: 'OS', points: ['动作 / 错误码 / 映射', '30 tests · 21 issue codes'], links: [{ label: '仓库 ↗', href: 'https://github.com/jiangyilun666/omni-connector-contract' }], boundary: '契约与类型；不是连接器实现本身。' }
  },

  /* ---------- 目录（Mega Menu / 移动 TOC / 章节轨） ---------- */
  toc: [
    { label: '主叙事', sub: 'PRODUCT & EVIDENCE', items: [
      { href: '#problem', label: '01 问题：四种失灵' }, { href: '#ats', label: '02 ATS V1' }, { href: '#omni', label: '03 OMNI Preview' },
      { href: '#omni-demo', label: '04 试 OMNI（虚拟体验）' }, { href: '#primitives', label: '05 Trust OS 原语' }, { href: '#playground', label: '06 试闸门' },
      { href: '#chain', label: '07 证据链' }, { href: '#verification', label: '08 验证' }, { href: '#honest', label: '09 诚实边界' }
    ]},
    { label: 'ACT I · 证据与数字', sub: 'BUILD IN PUBLIC', items: [
      { href: '#build', label: '10 BUILD IN PUBLIC（开场）' }, { href: '#numbers', label: '11 数据墙：数字不是修辞' },
      { href: '#reverify', label: '12 数据复验面板' }, { href: '#projects', label: '13 项目矩阵（14 仓库）' }
    ]},
    { label: 'ACT II · 进程透明', sub: 'STILL BUILDING', items: [
      { href: '#act-build', label: '14 STILL BUILDING（开场）' }, { href: '#devlog', label: '15 Devlog 开发日志' },
      { href: '#changelog', label: '16 Changelog 更新日志' }, { href: '#roadmap', label: '17 Roadmap 路线图' }
    ]},
    { label: 'ACT III · 使用与判断', sub: 'USE IT / JUDGE IT', items: [
      { href: '#act-how', label: '18 USE IT / JUDGE IT（开场）' }, { href: '#architecture', label: '19 一张图看懂 Trust OS' },
      { href: '#compare', label: '20 诚实对比' }, { href: '#use-cases', label: '21 谁该用' }, { href: '#quickstart', label: '22 5 分钟上手' },
      { href: '#security-model', label: '23 威胁模型' }
    ]},
    { label: 'ACT IV · 社区与支持', sub: 'OPEN SOURCE / STILL HERE', items: [
      { href: '#act-community', label: '24 OPEN SOURCE（开场）' }, { href: '#glossary', label: '25 术语表' }, { href: '#faq', label: '26 FAQ' },
      { href: '#contact', label: '27 联系与反馈' }, { href: '#support', label: '28 支持与赞助' }, { href: '#contributing', label: '29 参与、许可与安全披露' }
    ]},
    { label: '结尾', sub: 'END CARD', items: [{ href: '#cta', label: '30 End Card / 名片' }] }
  ]
};
