import React, { useState } from 'react';

// Lab 07: Deep vs Shallow Module Deletion Test & 4-Category Dependency Matrix
export function Lab07DeepModules() {
  const [deepened, setDeepened] = useState(false);
  const [depType, setDepType] = useState('in-process');

  const DEPS = {
    'in-process': {
      label: '1. 进程内纯计算',
      seam: '无需适配器，直接合并后通过新接口测试。',
      example: '价格折扣计算、状态机转换器、Markdown 解析器。',
    },
    'local-sub': {
      label: '2. 本地可替代依赖',
      seam: '接缝留在模块内部，不对外暴露 Port；测试直接挂本地替身（如 PGLite、内存文件系统）。',
      example: 'Postgres 仓储模块 + PGLite 测试实例。',
    },
    'remote-owned': {
      label: '3. 自研远程服务（Ports & Adapters）',
      seam: '在接缝定义 Port 接口：生产注入 HTTP/gRPC 适配器，测试注入内存适配器（两套适配器 = 真接缝）。',
      example: '跨微服务调用自家的账单服务。',
    },
    'true-external': {
      label: '4. 不可控第三方外部依赖',
      seam: '通过注入的 SDK 风格小接口隔离，测试提供精简 Mock 适配器，绝不写万能 fetch 路由。',
      example: 'Stripe 扣款、Twilio 短信、第三方邮件网关。',
    },
  };

  return (
    <section className="lab-card" aria-label="交互实验 07：深浅模块删除测试仪与四类依赖矩阵">
      <div className="lab-head">
        <span className="lab-badge">LAB 07 · 深模块手术台</span>
        <h3 className="lab-title">删除测试（Deletion Test）& 四类依赖测试策略</h3>
      </div>
      <p className="lab-desc">
        在“6 个透传浅模块”与“1 个深模块”之间切换，看失忆的新会话 Agent 要读多少文件、跨多少接缝；再查询 <code>DEEPENING.md</code> 的四类依赖测试法。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs" role="tablist" aria-label="切换浅模块与深模块">
          <button
            type="button"
            role="tab"
            aria-selected={!deepened}
            className={`lab-tab${!deepened ? ' is-active' : ''}`}
            onClick={() => setDeepened(false)}
          >
            重构前：6 个浅模块链条
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deepened}
            className={`lab-tab${deepened ? ' is-active' : ''}`}
            onClick={() => setDeepened(true)}
          >
            重构后：1 个高杠杆深模块
          </button>
        </div>

        <div className="lab-metrics">
          <div className="metric-box">
            <div className="metric-val">{deepened ? '1 个入口' : '6 个文件'}</div>
            <div className="metric-lbl">调用方需学习的接口面</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{deepened ? '高局部性' : '散落 6 处'}</div>
            <div className="metric-lbl">Bug 与变更集中度</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{deepened ? '通过（删了复杂度暴增）' : '失败（删了透传层更清爽）'}</div>
            <div className="metric-lbl">删除测试结果</div>
          </div>
        </div>

        <pre className="prompt-code" style={{ background: 'var(--panel)', padding: 10, borderRadius: 6 }}>
          {deepened
            ? `// Deep Module: 小接口隐藏全部编排与缓存\nconst result = await orderIntake.submit(cart, paymentAdapter);\n// 删掉旧的 6 份浅单元测试（replace, don't layer），只在 submit 接缝写行为测试！`
            : `// Shallow Chain: 调用方被迫记住顺序、参数与中间类型\nconst valid = validateCart(cart);\nconst priced = priceCalculator.run(valid);\nconst mapped = dtoMapper.toPayload(priced);\nconst token = tokenHelper.wrap(mapped);\nconst res = await orderService.dispatch(token);`}
        </pre>
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 8px', fontWeight: 700, fontSize: 13.5 }}>按依赖类型查接缝策略（DEEPENING.md）</p>
        <div className="lab-tabs">
          {Object.entries(DEPS).map(([k, v]) => (
            <button
              key={k}
              type="button"
              className={`lab-tab${depType === k ? ' is-active' : ''}`}
              onClick={() => setDepType(k)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className="lab-verdict is-good">
          <strong>接缝与测试做法：</strong>{DEPS[depType].seam}<br />
          <span className="meta-muted">常见例子：{DEPS[depType].example}</span>
        </div>
      </div>
    </section>
  );
}

// Lab 08: Two-Axis Code Review Matrix & 6-Phase Bug Diagnosis Gatekeeper
export function Lab08ReviewDebug() {
  const [quad, setQuad] = useState('sp-sf');
  const [debugAction, setDebugAction] = useState('');

  const QUADS = {
    'sp-sf': {
      title: '规范 PASS · 规格 FAIL',
      desc: '代码写得极其优雅、零 Fowler 坏味道，但漏掉了规格里“退款需发送异步收据”的核心需求。如果合在一起打总分，它很容易拿 90 分蒙混过关。',
      tone: 'is-bad',
    },
    'sf-sp': {
      title: '规范 FAIL · 规格 PASS',
      desc: '功能全跑通了，却塞进了三处重复 switch 和跨模块探手（Feature Envy）。拆成两条独立轴报告，才不会让“功能对了”掩盖掉架构腐烂。',
      tone: 'is-warn',
    },
    'both-pass': {
      title: '双轴全 PASS',
      desc: '两个新鲜上下文子 Agent 独立审计均无阻塞项，此时可以放心交由 /pr 生成最小视觉图与前后证据。',
      tone: 'is-good',
    },
  };

  return (
    <section className="lab-card" aria-label="交互实验 08：双轴审查与六阶段排障守门员">
      <div className="lab-head">
        <span className="lab-badge">LAB 08 · 审查 & 排障纪律</span>
        <h3 className="lab-title">双轴审查对照 & 排障 Phase 1 守门员</h3>
      </div>
      <p className="lab-desc">
        先体会为什么 <code>/code-review</code> 绝不把 Standards 与 Spec 合并打分，再面对一个“偶发 5% 失败的支付回调 Bug”选出正确的第一步动作。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs">
          {Object.entries(QUADS).map(([k, v]) => (
            <button
              key={k}
              type="button"
              className={`lab-tab${quad === k ? ' is-active' : ''}`}
              onClick={() => setQuad(k)}
            >
              {v.title}
            </button>
          ))}
        </div>
        <div className={`lab-verdict ${QUADS[quad].tone}`}>{QUADS[quad].desc}</div>
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 8px' }}>
          <strong>现场排障题：</strong>线上回调偶发 5% 丢单，日志里只有一行超时。按 <code>/diagnosing-bugs</code>，你第一步应该干什么？
        </p>
        <div className="lab-choice-row">
          <button
            type="button"
            className={`choice-btn${debugAction === 'guess' ? ' is-picked' : ''}`}
            onClick={() => setDebugAction('guess')}
          >
            先通读 500 行回调源码，猜一个最像的并发锁原因直接修
          </button>
          <button
            type="button"
            className={`choice-btn${debugAction === 'loop' ? ' is-picked' : ''}`}
            onClick={() => setDebugAction('loop')}
          >
            先把并发压测循环跑 100 次加压，把复现率拉到 50%+ 并造出一条秒级必红命令
          </button>
          <button
            type="button"
            className={`choice-btn${debugAction === 'logall' ? ' is-picked' : ''}`}
            onClick={() => setDebugAction('logall')}
          >
            在所有文件里狂打 console.log，上线 grep 碰运气
          </button>
        </div>
        {debugAction && (
          <div className={`lab-verdict${debugAction === 'loop' ? ' is-good' : ' is-bad'}`}>
            {debugAction === 'loop'
              ? '完全命中 Phase 1 核心！5% 复现率的偶发 Bug 根本没法调试；先把复现率拉高、造出一条秒级确定性必红命令，之后最小化→3–5 个可证伪假设→带 [DEBUG-xxxx] 前缀单变量插桩就全是机械推进。'
              : debugAction === 'guess'
                ? '踩中了 /diagnosing-bugs 明令禁止的头号错误：“没有必红命令就先读代码编理论”。没有反馈回路，你会把第一眼看着顺眼的假设当真。'
                : '反模式！Phase 4 明确禁止“全量打日志再 grep”；每条插桩日志必须对应一条可证伪假设，且带唯一 [DEBUG-xxxx] 前缀以便 Phase 6 一键清零。'}
          </div>
        )}
      </div>
    </section>
  );
}

// Lab 09: Triage 5-State Machine Simulator
export function Lab09TriageWizard() {
  const ISSUES = [
    {
      id: 'i1',
      title: '[Issue #857] 建议把 /research 改名，避免和 Copilot 内置命令重名',
      correct: 'wontfix-oos',
      why: '查 .out-of-scope/harness-name-collisions.md 立刻命中历史拒稿记录！贴出解释与命名空间调用方式，标 wontfix 并关闭。',
    },
    {
      id: 'i2',
      title: '[Issue #902] “点击导出偶尔报错”，没贴复现步骤也没贴报错栈',
      correct: 'needs-info',
      why: '验证复现失败且信息不足：贴出带 AI 免责声明的 Triage Notes，列出已核实事实和 2 个具体可答的问题，标 needs-info。',
    },
    {
      id: 'i3',
      title: '[Issue #915] 明确复现的解析 Bug，已定位代码路径且边界清楚',
      correct: 'ready-for-agent',
      why: '已复现核实且不需要人类拍板：写一份可持久化的 Agent Brief 评论，标 bug + ready-for-agent 交给 AFK Agent。',
    },
    {
      id: 'i4',
      title: '[任务] 新同事入职需要打开 AWS / Stripe / GitHub 后台手动拿 6 个密钥写入 .env',
      correct: 'wizard',
      why: '这类任务属于“只有人类能点”的外部手续，不该走 Issue 分诊，直接调用 /wizard 基于固定 template.sh 生成交互式 Bash 向导。',
    },
  ];

  const ACTIONS = [
    { id: 'ready-for-agent', label: '标 ready-for-agent + 写 Brief' },
    { id: 'needs-info', label: '标 needs-info + 写 Triage Notes' },
    { id: 'wontfix-oos', label: '命中 .out-of-scope/ → wontfix' },
    { id: 'wizard', label: '改用 /wizard 生成人工 Bash 向导' },
  ];

  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState({});
  const item = ISSUES[idx];
  const chosen = picks[item.id];

  return (
    <section className="lab-card" aria-label="交互实验 09：Issue 分诊状态机与人工向导路由">
      <div className="lab-head">
        <span className="lab-badge">LAB 09 · 分诊状态机</span>
        <h3 className="lab-title">/triage 五态分诊台 & /wizard 识别器</h3>
      </div>
      <p className="lab-desc">
        面对 4 条真实外部来件，决定应该路由到哪个分诊状态（或改用 <code>/wizard</code>）。注意：<code>/to-tickets</code> 自己拆出的工单绝不进 <code>/triage</code>。
      </p>

      <div className="lab-stage">
        <div className="lab-tabs">
          {ISSUES.map((it, i) => (
            <button
              key={it.id}
              type="button"
              className={`lab-tab${idx === i ? ' is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              来件 {i + 1}
            </button>
          ))}
        </div>
        <p style={{ margin: '0 0 10px' }}><strong>{item.title}</strong></p>
        <div className="lab-choice-row">
          {ACTIONS.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`choice-btn${chosen === a.id ? ' is-picked' : ''}`}
              onClick={() => setPicks((p) => ({ ...p, [item.id]: a.id }))}
            >
              {a.label}
            </button>
          ))}
        </div>
        {chosen && (
          <div className={`lab-verdict${chosen === item.correct ? ' is-good' : ' is-bad'}`}>
            <strong>{chosen === item.correct ? '路由正确：' : '对照分诊规矩再看一眼：'}</strong>{item.why}
          </div>
        )}
      </div>
    </section>
  );
}

// Lab 10: Writing-for-Agents Prompt Surgery & Leading Word Refactor
export function Lab10WritingRetro() {
  const [fixes, setFixes] = useState({ noop: false, negation: false, disclose: false, invoke: false });

  const toggle = (k) => setFixes((p) => ({ ...p, [k]: !p[k] }));
  const appliedCount = Object.values(fixes).filter(Boolean).length;
  const ctxTokens = 1480 - (fixes.noop ? 340 : 0) - (fixes.negation ? 180 : 0) - (fixes.disclose ? 520 : 0) - (fixes.invoke ? 320 : 0);
  const reliability = 52 + (fixes.noop ? 8 : 0) + (fixes.negation ? 16 : 0) + (fixes.disclose ? 14 : 0) + (fixes.invoke ? 8 : 0);

  return (
    <section className="lab-card" aria-label="交互实验 10：Skill 提示词瘦身与引导词重构台">
      <div className="lab-head">
        <span className="lab-badge">LAB 10 · 文档手术台</span>
        <h3 className="lab-title">/writing-for-agents 瘦身与引导词重构</h3>
      </div>
      <p className="lab-desc">
        一份臃肿的 1,480 Token 技能文档同时拖垮了上下文负载和规则遵循率。逐项勾上 <code>writing-for-agents</code> 里的四把手术刀，观察变化：
      </p>

      <div className="lab-stage">
        <div className="lab-metrics">
          <div className="metric-box">
            <div className="metric-val">{ctxTokens} tok</div>
            <div className="metric-lbl">常驻上下文负载</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{reliability}%</div>
            <div className="metric-lbl">步骤执行稳定度（概念模型）</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{appliedCount} / 4</div>
            <div className="metric-lbl">已完成重构项</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button type="button" className={`choice-btn${fixes.noop ? ' is-picked' : ''}`} style={{ textAlign: 'left' }} onClick={() => toggle('noop')}>
            {fixes.noop ? '✓ ' : '○ '} 1. 删掉无用指令（No-op）与环境缓存（如把 package.json 脚本抄进 AGENTS.md）
          </button>
          <button type="button" className={`choice-btn${fixes.negation ? ' is-picked' : ''}`} style={{ textAlign: 'left' }} onClick={() => toggle('negation')}>
            {fixes.negation ? '✓ ' : '○ '} 2. 替换否定词（“别写复杂注释、别跳过测试”）为正向引导词（“单行说明、red before green”）
          </button>
          <button type="button" className={`choice-btn${fixes.disclose ? ' is-picked' : ''}`} style={{ textAlign: 'left' }} onClick={() => toggle('disclose')}>
            {fixes.disclose ? '✓ ' : '○ '} 3. 渐进式披露：把只在 GitLab/局部支线用的大段参考表拆到子文件，主文件只留上下文指针
          </button>
          <button type="button" className={`choice-btn${fixes.invoke ? ' is-picked' : ''}`} style={{ textAlign: 'left' }} onClick={() => toggle('invoke')}>
            {fixes.invoke ? '✓ ' : '○ '} 4. 按调用方切分：纯手工编排流程设 <code>disable-model-invocation: true</code> 归零常驻负载
          </button>
        </div>

        <div className={`lab-verdict${appliedCount === 4 ? ' is-good' : ' is-warn'}`}>
          {appliedCount === 4
            ? '完成全部四项手术！这就是 v1.0 能直接削掉 63% 常驻 Token 的秘密：不靠硬压字数，而是把常驻负载、渐进披露与引导词各放回正确层级。'
            : '继续勾选其余手术项，体会每一种改法如何分别降低“上下文负载”与“执行方差”。（注：以上数值为教学概念模型，真实效果需在自己会话里实测对比。）'}
        </div>
      </div>
    </section>
  );
}

// Lab 11: Fluency vs Storage Strength & Quiz Bias Auditor (/teach)
export function Lab11TeachCognition() {
  const [strategy, setStrategy] = useState('passive');
  const [quizPick, setQuizPick] = useState('');

  return (
    <section className="lab-card" aria-label="交互实验 11：流畅度 vs 存储强度与出题防暗示审计">
      <div className="lab-head">
        <span className="lab-badge">LAB 11 · 认知学习实验室</span>
        <h3 className="lab-title">流畅度 vs 存储强度（/teach 原理）</h3>
      </div>
      <p className="lab-desc">
        比较“让 AI 一口气讲完（高流畅度幻觉）”和“<code>/teach</code> 检索 + 间隔 + 最近发展区”在 30 天后的真留存，并找出下方选择题里的隐藏线索。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs">
          <button type="button" className={`lab-tab${strategy === 'passive' ? ' is-active' : ''}`} onClick={() => setStrategy('passive')}>
            被动听 AI 讲一遍（追求流畅度）
          </button>
          <button type="button" className={`lab-tab${strategy === 'teach' ? ' is-active' : ''}`} onClick={() => setStrategy('teach')}>
            /teach 模式（一手源 + 紧反馈 + 间隔检索）
          </button>
        </div>
        <div className="lab-metrics">
          <div className="metric-box">
            <div className="metric-val">{strategy === 'passive' ? '很爽 / 秒懂' : '有点费劲'}</div>
            <div className="metric-lbl">当下主观流畅感</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{strategy === 'passive' ? '极低' : '高'}</div>
            <div className="metric-lbl">14 天后脱离提示独立用出</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{strategy === 'passive' ? '单次聊天记录' : 'MISSION + 参考卡 + 记录'}</div>
            <div className="metric-lbl">跨会话状态留存</div>
          </div>
        </div>
        <div className={`lab-verdict${strategy === 'teach' ? ' is-good' : ' is-warn'}`}>
          {strategy === 'teach'
            ? '必要难度（Desirable Difficulty）让大脑真正把知识搬进长期存储；知识阶段要降低难度，技能练习阶段要主动加一点费劲的检索。'
            : '只读 AI 的顺畅总结会制造“我学会了”的流畅度错觉；一周后遇到新报错依然两眼一抹黑。'}
        </div>
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 8px' }}>
          <strong>出题质检：</strong><code>teach/SKILL.md</code> 对选择题有一条极细的硬规矩——下面哪道题违反了它？
        </p>
        <div className="lab-choice-row">
          <button type="button" className={`choice-btn${quizPick === 'a' ? ' is-picked' : ''}`} onClick={() => setQuizPick('a')}>
            A 选项 6 个字、B 选项 38 个字且写了完整因果、C 选项 5 个字
          </button>
          <button type="button" className={`choice-btn${quizPick === 'b' ? ' is-picked' : ''}`} onClick={() => setQuizPick('b')}>
            三个选项字数几乎一致，且正确位置在各题间随机轮换
          </button>
        </div>
        {quizPick && (
          <div className={`lab-verdict${quizPick === 'a' ? ' is-good' : ' is-bad'}`}>
            {quizPick === 'a'
              ? '抓到了！teach/SKILL.md 明确要求每个选项字数尽量一致、正确位置轮换，绝不能靠“最长最像教科书的那个选项”泄露答案。'
              : '恰恰相反，B 才是符合 teach/SKILL.md 规范的好题；A 选项长短悬殊，学习者不靠记忆也能蒙对。'}
          </div>
        )}
      </div>
    </section>
  );
}

// Lab 12: Software Factory Brakes & SCOPE.md Gatekeeper
export function Lab12FactoryScope() {
  const [triggers, setTriggers] = useState(3);
  const [brakes, setBrakes] = useState({ checks: true, review: false, human: true });
  const [propIdx, setPropIdx] = useState(0);
  const [propPick, setPropPick] = useState({});

  const brakeCount = Object.values(brakes).filter(Boolean).length;
  const isSlopCannon = triggers >= 3 && brakeCount < 2;

  const PROPOSALS = [
    {
      title: '提议：给 /grill-me 加一个参数 --max-questions=5 限制最多问 5 题',
      verdict: 'reject',
      why: '命中 .out-of-scope/question-limits.md 且没有真实会话失败案例：限制题数直接背离“直到决策树前沿清空”的核心哲学。',
    },
    {
      title: '提议：在 /setup-matt-pocock-skills 里新增原生 Jira 后端支持',
      verdict: 'reject',
      why: '命中 .out-of-scope/mainstream-issue-trackers-only.md：只内置 GitHub / GitLab / Local 三套模板，其余用“Other 自由描述一段话”支持，避免永久维护 CLI 漂移。',
    },
    {
      title: '提议：我在真实会话里跑 /to-tickets，没有父议题时它仍输出了空的 ## Parent 标题',
      verdict: 'accept',
      why: '同时通过 SCOPE.md 两道门槛：① 真实观察到的会话失败；② 符合哲学且不增加多余配置项（这就是 commit 255351f 真实合入的修复！）。',
    },
  ];

  const p = PROPOSALS[propIdx];
  const chosen = propPick[propIdx];

  return (
    <section className="lab-card" aria-label="交互实验 12：软件工厂刹车模拟器与范围守门员">
      <div className="lab-head">
        <span className="lab-badge">LAB 12 · 软件工厂 & 仓库治理</span>
        <h3 className="lab-title">软件工厂三道刹车 & SCOPE.md 守门员</h3>
      </div>
      <p className="lab-desc">
        拉高自动触发器（加速器），再开关 <code>software-factory</code> 的三道刹车，看什么时候会退化成“垃圾大炮（Slop Cannon）”；再用 <code>SCOPE.md</code> 裁决 3 个真实社区提议。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="range-row">
          <label htmlFor="factory-triggers">
            <span>自动触发器数量（Issue / PR / 定时巡检）</span>
            <span>{triggers} 个加速器</span>
          </label>
          <input
            id="factory-triggers"
            type="range"
            min="1"
            max="5"
            value={triggers}
            onChange={(e) => setTriggers(Number(e.target.value))}
          />
        </div>
        <div className="lab-choice-row">
          <button type="button" className={`choice-btn${brakes.checks ? ' is-picked' : ''}`} onClick={() => setBrakes((b) => ({ ...b, checks: !b.checks }))}>
            {brakes.checks ? '✓ ' : '✗ '}刹车 1 · 自动检查（类型/Lint/测试）
          </button>
          <button type="button" className={`choice-btn${brakes.review ? ' is-picked' : ''}`} onClick={() => setBrakes((b) => ({ ...b, review: !b.review }))}>
            {brakes.review ? '✓ ' : '✗ '}刹车 2 · 独立自动审查 Run
          </button>
          <button type="button" className={`choice-btn${brakes.human ? ' is-picked' : ''}`} onClick={() => setBrakes((b) => ({ ...b, human: !b.human }))}>
            {brakes.human ? '✓ ' : '✗ '}刹车 3 · 人类合入前把关
          </button>
        </div>
        <div className={`lab-verdict${isSlopCannon ? ' is-bad' : brakeCount === 3 ? ' is-good' : ' is-warn'}`}>
          {isSlopCannon
            ? '警报：Slop Cannon（垃圾大炮）！没有刹车的加速器只会以十倍速往主分支灌垃圾 PR。必须一次只开一个节流触发器，等刹车赢得信任再放量。'
            : brakeCount === 3
              ? '三道刹车齐全：自动检查拦机械错、冷启动审查 Run 拦规范与规格偏航、人类抽检把新教训反哺回前两道刹车。'
              : '安全边际偏薄：建议先补齐三道刹车，再把触发器节流阀往上拧。'}
        </div>
      </div>

      <div className="lab-stage">
        <div className="lab-tabs">
          {PROPOSALS.map((pr, i) => (
            <button
              key={pr.title}
              type="button"
              className={`lab-tab${propIdx === i ? ' is-active' : ''}`}
              onClick={() => setPropIdx(i)}
            >
              社区提议 {i + 1}
            </button>
          ))}
        </div>
        <p style={{ margin: '0 0 8px' }}><strong>{p.title}</strong></p>
        <div className="lab-choice-row">
          <button type="button" className={`choice-btn${chosen === 'accept' ? ' is-picked' : ''}`} onClick={() => setPropPick((m) => ({ ...m, [propIdx]: 'accept' }))}>
            准予推进（留 Open）
          </button>
          <button type="button" className={`choice-btn${chosen === 'reject' ? ' is-picked' : ''}`} onClick={() => setPropPick((m) => ({ ...m, [propIdx]: 'reject' }))}>
            不予采纳（Close as not planned）
          </button>
        </div>
        {chosen && (
          <div className={`lab-verdict${chosen === p.verdict ? ' is-good' : ' is-bad'}`}>
            <strong>{chosen === p.verdict ? '符合仓库治理红线：' : '回头看看 SCOPE.md：'}</strong>{p.why}
          </div>
        )}
      </div>
    </section>
  );
}
