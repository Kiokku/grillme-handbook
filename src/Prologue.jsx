import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, ExternalLink, Search } from 'lucide-react';
import IllustrationFigure from './IllustrationFigure';
import { CHAPTERS } from './chapters';
import { SCENARIOS } from './atlasData';
import { REPO_ROOT, REVISION, VERSION } from './skillsSource';

const WORKFLOW_STEPS = [
  {
    id: 'align',
    phase: '1 · 拷问对齐',
    cmd: '/grill-with-docs',
    what: 'Agent 按决策树前沿分轮追问，替你查代码事实，把共识写进 GLOSSARY.md 与 ADR。',
    boundary: '留在同一上下文窗口，不清空。',
  },
  {
    id: 'explore',
    phase: '2 · 迷雾探索（按需）',
    cmd: '/wayfinder · /prototype · /research',
    what: '超大项目先用 /wayfinder 建决策图；界面或状态存疑时写一次性原型，知识存疑时派后台调研。',
    boundary: '原型建独立分支 prototype/<name>；研究由新鲜子 Agent 落盘。',
  },
  {
    id: 'slice',
    phase: '3 · 规格与切片',
    cmd: '/to-spec → /to-tickets',
    what: '直接综合已有讨论出规格书，锁定最高测试接缝，再切成带阻塞边的曳光弹垂直工单。',
    boundary: '写完 /to-tickets 后才到达第一个清爽的 /clear 边界。',
  },
  {
    id: 'build',
    phase: '4 · 严格交付',
    cmd: '/implement · /implement-spec · /tdd',
    what: '每张工单开新鲜窗口（或独立 Worktree 并行跑前沿），在约定接缝上红→绿切片推进。',
    boundary: '单张工单塞进 150k 聪明区，互相不污染。',
  },
  {
    id: 'close',
    phase: '5 · 双轴审查与复盘',
    cmd: '/code-review · /pr · /retro',
    what: '平行双子 Agent 分审规范轴与规格轴，/pr 附前后实证与门型评估，/retro 升级 Agent 环境。',
    boundary: '在未清空的会话里跑 /retro，或指向会话日志。',
  },
];

export default function Prologue({ onSelectChapter, onNavigate, onOpenAtlas }) {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0].id);
  const [activeStep, setActiveStep] = useState(WORKFLOW_STEPS[0].id);

  const scenario = SCENARIOS.find((s) => s.id === selectedScenario) || SCENARIOS[0];
  const stepObj = WORKFLOW_STEPS.find((s) => s.id === activeStep) || WORKFLOW_STEPS[0];

  return (
    <div className="prologue-wrap">
      <section className="cover-hero">
        <span className="cover-eyebrow">
          mattpocock/skills {VERSION} · commit {REVISION.slice(0, 7)} · MIT
        </span>
        <h1 className="cover-h1">
          先<em>追问</em>清楚，再让 Agent 写代码
        </h1>
        <p className="cover-sub">
          《追问之艺》把 Matt Pocock 开源的 <strong>40 个工程与效率技能</strong>（27 个正式插件技能 + 9 个 Beta + 4 个冻结工具）拆解为 12 章交互式读本。不堆魔法提示词，带你从源码与访谈还原背后的三本老书：<strong>《程序员修炼之道》《领域驱动设计》《软件设计哲学》</strong>。
        </p>

        <div className="cover-cta-row">
          <a href="#prologue-body" className="btn-primary">
            <BookOpen size={16} aria-hidden="true" />
            <span>从序章开始（5 分钟看懂全景）</span>
          </a>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectChapter(CHAPTERS[0].id)}
          >
            <span>直奔第 01 章 · /grill-me</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenAtlas}>
            <Search size={15} aria-hidden="true" />
            <span>速查 40 技能（Cmd+K）</span>
          </button>
        </div>

        {/* Cover Lab 00: /ask-matt Interactive Router Triage */}
        <div className="lab-card" aria-label="封面交互实验：/ask-matt 技能分诊台">
          <div className="lab-head">
            <span className="lab-badge">LAB 00 · 首屏动手实验</span>
            <h2 className="lab-title">/ask-matt 技能分诊台：不同现场该进哪条路？</h2>
          </div>
          <p className="lab-desc">
            别一上来死记 40 个斜杠命令。选一个你手头最像的开发现场，看路由器 <code>/ask-matt</code> 会把你领进哪一条技能链路：
          </p>
          <div className="lab-tabs" role="tablist" aria-label="选择真实开发场景">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={sc.id === selectedScenario}
                className={`lab-tab${sc.id === selectedScenario ? ' is-active' : ''}`}
                onClick={() => setSelectedScenario(sc.id)}
              >
                {sc.title}
              </button>
            ))}
          </div>
          <div className="lab-stage triage-highlight">
            <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--muted)' }}>
              <strong>现场特征：</strong>{scenario.when}
            </p>
            <div className="pill-row" style={{ marginBottom: 10 }}>
              {scenario.route.map((cmd, idx) => (
                <React.Fragment key={cmd}>
                  <code className="chapter-skill-pill">{cmd}</code>
                  {idx < scenario.route.length - 1 && <span aria-hidden="true">→</span>}
                </React.Fragment>
              ))}
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 14 }}>{scenario.note}</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onSelectChapter(scenario.chapterId, scenario.sourcePath)}
            >
              <span>翻到对应章节与源码</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cover-stats">
          <div className="stat-card">
            <div className="stat-num">27 + 13</div>
            <div className="stat-label">正式插件技能 + Beta/冻结</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">12 章</div>
            <div className="stat-label">四篇递进 + 13 个交互实验</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">150k</div>
            <div className="stat-label">聪明区上下文设计标尺</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">100%</div>
            <div className="stat-label">原文快照离线逐行对照</div>
          </div>
        </div>
      </section>

      <div id="prologue-body">
        <section className="prologue-section">
          <h2>一、谁是 Matt Pocock？为什么是三本 25 年前的老书？</h2>
          <p>
            在成为 TypeScript 社区家喻户晓的讲师之前，Matt Pocock 在伦敦做了六年声乐与台词教练，教人唱歌、练口音和念莎士比亚戏剧。2017 年左右他为了搬回英国乡下开始自学写代码，先后进入 Stately（XState 团队）与 Vercel（参与 Turbopack 初版文档），随后凭借 Total TypeScript 课程实现 250 万美元营收。
          </p>
          <IllustrationFigure
            variant="banner"
            src="./illustrations/00-skills-panorama.jpg"
            alt="mattpocock/skills 工程全景：Matt Pocock 手捧三本软件工程经典，主流程从 /grill-with-docs 走到 /retro"
            caption="图 00 · mattpocock/skills 全景：上层由人类触发编排（User-invoked），底层由模型可调用的原语与词汇支撑（Model-invoked）。"
          />
          <p style={{ marginTop: 16 }}>
            2025 年底 Claude Opus 4.5 等前沿模型跨过“可以委派代码”的临界点后，Matt 在 The Pragmatic Engineer 访谈中坦承：单纯讲语法的“知识”已经变得极便宜，真正稀缺且杠杆暴涨的是 John Ousterhout 所说的<strong>战略编程（Strategic Programming）</strong>：界定问题、设计深模块接口、建立紧反馈回路。他在 AI Hero 开源的 <code>mattpocock/skills</code> 迅速突破 33 万 Star 与 3,500 万次 <code>skills.sh</code> 安装，靠的正是把《程序员修炼之道》《领域驱动设计》《软件设计哲学》里的经典概念凝练成了可组合的短 Markdown 技能。
          </p>
          <p>
            他把这项核心手法命名为<strong>引导词（Leading Words）</strong>：模型在预训练时早就读过这些工程经典，在提示词和技能里反复使用 <code>tracer bullet</code>、<code>deep module</code>、<code>ubiquitous language</code>、<code>fog of war</code> 等准确术语，能用极少 Token 激活模型深层的工程推理习惯。
          </p>
        </section>

        <section className="prologue-section">
          <h2>二、这套仓库想治好哪四大失败模式？</h2>
          <p>
            Matt 在仓库 <code>README.md</code> 里把工程师用 Coding Agent 最常翻车的现场归结为四类（早期 AI Engineer 演讲中进一步展开为六类，涵盖认知过载与 150k 聪明区衰退），几乎每个技能都是对症下药：
          </p>
          <div className="card-grid-2">
            <div className="info-card">
              <h3>#1 Agent 没做我想要的</h3>
              <p>沟通鸿沟导致缺少共同的「设计概念」。解法是 <code>/grill-me</code> 与 <code>/grill-with-docs</code>：让 Agent 按决策树前沿无情追问，问清再动手。</p>
            </div>
            <div className="info-card">
              <h3>#2 Agent 啰嗦到抓狂</h3>
              <p>每次新会话都得临时猜业务黑话。解法是 <code>/domain-modeling</code> 维护 <code>GLOSSARY.md</code> 统一语言，用 1 个精准词替代 20 个词的绕弯子。</p>
            </div>
            <div className="info-card">
              <h3>#3 代码跑不起来或假测试</h3>
              <p>没有紧反馈回路等于黑灯瞎火赶路。解法是 <code>/tdd</code>（约定接缝、红绿垂直切片）与 <code>/diagnosing-bugs</code>（拿不到必红回路不许猜）。</p>
            </div>
            <div className="info-card">
              <h3>#4 越改越像一团泥球</h3>
              <p>Agent 写代码越快，软件熵增越快。解法是 <code>/codebase-design</code> 与 <code>/improve-codebase-architecture</code>，定期把浅模块压成深模块。</p>
            </div>
          </div>
        </section>

        <section className="prologue-section">
          <h2>三、如何放进你的真实开发流程？</h2>
          <p>
            与 BMAD、Spec-Kit 等“替你接管全流程”的重型框架不同，<code>mattpocock/skills</code> 刻意保持轻小、可拆、可改。点击下方五个阶段，看每一环该调用什么技能以及上下文该怎么切：
          </p>
          <div className="lab-tabs" role="tablist" aria-label="主流程五阶段切换">
            {WORKFLOW_STEPS.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === activeStep}
                className={`lab-tab${st.id === activeStep ? ' is-active' : ''}`}
                onClick={() => setActiveStep(st.id)}
              >
                {st.phase}
              </button>
            ))}
          </div>
          <div className="lab-stage">
            <p style={{ margin: '0 0 6px' }}>
              <strong>核心技能：</strong><code>{stepObj.cmd}</code>
            </p>
            <p style={{ margin: '0 0 6px' }}>{stepObj.what}</p>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)' }}>
              <strong>上下文策略：</strong>{stepObj.boundary}
            </p>
          </div>
        </section>

        <section className="prologue-section">
          <h2>四、三条阅读路线（按你的时间选）</h2>
          <div className="card-grid-3">
            <button
              type="button"
              className="route-card-btn"
              onClick={() => onSelectChapter('ch04-setup-boundaries')}
            >
              <span className="route-tag">ROUTE A · 20 分钟上手</span>
              <strong>先把工具装进仓库用起来</strong>
              <span className="atlas-item-desc">读第 04 章（安装与边界）→ 第 01 章（拷问）→ 第 05–06 章（规格与 TDD），配每章 30 秒行动卡直接开干。</span>
            </button>
            <button
              type="button"
              className="route-card-btn"
              onClick={() => onSelectChapter('ch01-grilling-frontier')}
            >
              <span className="route-tag">ROUTE B · 4 小时系统精读</span>
              <strong>吃透战略工程与文档方法论</strong>
              <span className="atlas-item-desc">按 01 → 12 章顺序读完并动手做完 12 个交互实验，把深模块、双轴审查和写给 Agent 的文档练成肌肉记忆。</span>
            </button>
            <button
              type="button"
              className="route-card-btn"
              onClick={() => onSelectChapter('ch10-writing-retro')}
            >
              <span className="route-tag">ROUTE C · 团队负责人 / Skill 作者</span>
              <strong>打造团队自己的 Skill 与工厂</strong>
              <span className="atlas-item-desc">重点看第 07 章（深模块）→ 第 09 章（分诊）→ 第 10 章（writing-for-agents & retro）→ 第 12 章（软件工厂与治理）。</span>
            </button>
          </div>
        </section>

        <section className="prologue-section">
          <h2>五、全书章节地图与姊妹读本</h2>
          <p>
            每章右侧均挂载固定版本原文快照（<a href={REPO_ROOT} target="_blank" rel="noreferrer"><code>mattpocock/skills@{REVISION.slice(0, 7)}</code></a>），正文中的英文专业词首次出现时可点击直接查看释义。想查阅资料出处或对比三部曲的其他两本，请前往 <button type="button" className="term-trigger" onClick={() => onNavigate('sources')}>版本与来源说明</button>：
          </p>
          <div className="atlas-list" style={{ marginTop: 14 }}>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className="atlas-item-btn"
                onClick={() => onSelectChapter(ch.id)}
              >
                <div className="atlas-item-head">
                  <strong>{ch.num} · {ch.title}</strong>
                  <code style={{ fontSize: 11 }}>{ch.skillsTag}</code>
                </div>
                <span className="atlas-item-desc">{ch.lead}</span>
              </button>
            ))}
          </div>
          <p className="meta-muted" style={{ marginTop: 18 }}>
            姊妹交互读本：<a href="https://kiokku.github.io/ui-motion-book/" target="_blank" rel="noreferrer">《感知之书 · UI 动效交互读本》</a>（Emil Kowalski） · <a href="https://kiokku.github.io/pstackbook/" target="_blank" rel="noreferrer">《后厨之艺 · pstack 交互式读本》</a>（Lauren Tan `@poteto`）。本书为独立中文教学整理与注解，非 Matt Pocock 官方出版物。
          </p>
        </section>
      </div>
    </div>
  );
}
