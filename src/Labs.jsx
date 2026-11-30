import React, { useState } from 'react';
import { Lab07DeepModules, Lab08ReviewDebug, Lab09TriageWizard, Lab10WritingRetro, Lab11TeachCognition, Lab12FactoryScope } from './LabsPart2';

// Lab 01: Decision Tree Frontier & Fact vs Decision Separator
function Lab01GrillingFrontier() {
  const [round, setRound] = useState(1);
  const [picks, setPicks] = useState({ q1: '', q2: '', q3: '' });
  const [factChecks, setFactChecks] = useState({});

  const ITEMS = [
    { id: 'f1', text: '现有项目使用的是哪个 HTTP 框架和路由目录？', type: 'fact', explain: '这是代码库里的客观事实。按 grilling/SKILL.md，Agent 必须派新鲜子 Agent 自己查，绝不能问人类。' },
    { id: 'f2', text: '查邮箱是否已订阅的 API，未命中时返回 200 { subscribed: false } 还是 404？', type: 'decision', explain: '这是契约与业务权衡，属于人类决策。应该放在当前前沿（Frontier）并附推荐答案，让用户回复 yes 即可敲定。' },
    { id: 'f3', text: '限流按 IP 还是按 API Key 计数？若未认证请求允许每分钟几次？', type: 'decision', explain: '依赖“鉴权方式”敲定后才会解锁，属于下一轮前沿问题；在鉴权未定前提前问会变成瞎猜。' },
    { id: 'f4', text: '测试框架是 Vitest 还是 Jest？CI 里跑哪条命令？', type: 'fact', explain: '翻一眼 package.json 和 .github/workflows 就能确定，属于环境事实，绝不打扰人类。' },
  ];

  const settledCount = Object.values(picks).filter(Boolean).length;
  const frontierNodes =
    round === 1
      ? ['Q1 · 鉴权方式（Bearer Token vs 公开）', 'Q2 · 未订阅返回形态（200 vs 404）']
      : ['Q3 · 限流维度（按 Token 桶 vs 按 IP）', 'Q4 · 缓存 TTL 与退订一致性'];

  return (
    <section className="lab-card" aria-label="交互实验 01：决策树前沿拷问模拟器">
      <div className="lab-head">
        <span className="lab-badge">LAB 01 · 拷问前沿推演</span>
        <h3 className="lab-title">决策树前沿模拟器 & 事实/决策分拣台</h3>
      </div>
      <p className="lab-desc">
        模拟 Gergely Orosz 实测的“查邮箱是否订阅 API”需求。上半场体验按<strong>前沿（Frontier）</strong>分轮收敛，下半场判断哪些问题该让子 Agent 自己查、哪些必须问人。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs" role="tablist" aria-label="拷问轮次切换">
          <button
            type="button"
            role="tab"
            aria-selected={round === 1}
            className={`lab-tab${round === 1 ? ' is-active' : ''}`}
            onClick={() => setRound(1)}
          >
            第 1 轮前沿（根节点）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={round === 2}
            className={`lab-tab${round === 2 ? ' is-active' : ''}`}
            onClick={() => setRound(2)}
          >
            第 2 轮前沿（上游敲定后解锁）
          </button>
        </div>

        <p style={{ margin: '0 0 8px', fontSize: 13.5 }}>
          <strong>当前活跃前沿：</strong>{frontierNodes.join(' ｜ ')}
        </p>

        {round === 1 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="node-card is-frontier">
              <strong>❓ Q1 - 鉴权方式：</strong>这是内部服务调用还是前端公开接口？<br />
              <span className="meta-muted">➡️ 推荐：仅内部调用，走 Bearer Token 鉴权（回复 yes 接受）。</span>
              <div className="lab-choice-row">
                <button
                  type="button"
                  className={`choice-btn${picks.q1 === 'yes' ? ' is-picked' : ''}`}
                  onClick={() => setPicks((p) => ({ ...p, q1: 'yes' }))}
                >
                  Yes · 接受推荐（Bearer Token）
                </button>
                <button
                  type="button"
                  className={`choice-btn${picks.q1 === 'public' ? ' is-picked' : ''}`}
                  onClick={() => setPicks((p) => ({ ...p, q1: 'public' }))}
                >
                  改为公开接口（需防邮箱枚举）
                </button>
              </div>
            </div>

            <div className="node-card is-frontier">
              <strong>❓ Q2 - 未订阅语义：</strong>查不到邮箱时返回什么？<br />
              <span className="meta-muted">➡️ 推荐：返回 200 + <code>{`{ subscribed: false }`}</code>，不把业务状态混进 404。</span>
              <div className="lab-choice-row">
                <button
                  type="button"
                  className={`choice-btn${picks.q2 === 'yes' ? ' is-picked' : ''}`}
                  onClick={() => setPicks((p) => ({ ...p, q2: 'yes' }))}
                >
                  Yes · 接受推荐（200 布尔值）
                </button>
                <button
                  type="button"
                  className={`choice-btn${picks.q2 === '404' ? ' is-picked' : ''}`}
                  onClick={() => setPicks((p) => ({ ...p, q2: '404' }))}
                >
                  改为 404 Not Found
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="node-card is-frontier">
            <strong>❓ Q3 - 限流策略（已根据 Q1 自动重算）：</strong>
            {picks.q1 === 'public'
              ? '你刚才选了公开接口，前沿立刻切换为：是否加人机验证并按 IP 限流每分钟 10 次，同时对响应耗时做恒定化以防邮箱枚举？'
              : '你已敲定内部 Bearer Token，前沿收敛为：按调用方 Token 维度限流每分钟 120 次，无需防枚举延迟。'}
            <div className="lab-choice-row">
              <button
                type="button"
                className={`choice-btn${picks.q3 === 'yes' ? ' is-picked' : ''}`}
                onClick={() => setPicks((p) => ({ ...p, q3: 'yes' }))}
              >
                Yes · 确认前沿决策并清空剩余分支
              </button>
            </div>
          </div>
        )}

        <div className={`lab-verdict${settledCount >= 2 ? ' is-good' : ''}`}>
          已解决节点：<strong>{settledCount} / 3</strong>。
          {picks.q1 === 'public'
            ? ' 注意看第 2 轮的变化：第 1 轮把鉴权改成“公开接口”后，下游前沿自动长出了“防邮箱枚举”分支——这就是为什么 grilling 禁止在同一轮提前猜下游问题。'
            : ' 每一题都把措辞写成“yes 即可采纳推荐”，既逼你做决定，又把认知负担压到最低。'}
        </div>
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 10px', fontWeight: 700, fontSize: 13.5 }}>分拣测验：下面 4 个问题，哪些该派子 Agent 自己查，哪些该问人？</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ITEMS.map((it) => {
            const ans = factChecks[it.id];
            const ok = ans && ans === it.type;
            return (
              <div key={it.id} className="node-card">
                <div>{it.text}</div>
                <div className="lab-choice-row">
                  <button
                    type="button"
                    className={`choice-btn${ans === 'fact' ? ' is-picked' : ''}`}
                    onClick={() => setFactChecks((m) => ({ ...m, [it.id]: 'fact' }))}
                  >
                    事实 · 派子 Agent 查
                  </button>
                  <button
                    type="button"
                    className={`choice-btn${ans === 'decision' ? ' is-picked' : ''}`}
                    onClick={() => setFactChecks((m) => ({ ...m, [it.id]: 'decision' }))}
                  >
                    决策 · 问人类
                  </button>
                </div>
                {ans && (
                  <p style={{ margin: '8px 0 0', fontSize: 13, color: ok ? 'var(--success)' : 'var(--error)' }}>
                    {ok ? '判断准确：' : '边界看偏了：'}{it.explain}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Lab 02: Ubiquitous Language Compressor & ADR Gatekeeper
function Lab02DomainAdr() {
  const [mode, setMode] = useState('before');
  const [adrIdx, setAdrIdx] = useState(0);
  const [adrPick, setAdrPick] = useState({});

  const ADR_CASES = [
    {
      title: '用 PostgreSQL 还是 SQLite 存主订单写模型',
      hard: true,
      surprising: true,
      tradeoff: true,
      verdict: 'write',
      reason: '三条全中：上线后切换数据库成本极高（难逆转），未来维护者会疑惑为何不用更轻的方案（易困惑），且存在并发写与运维复杂度的真实权衡。',
    },
    {
      title: '把按钮圆角从 6px 改成 8px',
      hard: false,
      surprising: false,
      tradeoff: false,
      verdict: 'skip',
      reason: '随时能一分钟改回去，不是 ADR 的菜。乱写 ADR 只会制造文档噪声。',
    },
    {
      title: '故意保留一段看起来多余的串行队列，避免第三方支付网关并发扣款死锁',
      hard: true,
      surprising: true,
      tradeoff: true,
      verdict: 'write',
      reason: '三条全中！如果不写 ADR，三个月后的新 Agent 看到“多余的串行队列”一定会好心重构掉，把线上扣款搞炸。',
    },
    {
      title: '用 TypeScript 写工具函数（全仓库本来就是 TypeScript 项目）',
      hard: false,
      surprising: false,
      tradeoff: false,
      verdict: 'skip',
      reason: '既不令人意外，也不存在真实备选权衡，跳过。',
    },
  ];

  const c = ADR_CASES[adrIdx];
  const userVerdict = adrPick[adrIdx];

  return (
    <section className="lab-card" aria-label="交互实验 02：统一语言压缩台与 ADR 三问法官">
      <div className="lab-head">
        <span className="lab-badge">LAB 02 · 统一语言 & ADR</span>
        <h3 className="lab-title">统一语言压缩对比 & ADR 准入三问法官</h3>
      </div>
      <p className="lab-desc">
        亲眼对比 Matt 在 <code>course-video-manager</code> 里的真实案例，再用 <code>domain-modeling</code> 的三条铁律裁决哪些决定配写进 <code>docs/adr/</code>。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs" role="tablist" aria-label="切换统一语言前后对比">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'before'}
            className={`lab-tab${mode === 'before' ? ' is-active' : ''}`}
            onClick={() => setMode('before')}
          >
            无 GLOSSARY.md（临时描述）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'after'}
            className={`lab-tab${mode === 'after' ? ' is-active' : ''}`}
            onClick={() => setMode('after')}
          >
            有 GLOSSARY.md（统一语言）
          </button>
        </div>

        <div className="lab-metrics">
          <div className="metric-box">
            <div className="metric-val">{mode === 'before' ? '22 词' : '6 词'}</div>
            <div className="metric-lbl">单次表达长度</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{mode === 'before' ? '3 种命名' : '1 个规范词'}</div>
            <div className="metric-lbl">代码里可能出现的变量名</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{mode === 'before' ? '靠猜路径' : '直接 grep'}</div>
            <div className="metric-lbl">新会话 Agent 导航方式</div>
          </div>
        </div>

        <pre className="prompt-code" style={{ background: 'var(--panel)', padding: 10, borderRadius: 6 }}>
          {mode === 'before'
            ? `"There's a problem when a lesson inside a section of a course is made 'real' (i.e. given a spot in the file system)."\n// Agent 可能在代码里混用 makeReal / createLessonFolder / syncDiskLesson`
            : `"There's a problem with the materialization cascade."\n// GLOSSARY.md 已锁死词条，代码、讨论、测试全部围绕 materializationCascade 展开`}
        </pre>
      </div>

      <div className="lab-stage">
        <div className="lab-tabs">
          {ADR_CASES.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className={`lab-tab${adrIdx === i ? ' is-active' : ''}`}
              onClick={() => setAdrIdx(i)}
            >
              案例 {i + 1}
            </button>
          ))}
        </div>
        <p style={{ margin: '0 0 8px' }}><strong>待裁决事项：</strong>{c.title}</p>
        <div className="lab-choice-row">
          <button
            type="button"
            className={`choice-btn${userVerdict === 'write' ? ' is-picked' : ''}`}
            onClick={() => setAdrPick((p) => ({ ...p, [adrIdx]: 'write' }))}
          >
            写一份 ADR
          </button>
          <button
            type="button"
            className={`choice-btn${userVerdict === 'skip' ? ' is-picked' : ''}`}
            onClick={() => setAdrPick((p) => ({ ...p, [adrIdx]: 'skip' }))}
          >
            跳过（不写 ADR）
          </button>
        </div>
        {userVerdict && (
          <div className={`lab-verdict${userVerdict === c.verdict ? ' is-good' : ' is-bad'}`}>
            <strong>{userVerdict === c.verdict ? '裁决准确：' : '再对照三条件：'}</strong>
            难逆转（{c.hard ? '是' : '否'}）· 无上下文会困惑（{c.surprising ? '是' : '否'}）· 真实权衡（{c.tradeoff ? '是' : '否'}）。{c.reason}
          </div>
        )}
      </div>
    </section>
  );
}

// Lab 03: Wayfinder Fog of War DAG Map Simulator
function Lab03WayfinderFog() {
  const [resolved, setResolved] = useState({ d1: false, d2: false, d3: false });
  const [ruledOut, setRuledOut] = useState(false);

  const toggle = (k) => setResolved((prev) => ({ ...prev, [k]: !prev[k] }));
  const d3Unlocked = resolved.d1 && resolved.d2;
  const fogCleared = d3Unlocked && resolved.d3;

  return (
    <section className="lab-card" aria-label="交互实验 03：战争迷雾地图演练台">
      <div className="lab-head">
        <span className="lab-badge">LAB 03 · 战争迷雾地图</span>
        <h3 className="lab-title">/wayfinder 决策地图推进器</h3>
      </div>
      <p className="lab-desc">
        假设你要从零做一个支持多币种与分润的“自建计费平台”。点击解决当前<strong>前沿（Frontier）</strong>的决策工单，观察下游战争迷雾如何毕业为清晰工单，以及何时可以交给 <code>/to-spec</code>。
      </p>

      <div className="lab-stage">
        <div className="node-grid">
          <div className={`node-card${resolved.d1 ? ' is-done' : ' is-frontier'}`}>
            <span className="tag-chip">wayfinder:research · AFK</span>
            <p style={{ margin: '6px 0' }}><strong>调研 Stripe vs Paddle 税务代缴边界</strong></p>
            <button type="button" className="choice-btn" onClick={() => toggle('d1')}>
              {resolved.d1 ? '已关闭（点此重置）' : '派后台子 Agent 解决'}
            </button>
          </div>

          <div className={`node-card${resolved.d2 ? ' is-done' : ' is-frontier'}`}>
            <span className="tag-chip">wayfinder:grilling · HITL</span>
            <p style={{ margin: '6px 0' }}><strong>敲定账本模型：复式记账还是单表流水？</strong></p>
            <button type="button" className="choice-btn" onClick={() => toggle('d2')}>
              {resolved.d2 ? '已关闭（点此重置）' : '完成人机拷问并记录结论'}
            </button>
          </div>

          <div className={`node-card${resolved.d3 ? ' is-done' : d3Unlocked ? ' is-frontier' : ' is-blocked'}`}>
            <span className="tag-chip">wayfinder:prototype · HITL</span>
            <p style={{ margin: '6px 0' }}>
              <strong>{d3Unlocked ? '已从迷雾毕业：退款与部分分润状态机原型' : '战争迷雾（Not yet specified）'}</strong>
            </p>
            <p className="meta-muted" style={{ margin: '0 0 8px' }}>
              {d3Unlocked ? '上游两张决策单已落定，现在可以写单页 HTML 逻辑原型验证状态流转。' : '被前两张决策工单阻塞——现在强行拆工单只会猜错。'}
            </p>
            <button type="button" className="choice-btn" disabled={!d3Unlocked} onClick={() => toggle('d3')}>
              {resolved.d3 ? '原型已定稿（已存 prototype/ 分支）' : '运行 /prototype 解决'}
            </button>
          </div>

          <div className={`node-card${ruledOut ? ' is-out' : ''}`}>
            <span className="tag-chip">范围边界检视</span>
            <p style={{ margin: '6px 0' }}><strong>多租户自定义发票 PDF 排版编辑器</strong></p>
            <p className="meta-muted" style={{ margin: '0 0 8px' }}>
              {ruledOut ? '已关闭并写入 Out of scope（不进入 Decisions so far，不污染主路径）。' : '发现这个需求超出首期目的地，该留在迷雾还是划出范围？'}
            </p>
            <button type="button" className="choice-btn" onClick={() => setRuledOut((v) => !v)}>
              {ruledOut ? '撤销越界标记' : '划入 Out of scope 并关闭'}
            </button>
          </div>
        </div>

        <div className={`lab-verdict${fogCleared ? ' is-good' : ' is-warn'}`}>
          {fogCleared
            ? '前沿已清空！此时停止在 /wayfinder 里继续纠缠，直接交给 /to-spec，把所有已决定的事项折叠成可施工的规格书。'
            : '仍有未决决策工单或迷雾：牢记 wayfinder 只产出“决策”，绝不偷跑写生产代码，且每会话最多只解 1 张决策单（research 除外）。'}
        </div>
      </div>
    </section>
  );
}

// Lab 04: Phase Boundary 5-Step Decision Tree & Host Setup Configurator
function Lab04PhaseBoundaries() {
  const CASES = [
    {
      id: 'c1',
      title: '刚跑完 15 分钟 /grill-with-docs（用了 35k token），紧接着要写小功能实现',
      correct: 'continue',
      why: '第一问就命中“可以继续”：实现阶段需要拷问时的原话作为一手信源，且离 150k 聪明区还早。继续零损耗、零成本。',
    },
    {
      id: 'c2',
      title: '刚用 /to-tickets 把 6 张工单全写进了 GitHub Issues，准备开始写第 1 张工单',
      correct: 'clear',
      why: '第二问命中 /clear：前期的探索与岔路对第 1 张自包含工单已是噪声，清空窗口换回完整 150k 聪明区。',
    },
    {
      id: 'c3',
      title: '在 Claude Code 里拷问完架构，决定切去 Codex 或另一个目录建独立原型',
      correct: 'handoff',
      why: '第三问命中 /handoff：只有“跨宿主 / 跨目录 / 转同事 / 中途分叉支线”需要便携文件时，才用 /handoff 写进 $TMPDIR。',
    },
    {
      id: 'c4',
      title: '代码写完了，想按规范轴和规格轴审一遍 Diff，中途不需要人类插话',
      correct: 'subagent',
      why: '第四问命中 Subagent：任务边界清晰、可 AFK 独立完成，直接丢给新鲜子 Agent 跑完交报告，不弄脏主会话。',
    },
    {
      id: 'c5',
      title: '同目录同工具，刚做完一轮大重构已用掉 135k token，接下来还得带着刚才的判断继续人工 QA',
      correct: 'compact',
      why: '前四问全否才落到兜底项 /compact，并务必附带指引（如 /compact 接下来要 QA 结账流程）防止摘要丢掉关键决定。',
    },
  ];

  const OPTS = [
    { id: 'continue', label: '1. Continue 继续' },
    { id: 'clear', label: '2. /clear 清空' },
    { id: 'handoff', label: '3. /handoff 便携交接' },
    { id: 'subagent', label: '4. Subagent 子代理' },
    { id: 'compact', label: '5. /compact 压缩兜底' },
  ];

  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState({});
  const cur = CASES[idx];
  const chosen = pick[cur.id];

  return (
    <section className="lab-card" aria-label="交互实验 04：阶段边界五选一决策器">
      <div className="lab-head">
        <span className="lab-badge">LAB 04 · 阶段边界决策树</span>
        <h3 className="lab-title">PHASE-BOUNDARIES 五选一实战诊所</h3>
      </div>
      <p className="lab-desc">
        按 <code>PHASE-BOUNDARIES.md</code> 规定的严格顺序自上而下判断（谁先回答“是”就选谁）。记住：<code>/compact</code> 是排在最底部的兜底项，绝不是第一反应。
      </p>

      <div className="lab-stage">
        <div className="lab-tabs">
          {CASES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`lab-tab${idx === i ? ' is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              场景 {i + 1}
            </button>
          ))}
        </div>

        <p style={{ margin: '0 0 10px' }}><strong>当前停顿点：</strong>{cur.title}</p>
        <div className="lab-choice-row">
          {OPTS.map((o) => (
            <button
              key={o.id}
              type="button"
              className={`choice-btn${chosen === o.id ? ' is-picked' : ''}`}
              onClick={() => setPick((p) => ({ ...p, [cur.id]: o.id }))}
            >
              {o.label}
            </button>
          ))}
        </div>

        {chosen && (
          <div className={`lab-verdict${chosen === cur.correct ? ' is-good' : ' is-bad'}`}>
            <strong>{chosen === cur.correct ? '命中最佳边界动作：' : `更优解是 ${OPTS.find((x) => x.id === cur.correct)?.label}：`}</strong>
            {cur.why}
          </div>
        )}
      </div>
    </section>
  );
}

// Lab 05: Tracer Bullet Vertical Slice vs Horizontal Slice & Expand-Contract
function Lab05TracerSlices() {
  const [sliceMode, setSliceMode] = useState('vertical');
  const [ecStep, setEcStep] = useState(0);

  const EC_STEPS = [
    { name: '阶段 1 · Expand（扩展并存）', detail: '新增 user_email 列并双写，老列 email 原封不动。此时 0 个调用方报错，CI 保持绿灯。', ci: 'PASS' },
    { name: '阶段 2 · Migrate（按爆炸半径分批迁移）', detail: '按包/目录拆成 3 张独立工单依次改读新列，每张单都阻塞于 Expand 且独立绿灯合并。', ci: 'PASS' },
    { name: '阶段 3 · Contract（收缩删旧）', detail: '等所有迁移工单全部合并、再无任何调用方引用老列后，单开一张工单删掉老列。', ci: 'PASS' },
  ];

  return (
    <section className="lab-card" aria-label="交互实验 05：曳光弹垂直切片与扩展收缩对比台">
      <div className="lab-head">
        <span className="lab-badge">LAB 05 · 工单切分实验室</span>
        <h3 className="lab-title">垂直切片 vs 水平切层 · 加上 Expand-Contract 例外</h3>
      </div>
      <p className="lab-desc">
        需求：给课程站加“收藏夹 + 离线导出”。切换切分方式，观察每张工单做完后是否能独立跑通验收；再演练大范围重命名时的三步收缩法。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs" role="tablist" aria-label="切换工单切分方式">
          <button
            type="button"
            role="tab"
            aria-selected={sliceMode === 'horizontal'}
            className={`lab-tab${sliceMode === 'horizontal' ? ' is-active' : ''}`}
            onClick={() => setSliceMode('horizontal')}
          >
            ✗ 水平切层（反模式）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sliceMode === 'vertical'}
            className={`lab-tab${sliceMode === 'vertical' ? ' is-active' : ''}`}
            onClick={() => setSliceMode('vertical')}
          >
            ✓ 曳光弹垂直切片（/to-tickets 规范）
          </button>
        </div>

        <div className="node-grid">
          {sliceMode === 'horizontal' ? (
            <>
              <div className="node-card is-out"><strong>#1 建收藏夹全部数据库表</strong><br /><span className="meta-muted">做完后用户啥也看不到，没法端到端验证。</span></div>
              <div className="node-card is-out"><strong>#2 写齐 6 个 REST 接口</strong><br /><span className="meta-muted">接口契约靠想象，前端还没接上。</span></div>
              <div className="node-card is-out"><strong>#3 画完前端所有收藏夹组件</strong><br /><span className="meta-muted">联调才发现字段对不上，全部返工。</span></div>
              <div className="node-card is-out"><strong>#4 最后补全所有测试</strong><br /><span className="meta-muted">彻底失去反馈速度上限，AI 在黑灯里狂奔。</span></div>
            </>
          ) : (
            <>
              <div className="node-card is-done"><strong>#1 曳光弹：收藏单条课程（DB + API + 按钮 + 接缝测试）</strong><br /><span className="meta-muted">阻塞：无。合并即刻可点、可测、可演示！</span></div>
              <div className="node-card is-frontier"><strong>#2 取消收藏与空态提示（全栈切片）</strong><br /><span className="meta-muted">阻塞：#1。装进单个新鲜 150k 窗口。</span></div>
              <div className="node-card is-frontier"><strong>#3 导出收藏清单 Markdown（全栈切片）</strong><br /><span className="meta-muted">阻塞：#1（可与 #2 并行！）。</span></div>
              <div className="node-card is-blocked"><strong>#4 批量整理与排序（全栈切片）</strong><br /><span className="meta-muted">阻塞：#2。</span></div>
            </>
          )}
        </div>

        <div className={`lab-verdict${sliceMode === 'vertical' ? ' is-good' : ' is-bad'}`}>
          {sliceMode === 'vertical'
            ? '垂直切片不仅每张单都能独立演示验证，还自然解出了可并行推进的 DAG（#2 与 #3 互不阻塞）。'
            : '按技术层水平切会把所有集成风险堆到最后一天，而且迫使 Agent 在没有真实端到端反馈的情况下猜测接口。'}
        </div>
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 8px', fontWeight: 700, fontSize: 13.5 }}>唯一例外：全库 200 处字段重命名怎么拆？（Expand-Contract）</p>
        <div className="lab-tabs">
          {EC_STEPS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              className={`lab-tab${ecStep === i ? ' is-active' : ''}`}
              onClick={() => setEcStep(i)}
            >
              第 {i + 1} 步
            </button>
          ))}
        </div>
        <div className="node-card is-done">
          <strong>{EC_STEPS[ecStep].name}</strong> · <span className="tag-chip">CI: {EC_STEPS[ecStep].ci}</span>
          <p style={{ margin: '6px 0 0' }}>{EC_STEPS[ecStep].detail}</p>
        </div>
      </div>
    </section>
  );
}

// Lab 06: TDD Anti-Pattern Inspector & /implement-spec Frontier Scheduler
function Lab06TddFrontier() {
  const TESTS = [
    {
      id: 't1',
      code: `test("calculateTotal sums items", () => {\n  const items = [{ price: 10 }, { price: 5 }];\n  const expected = items.reduce((s, i) => s + i.price, 0);\n  expect(calculateTotal(items)).toBe(expected);\n});`,
      verdict: 'tautological',
      explain: '同义反复测试（Tautological）！期望值用和业务代码一模一样的 reduce 算出来，哪怕逻辑写错也会“自圆其说”。期望值必须是独立写死的字面量 15。',
    },
    {
      id: 't2',
      code: `test("checkout calls paymentService.process", async () => {\n  const mock = vi.spyOn(paymentService, "process");\n  await checkout(cart, card);\n  expect(mock).toHaveBeenCalledWith(cart.total);\n});`,
      verdict: 'coupled',
      explain: '实现耦合测试（Implementation-coupled）！它钉死了内部协作者的调用细节，稍微重构内部函数就会全红。应该通过公共接口断言订单状态变为 confirmed。',
    },
    {
      id: 't3',
      code: `test("createUser makes user retrievable", async () => {\n  const user = await createUser({ name: "Alice" });\n  const got = await getUser(user.id);\n  expect(got.name).toBe("Alice");\n});`,
      verdict: 'good',
      explain: '优秀接缝测试！完全通过公共接口验证可观察行为，不直接查底层数据库表，也不依赖私有函数，能安稳活过内部大重构。',
    },
  ];

  const [tIdx, setTIdx] = useState(0);
  const [tPick, setTPick] = useState({});
  const [specStep, setSpecStep] = useState(0);
  const cur = TESTS[tIdx];
  const chosen = tPick[cur.id];

  const SPEC_PHASES = [
    'Step 1: 读规格与工单图 → 拉起独立探索子 Agent（可选）写笔记到仓库外目录',
    'Step 2: 建单条 integration branch → 为当前前沿 2 张无阻塞工单各自拉起新鲜 Worktree 实现子 Agent 并行跑 /tdd',
    'Step 3: 某子 Agent 完成并先合并集成枝最新提交 → 由专用 Merger 子 Agent 合入集成枝 → 前沿解锁下游工单',
    'Step 4: 全部工单完成 → 在集成枝跑一次双轴 /code-review → 新鲜子 Agent 统一修复 → 清理全部 Worktree',
  ];

  return (
    <section className="lab-card" aria-label="交互实验 06：TDD 反模式质检台与前沿并发调度器">
      <div className="lab-head">
        <span className="lab-badge">LAB 06 · TDD 质检 & 并行交付</span>
        <h3 className="lab-title">AI 测试反模式质检台 & /implement-spec 前沿调度</h3>
      </div>
      <p className="lab-desc">
        Matt 在访谈里特意提醒：Agent 极爱写同义反复的“垃圾测试”。逐条审查下面 3 段测试代码，再步进观察 <code>/implement-spec</code> 如何在集成枝上调度独立 Worktree。
      </p>

      <div className="lab-stage" style={{ marginBottom: 14 }}>
        <div className="lab-tabs">
          {TESTS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`lab-tab${tIdx === i ? ' is-active' : ''}`}
              onClick={() => setTIdx(i)}
            >
              测试样本 {i + 1}
            </button>
          ))}
        </div>
        <pre className="prompt-code" style={{ background: 'var(--panel)', padding: 10, borderRadius: 6, marginBottom: 10 }}>
          {cur.code}
        </pre>
        <div className="lab-choice-row">
          <button type="button" className={`choice-btn${chosen === 'good' ? ' is-picked' : ''}`} onClick={() => setTPick((p) => ({ ...p, [cur.id]: 'good' }))}>
            ✓ 合格接缝测试
          </button>
          <button type="button" className={`choice-btn${chosen === 'coupled' ? ' is-picked' : ''}`} onClick={() => setTPick((p) => ({ ...p, [cur.id]: 'coupled' }))}>
            ✗ 实现耦合反模式
          </button>
          <button type="button" className={`choice-btn${chosen === 'tautological' ? ' is-picked' : ''}`} onClick={() => setTPick((p) => ({ ...p, [cur.id]: 'tautological' }))}>
            ✗ 同义反复反模式
          </button>
        </div>
        {chosen && (
          <div className={`lab-verdict${chosen === cur.verdict ? ' is-good' : ' is-bad'}`}>
            <strong>{chosen === cur.verdict ? '火眼金睛：' : '看漏了隐患：'}</strong>{cur.explain}
          </div>
        )}
      </div>

      <div className="lab-stage">
        <p style={{ margin: '0 0 8px', fontWeight: 700, fontSize: 13.5 }}>/implement-spec 任务图并发步进（点击下一步）</p>
        <div className="node-card is-frontier" style={{ marginBottom: 10 }}>
          <strong>{SPEC_PHASES[specStep]}</strong>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setSpecStep((s) => (s + 1) % SPEC_PHASES.length)}
        >
          推进下一阶段（{specStep + 1} / {SPEC_PHASES.length}）→
        </button>
      </div>
    </section>
  );
}

export default function ChapterLab({ labId }) {
  switch (labId) {
    case 'lab01': return <Lab01GrillingFrontier />;
    case 'lab02': return <Lab02DomainAdr />;
    case 'lab03': return <Lab03WayfinderFog />;
    case 'lab04': return <Lab04PhaseBoundaries />;
    case 'lab05': return <Lab05TracerSlices />;
    case 'lab06': return <Lab06TddFrontier />;
    case 'lab07': return <Lab07DeepModules />;
    case 'lab08': return <Lab08ReviewDebug />;
    case 'lab09': return <Lab09TriageWizard />;
    case 'lab10': return <Lab10WritingRetro />;
    case 'lab11': return <Lab11TeachCognition />;
    case 'lab12': return <Lab12FactoryScope />;
    default: return null;
  }
}
