// Chapters 07–12 of 《拷问之书 · mattpocock/skills 交互式读本》

export const CHAPTERS_PART_2 = [
  {
    id: 'ch07-deep-modules',
    num: '07',
    part: 'quality',
    title: '架构深模块：为失忆的 Agent 修建好环境',
    en: 'Deep Modules, Memento-Driven Dev & Design It Twice',
    skillsTag: '/codebase-design · /improve-codebase-architecture',
    level: '架构核心',
    minutes: 21,
    lead: '人类工程师能靠脑子里的长期记忆硬扛一团乱麻的代码库；Agent 每天醒来都是失忆初见，浅模块迷宫会直接把它绕晕。',
    goal: '掌握 codebase-design 的 8 个精确架构词与删除测试；学会用 /improve-codebase-architecture 按变更热点找加深机会，并用「设计两次」并行探索接口。',
    labId: 'lab07',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'codebase-design/SKILL.md', path: 'skills/engineering/codebase-design/SKILL.md', anchors: ['Glossary', 'Principles', 'Rejected framings'] },
      { label: 'codebase-design/DEEPENING.md', path: 'skills/engineering/codebase-design/DEEPENING.md', anchors: ['Dependency categories', 'replace, don\'t layer'] },
      { label: 'codebase-design/DESIGN-IT-TWICE.md', path: 'skills/engineering/codebase-design/DESIGN-IT-TWICE.md', anchors: ['Spawn sub-agents'] },
      { label: 'improve-codebase-architecture/SKILL.md', path: 'skills/engineering/improve-codebase-architecture/SKILL.md', anchors: ['Scope before you scan', 'Present candidates as an HTML report'] },
    ],
    execCard: {
      when: '每隔几天做一次代码库健康巡检，或者感到 Agent 每次改一个功能都要翻十几个小文件、改一处牵十处时。',
      rules: [
        '按 git log 变更热点划定扫描范围（YAGNI），优先加深频繁改动的区域，不去折腾几年不动的冷代码。',
        '用“删除测试”辨别浅模块：删掉它若复杂度消失就是多余透传层，删掉它若复杂度在多处调用方爆出才值回票价。',
        '合并成深模块后，把旧浅模块的碎单元测试删掉，只在深模块的新公共接缝写行为测试（replace, don’t layer）。',
      ],
      prompt: '/improve-codebase-architecture 请先查最近 40 次 git log 找出改动最频繁的热点子系统，扫描其中的浅模块加深机会，并生成可视化 HTML 报告让我挑选。',
      skills: ['codebase-design', 'improve-codebase-architecture', 'DEEPENING.md', 'DESIGN-IT-TWICE.md'],
    },
    sections: [
      {
        id: 'ch07-s1',
        title: '《记忆碎片》驱动开发：我们是 Agent 的平台团队',
        badge: '[作者访谈]',
        anchor: 'Glossary',
        paragraphs: [
          'Matt 在 AI Hero 文章与 Pragmatic Engineer 访谈里用了一个过目难忘的比喻：Memento-Driven Development（《记忆碎片》驱动开发）。人类在老项目里呆久了，靠大脑记忆就能绕开暗坑；但每一个新会话启动的 Coding Agent 都像刚入职、没有记忆的新员工，面对你的代码库永远是第一次见面。',
          '因为 Agent 写代码速度极快，它也以前所未有的速度制造软件熵（Software Entropy）。Matt 调侃 YC 合伙人 Jared Friedman 的名言“技术债曾是大代码库才有的烦恼”时补了一刀：“是的，现在小代码库里也能迅速长满技术债了。”所以他把工程师的新身份总结成一句话：“我们本质上就是自己 Agent 的平台团队和园丁。”',
          '他甚至提炼出了对抗认知过载的解法——设计接口，委托实现（Design the interface, delegate the implementation）。把深模块当成灰箱：人类把关接口契约与接缝测试，内部实现交给 Agent，大脑才不会被海量 Diff 压垮。',
        ],
      },
      {
        id: 'ch07-s2',
        title: '重新定义深模块：用杠杆与局部性，不用代码行数比',
        badge: '[仓库规范]',
        anchor: 'Rejected framings',
        paragraphs: [
          'codebase-design/SKILL.md 是整个仓库的架构词汇单源真值，它极其严格地要求统一使用 8 个词——Module、Interface、Implementation、Depth、Seam、Adapter、Leverage、Locality——不要随意换成模糊的 component、service、API 或 boundary（boundary 留给 DDD 的限界上下文）。',
          '有意思的是，Matt 在这里对 John Ousterhout 原书做了一次非常务实的修正：在 Rejected framings 里，他明确否定了“用实现行数 ÷ 接口行数来衡量深度”，因为那样会变相鼓励把实现写臃肿。他把 Depth 重新定义为接口上的杠杆（Leverage：调用方每学习一单位接口能换取多少能力）加上维护者的局部性（Locality：变更、排障和测试集中在同一处）。同时他也扩大了 Interface 的定义：不只是 TypeScript 的 interface 关键字，还包括调用方必须知道的不变量、调用顺序、错误模式和性能特征。',
          '四条日常铁律都很趁手：深度是接口属性（内部照样可以拆小块私有实现），透传废层用删除测试辨别，接口本身就是测试面。至于接缝，只有一个适配器说明它是空想，有两个适配器（例如生产与测试）才是真接缝。',
        ],
      },
      {
        id: 'ch07-s3',
        title: '四类依赖与“替换而非叠层”测试法',
        badge: '[仓库规范]',
        anchor: 'Dependency categories',
        paragraphs: [
          '把一堆浅模块合并成深模块时，最卡手的问题是里面的数据库和外部接口怎么测。DEEPENING.md 把所有依赖分进四类：进程内纯计算直接合并测试；有本地替身的依赖（如 PGLite 或内存文件系统）把接缝藏在内部，直接挂替身跑测试。遇到自研远程服务时，在接缝定义 Port，生产注入 HTTP/gRPC 适配器，测试注入内存适配器；不可控的第三方服务（如 Stripe、Twilio）则用注入 Port 配精简 Mock 适配器。',
          '合并完成后有一条很多人舍不得执行的规矩：replace, don’t layer（替换，不要叠层）。原来绑在各浅模块上的细碎单元测试一旦有了深模块公共接缝的行为测试，就成了纯负担，应该干脆删掉，否则今后每次改内部结构都要去修这些僵尸测试。',
        ],
      },
      {
        id: 'ch07-s4',
        title: '可视化 HTML 报告与并行「设计两次」',
        badge: '[仓库规范]',
        anchor: 'Spawn sub-agents',
        paragraphs: [
          'improve-codebase-architecture/SKILL.md 的执行节奏讲究克制：第一步遵循 YAGNI 先读 git log 找近期高频变更热点（常改的地方加深才回本），不去全库瞎扫；再派新鲜子 Agent 顺着真实阅读阻力找浅模块、只为好测而硬抽的纯函数以及跨接缝泄漏。',
          '第二步它不吐一屏难读的纯文本列表，而是往系统临时目录写入一份自带 Tailwind + Mermaid 与手绘前后对比图的可视化单页 HTML 报告并自动打开浏览器，每张候选卡片标明推荐强度（Strong / Worth exploring / Speculative），绝不弄脏仓库。挑中候选后立刻切入 grilling + domain-modeling 拷问细节；如果拒绝某个建议的理由很有份量，还会提议记成 ADR 防止下次巡检反复旧事重提。',
          '当你拿不准新深模块的接口该怎么设计时，DESIGN-IT-TWICE.md 会让你先读一段问题空间说明，同时后台并发拉起 3–4 个全新上下文子 Agent，给它们各自不同的极端约束（最小 1–3 入口 / 最大扩展性 / 极致默认易用 / 端口适配器），产出的几套截然不同的接口按深度、局部性与接缝位置横向对比，最后给出有态度的推荐或混合方案。',
        ],
      },
    ],
    table: {
      caption: '表 07 · codebase-design 核心词表与易混禁词对照',
      headers: ['规范术语', '精确含义', '明确避免的词'],
      rows: [
        ['Module', '任何带接口与实现的封装体（尺度无关，可小至函数大至子系统）', 'unit / component / service'],
        ['Interface', '调用方正确使用该模块必须知道的一切（类型、不变量、顺序、错误与性能）', 'API / signature（过窄）'],
        ['Seam', '无需改动内部即可改变或观察行为的接口落点（Michael Feathers）', 'boundary（留给 DDD 限界上下文）'],
        ['Adapter', '在接缝处满足接口契约的具体角色（描述槽位而非内部体量）', '与 Implementation 混用'],
      ],
    },
    recalls: [
      {
        q: '为什么 codebase-design 拒绝用“实现行数 ÷ 接口行数”来衡量模块深度？它改用哪两个指标？',
        hint: '想想行数比指标会被什么行为钻空子。',
        a: '按行数比衡量深度会变相奖励把实现写得冗长臃肿。Matt 改用面向调用方的接口杠杆（Leverage：每学一单位接口换取多少能力）与面向维护者的局部性（Locality：变更与排障集中在同一处）。',
      },
      {
        q: '“一个适配器是假想接缝，两个适配器才是真接缝”是什么意思？',
        hint: '对照生产实现和测试替身想想过度抽象的危害。',
        a: '如果在某个边界上实际只有一套实现，强行抽象出一层接口/Port 只是多余的间接层；只有当该接缝确实要承载至少两套不同适配器（最典型的是生产 HTTP 适配器 + 测试内存适配器）时，这个接缝才成立。',
      },
      {
        q: '为什么把几个浅模块合并成深模块后，DEEPENING.md 建议删掉原有的浅单元测试而不是留着“双重保险”？',
        hint: '想想后续重构深模块内部结构时会发生什么。',
        a: '旧浅测试紧绑在被藏起来的内部结构上，并不会增加新的行为保障，反而在日后内部重构时成批报错、拖慢节奏；应当用公共接缝上的行为测试替换它们，而不是层层叠加。',
      },
    ],
    mission: '在你的代码库跑 git log --stat -n 30 找出改动最频繁的 3 个目录，挑出一组需要来回跳转 4 个以上小文件才能读懂的链路，对其中最薄的一层做一次“删除测试”，写下如果把它压进深模块、新的单一入口应该长什么样。',
  },

  {
    id: 'ch08-review-pr-debug',
    num: '08',
    part: 'quality',
    title: '双轴审查、实证 PR 与六阶段排障纪律',
    en: 'Two-Axis Code Review, Show-Me PRs & 6-Phase Bug Diagnosis',
    skillsTag: '/code-review · /pr · /diagnosing-bugs',
    level: '质量防线',
    minutes: 22,
    lead: '代码写得越来越便宜，但“读代码、审改动、查诡异 Bug”一点没变便宜——这三把技能专攻代码外围的真实瓶颈。',
    goal: '理解 /code-review 为何拆成平行双子 Agent 且严禁合并重排；学会用 /pr 写出最小视觉与实证说明；严格执行 /diagnosing-bugs 的 Phase 1 必红回路铁律。',
    labId: 'lab08',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'code-review/SKILL.md', path: 'skills/engineering/code-review/SKILL.md', anchors: ['smell baseline', 'Spawn both sub-agents in parallel', 'Why two axes'] },
      { label: 'pr/SKILL.md', path: 'skills/engineering/pr/SKILL.md', anchors: ['Merge Danger', 'Evidence'] },
      { label: 'diagnosing-bugs/SKILL.md', path: 'skills/engineering/diagnosing-bugs/SKILL.md', anchors: ['Phase 1: Build a feedback loop', 'Phase 3: Hypothesise', 'Phase 5: Fix + regression test'] },
    ],
    execCard: {
      when: '交代码前审查分支 Diff、准备提 PR 给同事看，或者遇到靠第一眼猜不出的疑难 Bug 与性能回退。',
      rules: [
        '/code-review 必须固定三点 Diff 基点，让 Standards 轴与 Spec 轴各自在新鲜上下文并行跑完，聚合时严禁合并重排。',
        '/pr 用最小视觉图讲清改动，附变更前后实证（视觉变更首推截图，逻辑变更附红转绿执行输出），并点明单向门还是双向门。',
        '/diagnosing-bugs 在 Phase 1 造出“秒级、确定、能抓该症状的必红命令”前，严禁读代码编理论。',
      ],
      prompt: '/code-review 请以 main 为固定基点（git diff main...HEAD）并行启动 Standards 轴与 Spec 轴审查，分别报告问题，不要合并重排。',
      skills: ['code-review', 'pr', 'diagnosing-bugs'],
    },
    sections: [
      {
        id: 'ch08-s1',
        title: '/code-review：为什么拆成两条平行隔离轴',
        badge: '[仓库规范]',
        anchor: 'Why two axes',
        paragraphs: [
          'v1.3 发布日志里 Matt 写了一句戳中无数工程师的话：“Writing code got cheap. Reading it did not.”（写代码变便宜了，读代码没有。）/code-review 的核心洞见非常锋利：一次改动可能在一条维度满分、在另一条维度不及格——代码完全遵守规范却漏了规格需求（规范过、规格挂），或者功能全对却塞满耦合与坏味道（规格过、规范挂）。如果让同一个 Agent 混在一起审，它极易被一边带偏，甚至给整体打个含糊高分把另一边盖过去。',
          '因此技能先锁死三点 Diff（git diff <fixed-point>...HEAD）并核实 Diff 非空，再按优先级寻找到原始规格与仓库规范文件，随后同时拉起两个新鲜上下文子 Agent 前台并行审计：Spec 子 Agent 只核对漏做、私自加戏（scope creep）与实现偏差，每条引用规格原句，限 400 词内；Standards 子 Agent 除仓库自身规范外，始终随身携带一份源自 Martin Fowler《重构》第 3 章的 12 种代码坏味道基线（神秘命名、重复代码、依恋情结、数据泥团、基本类型偏执、重复 switch、霰弹式修改、发散式变化、夸夸其谈通用性、过长消息链、中间人、被拒绝的遗赠）。',
          '规范轴有两条极克制的护栏：仓库明文规范永远高于坏味道基线；Linter/类型工具已经能抓的机械错一律跳过，基线坏味道也始终标明只是“启发式判断”而非硬违规。最终两份报告并排呈现在 ## Standards 和 ## Spec 下，明确禁止合并或跨轴挑一个“总冠军问题”。',
        ],
      },
      {
        id: 'ch08-s2',
        title: '/pr：致谢 Dex Horthy 的高信噪比 PR 模板',
        badge: '[仓库规范]',
        anchor: 'Merge Danger',
        paragraphs: [
          'Model-invoked 的 /pr 技能坦诚在 frontmatter 里致谢了 HumanLayer 的 Dex Horthy（原 show-me 技能）。它彻底干掉了 AI 动辄写三屏废话的 PR 模板，只保留三个直击要害的区块：',
          '第一块 Summary：根据改动性质挑最小、最一眼看懂的视觉表达——算法用伪代码、控制流用调用树、UI 用组件树、重构用浅文件树或 diff、多方交互才用 Mermaid，绝不为了炫技全塞一遍。第二块 Evidence：拿变更前后的硬证据说话，前端视觉改动截图是 S 级，后端逻辑测试红转绿和控制台输出是 A 级。第三块 Merge Danger：直接亮明这是一扇双向门（好回滚、低风险）还是单向门（破坏性迁移或对外契约难撤回），再配一个词概括爆炸半径与潜在连带影响。',
        ],
      },
      {
        id: 'ch08-s3',
        title: '/diagnosing-bugs：Phase 1 拿不到红灯回路绝不许猜',
        badge: '[仓库规范]',
        anchor: 'Phase 1: Build a feedback loop',
        paragraphs: [
          '面对诡异 Bug，人类和 LLM 共享同一个致命毛病：瞄两眼代码就跳进第一个听起来合理的猜测里一顿乱改。diagnosing-bugs/SKILL.md 把整个排障锁进了六道带门禁的阶段，并直言“Phase 1 本身就是这个技能的全部，后面五步几乎都是机械活”。',
          'Phase 1 要求你花足够精力构造一条紧反馈回路（tight & red-capable），并按优先序给出 10 种手法：失败测试、curl 脚本、CLI 快照对比、无头浏览器脚本、重放抓包日志、隔离小夹具、1000 次随机模糊测试、git bisect 脚本、双版本差分对比，实在要人点才用 HITL bash 脚本。遇到 1% 偶发 Bug 时，先通过 100 倍循环加压、并发竞争或收窄时间窗把复现率拉到 50% 以上，再动手排查；如果确实造不出回路，必须停下来向用户要环境或脱敏日志（全文首段强制要求所有密钥用 <REDACTED> 脱敏），严禁无回路瞎猜。',
        ],
      },
      {
        id: 'ch08-s4',
        title: '最小化、多假设证伪、带标签插桩与正确接缝回归',
        badge: '[仓库规范]',
        anchor: 'Phase 3: Hypothesise',
        paragraphs: [
          '拿到秒级必红命令后，Phase 2 逐项裁剪输入与步骤做最小化，直到删掉任何剩余元素都会变绿——这不仅大幅缩小排查空间，还直接送你一份干净的回归测试原型。Phase 3 强制在动手试之前先一口气写出 3–5 个排序后的可证伪假设（“若 X 是根因，则改 Y 会让 Bug 消失或恶化”），打破单假设锚定效应，并顺手先给用户看一眼（用户常一眼排掉刚上线无关项，若 AFK 也不阻塞）。',
          'Phase 4 单变量探测，优先断点/REPL，其次定向日志，严禁“全量打日志再 grep”；且每条调试日志必须带唯一前缀 [DEBUG-a4f2]（性能回退则改走基准测量与二分）。Phase 5 写回归测试前还要拷问“代码里有没有合适的接缝”——如果只有过浅的接缝根本锁不住真实调用链，缺接缝本身就是关键发现，修完后要转给 /improve-codebase-architecture 治本。最后 Phase 6 复跑原始未裁剪回路、grep 清光全部 [DEBUG-...] 标记，并把最终坐实的根因写进 Commit/PR 留言留给后来人。',
        ],
      },
    ],
    table: {
      caption: '表 08 · /diagnosing-bugs 六阶段门禁一览',
      headers: ['阶段', '核心任务', '过关门禁（未过绝不进下一阶段）'],
      rows: [
        ['Phase 1', '建造并收紧必红反馈回路（10 种手法）', '已有跑过至少一次的秒级、确定、能抓准症状的单一命令'],
        ['Phase 2', '复现确认 + 逐项裁剪最小化', '每个剩余元素都不可删（删掉任意一项即变绿）'],
        ['Phase 3', '一次性列 3–5 个排序可证伪假设', '每条假设都有明确预测，无依据的直觉直接丢弃'],
        ['Phase 4', '单变量探测 / 带 [DEBUG-xxxx] 前缀插桩', '每次探针只对应一条假设，性能问题先测基线'],
        ['Phase 5', '正确接缝写红灯回归测试 → 修复 → 复跑原场景', '无合适接缝时如实记录架构缺陷，不写假安心测试'],
        ['Phase 6', '清理插桩与原型，根因入 Commit', '原场景不再复现、回归绿灯、grep 无残留 DEBUG 标记'],
      ],
    },
    recalls: [
      {
        q: '为什么 /code-review 不仅要开两个平行子 Agent 分别审 Standards 与 Spec，还明文禁止最后把发现合并重排？',
        hint: '想想“规范全过但需求漏做”和“需求全对但代码烂透”两种情况。',
        a: '平行隔离防止两条审查思路互相污染注意力；禁止合并重排是因为两轴彼此独立，不能让一条轴的完美表现掩盖另一条轴的严重缺陷，也不能跨轴强行比较“缺一个需求”和“一处坏味道”谁更重。',
      },
      {
        q: '在 /diagnosing-bugs 中，遇到复现率只有 1% 的偶发 Bug，Phase 1 的正确策略是什么？',
        hint: '对比“追求一次干净复现”和“提高复现率”。',
        a: '1% 复现率无法有效调试，应当通过循环触发 100 倍、加并发压力、收窄时间窗口或注入延迟等手段把复现率拉高到可稳定调试（如 50%+），先拿到紧反馈回路再谈假设。',
      },
      {
        q: '为什么 Phase 5 说“如果没有合适的接缝来写回归测试，这件事本身就是重要发现”？',
        hint: '联系第 07 章的深模块架构巡检。',
        a: '如果在过浅的接缝硬写单元测试，测试虽然绿了却覆盖不到真实多调用方触发链，只会制造虚假安全感；如实指出缺接缝能促使团队随后用 /improve-codebase-architecture 补齐架构短板。',
      },
    ],
    mission: '下次提 PR 时，照着 pr/SKILL.md 的三段模板（Summary 最小视觉图 / Evidence 前后证据 / Merge Danger 单双向门与爆炸半径）写一次 PR 描述；看看审你代码的同事反馈速度有没有明显变快。',
  },

  {
    id: 'ch09-triage-wizard',
    num: '09',
    part: 'quality',
    title: '外部需求分诊状态机与人工 Bash 向导',
    en: 'Issue/PR Triage State Machine & Interactive Human Wizards',
    skillsTag: '/triage · /wizard',
    level: '团队协作',
    minutes: 17,
    lead: '面向社区或跨团队协作时，两件最耗人精力的琐事：把杂乱来件洗成 Agent 能接的工单，以及反复教人点第三方后台配密钥。',
    goal: '掌握 /triage 的 2 类别 × 5 状态机与查重/拒稿库/复现流程；学会在只有人类能操作外部后台时调用 /wizard 生成标准 Bash 向导。',
    labId: 'lab09',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'triage/SKILL.md', path: 'skills/engineering/triage/SKILL.md', anchors: ['Roles', 'Triage a specific issue or PR', 'Needs-info template'] },
      { label: 'triage/AGENT-BRIEF.md', path: 'skills/engineering/triage/AGENT-BRIEF.md', anchors: ['Agent'] },
      { label: 'triage/OUT-OF-SCOPE.md', path: 'skills/engineering/triage/OUT-OF-SCOPE.md', anchors: ['out-of-scope'] },
      { label: 'wizard/SKILL.md', path: 'skills/engineering/wizard/SKILL.md', anchors: ['template.sh', 'Scope the procedure'] },
    ],
    execCard: {
      when: '需要处理别人提进来的原始 Bug、功能建议或外部 PR；或者遇上配置密钥、开通第三方服务、一次性切换等只有人类能做的手续。',
      rules: [
        '/triage 只处理外部原始来件，绝不去分诊 /to-tickets 自己刚建好的工单；所有公开评论第一行必须带 AI 免责声明。',
        '分诊单个议题必跑三道核查：按领域概念查重 → 查 .out-of-scope/ 历史拒稿库 → 亲手复现 Bug 或拉取外部 PR 跑测试。',
        '只有真需要人类操作外部界面或填私密凭据时才用 /wizard；复用固定 template.sh 库绝不手改库区。',
      ],
      prompt: '/triage 请按最旧优先列出目前未打标签、处于 needs-triage、以及 reporter 回复了 needs-info 的全部外部议题，我来挑一个开始分诊。',
      skills: ['triage', 'AGENT-BRIEF.md', 'OUT-OF-SCOPE.md', 'wizard'],
    },
    sections: [
      {
        id: 'ch09-s1',
        title: '外部 PR 也是议题：2 类别 × 5 状态的极简分诊机',
        badge: '[仓库规范]',
        anchor: 'Roles',
        paragraphs: [
          'ask-matt 反复划清了一条界线：/triage 只处理“不是你生成的原始来件”——社区报的 Bug、外部提的需求、甚至陌生人提来的外部 PR（当仓库在追踪器配置中开启 PR 入口时，triage 把 PR 视作“附带了代码的议题”，只发现外部贡献者 PR 而不打扰协作者进行中的工作）。自己用 /to-tickets 拆出的工单天生就是 agent-ready，绝不进 /triage。',
          '整套状态机极其干净：每个经过分诊的议题必须恰好携带 1 个类别角色（bug / enhancement）与 1 个状态角色（needs-triage / needs-info / ready-for-agent / ready-for-human / wontfix）。若发现状态标签冲突，先停下来问维护者。而且所有发到追踪器上的评论必须以固定声明开头：> *This was generated by AI during triage.*，保持社区透明度。',
        ],
      },
      {
        id: 'ch09-s2',
        title: '查重、查拒稿库、真复现：不靠感觉贴标签',
        badge: '[仓库规范]',
        anchor: 'Triage a specific issue or PR',
        paragraphs: [
          '让 /triage 处理具体议题 #42 时，它严格按五步推进，绝不扫一眼标题就拍脑袋贴标签。首先通读正文、评论与既有分诊笔记（防重复问已答问题），接着做两项冷启动核查：按领域概念而非字面关键词在代码库里查重（若已实现，关单指向位置且不写进拒稿库），以及扫描 .out-of-scope/*.md 看历史上是否已经拒过同类概念。',
          '其次，在进入拷问前必须先核实对方说法是否成立：报 Bug 就按步骤亲手复现，外部 PR 就拉取分支实跑测试——证实、失败还是信息不足，全用实测说话。只有确需补齐边界时，才调用 grilling + domain-modeling 和维护者对齐。最终落定状态：交给 AFK Agent 就贴 durable Agent Brief（AGENT-BRIEF.md）；缺信息就贴结构化 Triage Notes 列清已核实事实和具体可答问题；拒绝新功能建议则写一份新文档进 .out-of-scope/ 再附上链接关单，把一次拒绝变成永久集体记忆。',
        ],
      },
      {
        id: 'ch09-s3',
        title: '/wizard：把“人类专属苦差事”变成丝滑 Bash 向导',
        badge: '[仓库规范]',
        anchor: 'template.sh',
        paragraphs: [
          '做工程总有一些墙是 Agent 过不去的：登录第三方云厂商控制台点按钮、申请 OAuth Client Secret、往 GitHub Actions 填 CI 密钥、或者执行需要二次确认的线上一次性割接。传统做法是让 AI 在聊天窗里吐一大段文字教程，你一边来回切窗口复制粘贴，一边祈祷别漏写一个环境变量。',
          '/wizard（Model-invoked，所以 Agent 一撞上人类墙就会主动掏出它）给出了一个极聪明的工程解法：生成一份交互式 Bash 向导脚本。更妙的是，脚本里所有繁琐的交互体验——分阶段清屏进度条、跨平台自动打开浏览器 URL（含 WSL）、密码级隐藏输入 ask_secret、幂等更新 .env、写 gh secret/variable 以及不可逆操作前的 confirm 闸门——全都封装在固定不变的 template.sh 库区里。Agent 严禁手改库区，只需要专注扫描仓库里的 .env.example 与 .github/workflows/* 梳理出所有阶段和变量，把具体 stage 填在 STAGES 标记下方。',
        ],
      },
      {
        id: 'ch09-s4',
        title: '静态验证与生命周期：绝不乱跑，用完即删或进 README',
        badge: '[仓库规范]',
        anchor: 'Scope the procedure',
        paragraphs: [
          'wizard/SKILL.md 末尾的两条收尾规矩同样地道：第一，Agent 生成完脚本后只做 bash -n、shellcheck 和静态变量核对（确认每个 set_secret 都精确匹配 CI 里的 secrets.* 引用），绝不能自己端到端试跑——因为它会弹浏览器并阻塞等待真人输入。第二，向导默认是一次性临时工具（写到 scratch 或 scripts/，跑完删掉），只有团队反复要用的入职或环境初始化流程才提交进仓库并挂到 README 里，让下一个人直接跑脚本，不必再找 AI 重问一遍。',
        ],
      },
    ],
    table: {
      caption: '表 09 · /triage 五种状态角色与落盘产物',
      headers: ['状态角色', '含义', '对应动作与产物'],
      rows: [
        ['needs-triage', '待维护者评估或刚收到回复需重评', '排在待办队列（未标 → needs-triage → 已回复的 needs-info）'],
        ['needs-info', '卡在报告者补充信息', '贴带免责声明的 Triage Notes：写清已核实事实 + 具体可答问题'],
        ['ready-for-agent', '规格清晰，可交 AFK Agent', '贴 Agent Brief 评论（对外部 PR 表示附上后续修改简报）'],
        ['ready-for-human', '需人类判断、外部权限或人工合并', '同 Brief 结构，额外写明为何无法委派 Agent'],
        ['wontfix', '不予推进并关单', '已实现则指明代码位置；被拒功能则写入 .out-of-scope/ 并附链'],
      ],
    },
    recalls: [
      {
        q: '在 /triage 里，“功能已经存在而关闭的 wontfix”和“产品理念拒绝而关闭的 wontfix”，在 .out-of-scope/ 处理上有什么区别？',
        hint: '想想 .out-of-scope/ 知识库收录的是什么。',
        a: '已实现的功能只需指出它在代码库的位置然后关单，绝不能写入 .out-of-scope/（那是给“被拒绝概念”用的知识库）；只有明确拒绝的 enhancement 才需要记录进 .out-of-scope/ 并在关单评论里挂上链接。',
      },
      {
        q: '为什么 /wizard 严格规定 Agent 不能修改 template.sh 里 STAGES 标记上方的库代码？',
        hint: '从交互一致性与减少脚本出错面两个角度看。',
        a: '跨平台开网页、隐藏输密码、幂等改 .env 和进度确认都是已经验证稳妥的通用体验；锁死库区让 Agent 只编排业务 stages，既保证每个向导手感统一，又避免模型反复重造轮子引入 Shell Bug。',
      },
      {
        q: '什么时候不应该使用 /wizard？',
        hint: '回忆 wizard/SKILL.md description 里的最后一句。',
        a: '凡是 Agent 自己就能用 CLI 或代码自动完成的步骤，都应该直接由 Agent 执行，不要甩给人类做向导；/wizard 仅用于真正需要人类介入的外部界面、私密凭据或人工割接。',
      },
    ],
    mission: '检查你仓库里是否有入职或部署时必须手填 5 个以上环境变量的流程，试着对照 .env.example 与 CI workflows 列出所有“只有人类能点”的阶段清单；如果仓库有开源 Issue，挑 3 条历史拒绝过的提议写进 .out-of-scope/。',
  },

  {
    id: 'ch10-writing-retro',
    num: '10',
    part: 'meta',
    title: '写给 Agent 读的文档与会话复盘进化',
    en: 'Writing for Agents, Leading Words & Session Retrospectives',
    skillsTag: '/writing-for-agents · /retro',
    level: '元方法论',
    minutes: 24,
    lead: '这是整座仓库含金量最高的元方法论：如何用最少上下文负载写出低方差、高稳定度的 Skill 与 AGENTS.md，并在每次踩坑后把环境越磨越利。',
    goal: '彻底掌握上下文指针、两类负载、三层信息层级、引导词与否定词反模式；用 /retro 把会话里的机械错下沉到自动检查，只把判断类留给审查规范。',
    labId: 'lab10',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'writing-for-agents/SKILL.md', path: 'skills/productivity/writing-for-agents/SKILL.md', anchors: ['Context pointers', 'The two loads', 'Information hierarchy', 'Leading words', 'Pruning'] },
      { label: 'SKILL-MECHANICS.md', path: 'skills/productivity/writing-for-agents/SKILL-MECHANICS.md', anchors: ['Invocation', 'Router skills'] },
      { label: 'retro/SKILL.md', path: 'skills/engineering/retro/SKILL.md', anchors: ['Coding standards', 'Implementation vs Review'] },
    ],
    execCard: {
      when: '准备编写或精简团队的 SKILL.md / AGENTS.md / CLAUDE.md，或者刚结束一场磕磕绊绊的编码会话准备复盘提效时。',
      rules: [
        '所有纯手工触发的编排技能一律设 disable-model-invocation: true，把常驻上下文负载归零；靠一个路由器技能缓解人类记忆负担。',
        '用正向引导词（Leading Words）激活预训练先验，少用“不要做 X”否定句（“别想大象”反而把大象拉进注意力）。',
        '跑 /retro 永远优先把机械错下沉成 Linter / Pre-commit / CI，绝不往 AGENTS.md 堆补丁；编码规范交给压力最小的审查 Agent。',
      ],
      prompt: '/retro 请回顾刚才这段会话，按严重程度列出值得改进的 Agent 环境项：先找能用自动检查拦住的机械错，再挑该删的无用指令，最后才考虑补充 CODING_STANDARDS.md。',
      skills: ['writing-for-agents', 'SKILL-MECHANICS.md', 'retro'],
    },
    sections: [
      {
        id: 'ch10-s1',
        title: '两类负载与上下文指针：为什么 v1.0 能砍掉 63% Token',
        badge: '[仓库规范]',
        anchor: 'The two loads',
        paragraphs: [
          'writing-for-agents/SKILL.md 和 SKILL-MECHANICS.md 揭示了一个极其清澈的底层经济学：你往仓库里加的每一行文档，都在消耗两种预算之一——Context load（上下文负载，即每轮对话无论用不用都要被模型读一遍的常驻 Token 与注意力，如 AGENTS.md 与 Model-invoked 技能的 description）和 Cognitive load（认知负载，即需要人类记住“有哪些技能、什么时候该敲哪一个”的心智成本）。',
          '2026 年 6 月的 v1.0 升级中，Matt 给所有由人手动发起的编排技能全部加上了 disable-model-invocation: true，仅靠这一刀就把常驻 Token 消耗直接砍掉 63%。因为用户显式调用的技能不进入模型常驻描述区，上下文负载直接归零；而由此上升的人类记忆负担，则用一个唯一的路由器技能 /ask-matt 兜底（人类只需记住这一个名字）。',
          '凡是常驻的 Context Pointer（上下文指针），必须用最狠的剪刀修剪：前置引导词、每个独立分支只写一个触发词（删掉同义词复读）、砍掉正文里已经有的自我介绍。',
        ],
      },
      {
        id: 'ch10-s2',
        title: '三层信息层级、渐进披露与防「提前交卷」',
        badge: '[仓库规范]',
        anchor: 'Information hierarchy',
        paragraphs: [
          '任何给 Agent 读的文档都由两类原料构成：有序动作（Steps）与按需查表（Reference）。writing-for-agents 把它们排成三层阶梯：第一层是文件内主步骤，第二层是文件内参考（平铺同类规则完全合理，不是坏味道），第三层是披露到外部文件、靠上下文指针按分支加载的参考资料。',
          'Progressive disclosure（渐进式披露）的核心目的不只是省 Token，而是保护信息层级：把只在部分分支才用到的规则推到独立文件，防止大段参考文字把顶部主步骤埋掉，使模型按步骤执行变成抛硬币。同时在单个文件内部坚持 Co-location（就近共置），把同一概念的定义、规矩和例外放在同一标题下。',
          '文档里每一步的末尾都靠 Completion Criterion（完成条件）驱动，它有两个杠杆：Clarity（清晰度）用来对抗模型看见后续步骤就想“提前交卷（premature completion）”的冲动；Demand（要求度）用来驱动模型老老实实深挖干苦活（legwork，例如“核对每一个修改过的模型”远胜过“列一个改动清单”）。如果把关条件实在模糊且模型依然抢跑，就要靠真正的新鲜上下文边界（子 Agent 或交接）把后续步骤藏起来。',
        ],
      },
      {
        id: 'ch10-s3',
        title: '引导词（Leading Words）、别想大象与清扫沉积物',
        badge: '[仓库规范]',
        anchor: 'Leading words',
        paragraphs: [
          'Matt 在 Pragmatic Engineer 访谈里最得意的概念，在 writing-for-agents 中被写成了可直接操作的重构手法：Leading Word（引导词）。与其在三处地方反复写“快速、确定、低开销的回路”，不如把它折叠成一个模型预训练里已经深深扎根的紧凑词——tight（a tight loop）；与其写“你信得过的回路”，不如换成二元可观察词 red（goes red on the bug）。好引导词既省 Token，又在执行时激活先验、在指针处稳稳触发。',
          '与引导词紧挨着的头号反模式是 Negation（否定式约束）：就像“别去想一头大象”反而让脑海里全是大象一样，靠禁令指挥模型会把被禁行为直接拖进上下文。首选永远是正向说出目标行为（如“写单行说明”），只有实在没法正向表达的硬护栏才保留禁令，并且紧跟正向目标。',
          '修剪（Pruning）部分同样直接：环境本身就是真值（package.json 脚本、目录结构、--help 输出），把它们抄进 AGENTS.md 只是会迅速过期的缓存，只应缓存环境里查不到的隐性约定与暗坑。还要逐句猎杀 No-ops（模型默认就会照做的废话指令），判定标准靠删掉后实跑行为变不变，不靠人看着顺不顺眼：没变就整句删除，太弱的词（如 be thorough）则换成更强的词（relentless）。',
        ],
      },
      {
        id: 'ch10-s4',
        title: '/retro：别改代码，升级 Agent 的运行环境',
        badge: '[仓库规范]',
        anchor: 'Implementation vs Review',
        paragraphs: [
          '每次任务（尤其是磕磕绊绊的会话）收尾，在 /clear 之前运行 /retro。注意它在第一步就强制加载 writing-for-agents（仓库 .out-of-scope/lazy-load-writing-for-agents.md 还专门解释了为什么绝不懒加载：没有尺子就没法在只读阶段判定哪些是 No-op）。',
          '/retro 不点评刚才那几行代码，而是按严重程度审查 7 个环境维度：导航指针、自动化检查（顺手查项目是不是根本连 pre-commit/CI 都没有）、编码规范、臃肿的全局 AGENTS.md、低效工具调用、无用指令以及缺失的信息通道（如开发日志与只读外部服务）。',
          '它末尾留下了一条极其精辟的分工法则：整个交付分为实现与审查两段，实现 Agent 上下文压力最大（要探索、写码、调试），而审查 Agent 压力最小（直接读 Diff）。因此，能用机械规则定死的错一律下沉为 Linter / Pre-commit / CI 确定性检查；真正需要判断力的风格规范（CODING_STANDARDS.md）则交给审查 Agent 在评审阶段把关，别往 CLAUDE.md/AGENTS.md 里猛塞规矩去压垮实现 Agent！',
        ],
      },
    ],
    table: {
      caption: '表 10 · 应该把一条新规矩放到哪里？（/retro 路由表）',
      headers: ['问题类型', '正确落点', '为什么不能放 AGENTS.md'],
      rows: [
        ['固定语法、禁用的 API、导入路径约束', 'Linter 规则 / Pre-commit / CI', '确定性检查零方差、零 Token 成本'],
        ['跨文件风格、可读性等判断类标准', 'CODING_STANDARDS.md（审查阶段读）', '实现 Agent 上下文最紧，留给轻装上阵的审查 Agent'],
        ['只在某类分支才需要的流程参考', '独立 docs/ 文件 + 一行上下文指针', '保护主步骤信息层级，实现渐进式披露'],
        ['跨全部任务的目录导航与极少数硬约定', 'CLAUDE.md / AGENTS.md（极简指针）', '常驻每轮消耗上下文负载，必须惜字如金'],
      ],
    },
    recalls: [
      {
        q: '为什么 writing-for-agents 说“不要做 X”这类否定提示常常适得其反？正确写法是什么？',
        hint: '回想“别去想一头大象”的认知效应。',
        a: '否定词是弱修饰语，把被禁止的概念写进提示词反而会强力激活它，让它更容易被模型生成出来。正确做法是正向陈述你期望的目标行为；唯有无法正向表达的硬护栏才保留禁令，并紧跟正向目标。',
      },
      {
        q: '为什么 /retro 反对把编码风格规范全部塞进 CLAUDE.md/AGENTS.md，而主张放到 CODING_STANDARDS.md 由审查阶段读取？',
        hint: '比较实现 Agent 和审查 Agent 各自的上下文压力。',
        a: '实现 Agent 需要探索代码、编写逻辑并调试失败，上下文压力最大；审查 Agent 只接收一份 Diff，上下文最宽松。把判断类编码规范交给审查阶段，既能省下实现时的聪明区，又能提高规范执行率。',
      },
      {
        q: '如何判断你 CLAUDE.md 里的一条规矩是不是 No-op（无用指令）？',
        hint: '想想判定标准是“人读着像不像好话”还是“实测行为差异”。',
        a: 'No-op 是相对当前模型默认行为而言的：删掉这条指令后实际跑任务，如果模型的表现没有任何变差，它就是只耗负载不起作用的 No-op，应整句删除，不靠纸面争论决定。',
      },
    ],
    mission: '打开你主力项目的 CLAUDE.md 或 AGENTS.md，逐行做一次 /retro 审计：标出哪些只是在重复 package.json 或目录结构（环境缓存），哪些是模型默认就会做的 No-op，哪些机械约束可以挪进 ESLint/CI，看看能不能把文件瘦身 40%。',
  },

  {
    id: 'ch11-teach-cognition',
    num: '11',
    part: 'meta',
    title: '别把学习外包出去：/teach 的认知科学',
    en: 'Learning vs Outsourcing: Cognitive Science Inside /teach',
    skillsTag: '/teach',
    level: '长期护城河',
    minutes: 17,
    lead: '知识已经免费，但“只要我们还在学习，我们就没事”——/teach 是 Matt 多年教学功底浓缩成的一套反“秒懂幻觉”工作区。',
    goal: '理解知识、技能与智慧的三层区别，以及流畅度与存储强度的对立；学会用 /teach 搭建带目标、一手源、学习记录与可复用单页课程的个人学习库。',
    labId: 'lab11',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'teach/SKILL.md', path: 'skills/productivity/teach/SKILL.md', anchors: ['Teaching Workspace', 'Fluency vs Storage Strength', 'Zone Of Proximal Development', 'Acquiring Wisdom'] },
      { label: 'MISSION-FORMAT.md', path: 'skills/productivity/teach/MISSION-FORMAT.md', anchors: ['Mission'] },
      { label: 'LEARNING-RECORD-FORMAT.md', path: 'skills/productivity/teach/LEARNING-RECORD-FORMAT.md', anchors: ['Learning'] },
      { label: 'RESOURCES-FORMAT.md', path: 'skills/productivity/teach/RESOURCES-FORMAT.md', anchors: ['Resources'] },
    ],
    execCard: {
      when: '你想跨多个会话系统掌握一门新技术、架构思想或非编程技能，不想停留在“让 AI 讲一遍觉得听懂了、转头就忘”。',
      rules: [
        '先写清 MISSION.md（你为什么学它）并从高可信一手资料建 RESOURCES.md，绝不轻信模型的参数记忆。',
        '每节单页 HTML 课只教一个落在最近发展区（ZPD）的小点，先降难度讲知识，再用紧反馈练习加难度练存储强度。',
        '把通用样式、测验和模拟器抽成 ./assets/ 复用组件，用 ./learning-records/ 像 ADR 一样记录你的真实领悟。',
      ],
      prompt: '/teach 我想系统掌握 PostgreSQL 索引与查询计划调优，请先追问我的真实业务目标写下 MISSION.md，再从官方文档建 RESOURCES.md 规划第一节 10 分钟微课。',
      skills: ['teach', 'MISSION-FORMAT.md', 'RESOURCES-FORMAT.md', 'LEARNING-RECORD-FORMAT.md'],
    },
    sections: [
      {
        id: 'ch11-s1',
        title: '为什么 Matt 说“策展是知识图谱上的 Dijkstra 算法”',
        badge: '[作者访谈]',
        anchor: 'Teaching Workspace',
        paragraphs: [
          '在 Pragmatic Engineer 访谈里，当被问到“AI 都能随时教你一切了，技术教育还有未来吗”，做过六年声乐老师又做出 Total TypeScript 的 Matt 给出了一个清晰的回答：人们真正需要的是策展（Curation），把错综复杂的知识依赖图压成一条最优线性路径，就像在知识图谱上跑 Dijkstra 最短路径算法。这恰恰是战略工作，单纯靠零散问答很难做到。',
          '因此 /teach 把当前目录变成一座持久化的教学工作区，打破了“一次性聊天就散场”的局限。MISSION.md 锚定你学这件事的真实动机（动机不明，AI 根本不知道下一课该教什么），RESOURCES.md 追踪高可信一手资料（不盲信模型参数记忆），./learning-records/ 像软件里的 ADR 一样按序号记录你的认知拐点。具体产出则分放三处：./lessons/ 放短小自包含的单页 HTML 微课，./reference/ 放可打印常翻的速查卡与词典，./assets/ 保留跨课程复用的样式和测验组件，避免每节课重造轮子。',
        ],
      },
      {
        id: 'ch11-s2',
        title: '流畅度幻觉 vs 存储强度：什么时候该降难度，什么时候该加难度',
        badge: '[仓库规范]',
        anchor: 'Fluency vs Storage Strength',
        paragraphs: [
          'teach/SKILL.md 最精彩的一节借用了 Bjork 夫妇的认知学习理论：区分 Fluency Strength（流畅度：当下看着很顺眼、觉得自己全懂了）与 Storage Strength（存储强度：隔了一周脱离提示依然能用出来的真掌握）。流畅度是最会骗人的幻觉——AI 写得越丝滑，你越容易误以为自己已经学会了。',
          '由此推导出一条极其精妙的“难度反相定律”：在获取知识阶段，难度是敌人，它会挤爆你本就很小的工作记忆，所以讲解必须清晰短小、直指目标、配满一手引用；而到了技能内化阶段，难度反而是工具，必须通过检索练习（合书回忆）、间隔分布和交错练习制造“必要难度（Desirable Difficulty）”，并配合尽量紧的即时反馈回路，知识才会真正焊进长期记忆。',
          '连测验出题细节都透着专业教师的讲究：选择题每个选项的字数必须尽量一致，正确选项的位置必须在各题间轮换，绝不让学习者靠“最长最严谨的那个一定是答案”偷懒蒙混。',
        ],
      },
      {
        id: 'ch11-s3',
        title: '最近发展区与“智慧必须交给真实社区”',
        badge: '[仓库规范]',
        anchor: 'Acquiring Wisdom',
        paragraphs: [
          '每次新课开讲前，Agent 都会读你的 learning-records/ 与 MISSION.md，把下一节精准落在你的最近发展区（Zone of Proximal Development）——既不会无聊到走神，也不会难到挫败，每节课都在极短时间里给你一个实实在在的小胜果。',
          '更难得的是 /teach 对 AI 边界的清醒认知：它把深度学习拆成三层——知识（靠高可信一手资料获取）、技能（靠紧反馈互动微课习得）、以及智慧（只能在真实世界里和其他实践者切磋碰撞中长出来）。所以当用户问到真正需要“智慧”的问题时，teach/SKILL.md 明确指示 Agent：试着给出回答，但最终要把用户引导到高声誉的真实社区、论坛或线下同行群体里去检验。',
          '顺带一提，你正在读的这本《拷问之书》以及姊妹书《感知之书》《后厨之艺》，在教学结构上（固定一手源、单实验练一变量、先预测后揭晓、3 道合书回忆题、1/3/7/14 天间隔复习与真实项目迁移任务），正是直接吸纳了 /teach 的理念。',
        ],
      },
    ],
    table: {
      caption: '表 11 · /teach 工作区七类文件与学习三层模型',
      headers: ['工作区文件 / 目录', '作用', '对应学习层级'],
      rows: [
        ['MISSION.md', '写明学习动机与真实目标，变化时需经用户确认', '定位最近发展区（ZPD）'],
        ['RESOURCES.md', '登记高可信一手信源，禁止依赖模型裸记忆', '知识（Knowledge）'],
        ['./lessons/NNNN-*.html', '短小、Tufte 风格、自带紧反馈互动的单页微课', '技能（Skills）'],
        ['./reference/*.html', '适合反复回查和打印的速查表、算法卡与词典', '长期检索支撑'],
        ['./learning-records/NNNN-*.md', '记录非显而易见的洞见与认知转折（类比 ADR）', '驱动下一次 ZPD 选课'],
        ['./assets/*', '跨课程复用的样式表、测验组件与模拟器', '工程化一致性'],
        ['真实社区 / 同行实践', '在受控练习环境之外接受现实世界检验', '智慧（Wisdom）'],
      ],
    },
    recalls: [
      {
        q: '为什么 /teach 说“学知识时难度是敌人，练技能时难度是工具”？',
        hint: '分别想想工作记忆容量和存储强度是怎么形成的。',
        a: '获取新知识时，人的工作记忆容量极小，多余难度会直接阻断理解；但把知识练成持久可迁移的技能时，只有通过费劲的检索、间隔和交错（必要难度），大脑才会真正提高存储强度。',
      },
      {
        q: '在 /teach 的框架里，为什么 Agent 无法单独替你完成“获取智慧”这一层？',
        hint: '回顾知识、技能、智慧各自的定义边界。',
        a: '知识来自高可信一手资料，技能来自紧反馈模拟练习，但智慧只能在真实世界里与其他实践者互动、承担真实权衡后果时获得，因此 Agent 应当在必要时把学习者引向高质量真实社区。',
      },
      {
        q: '为什么 /teach 要求微课里的选择题“各选项字数尽量一致且正确位置轮换”？',
        hint: '想想学习者不靠真正回忆也能做对题的捷径。',
        a: '如果正确选项总是写得最长最详细，或者老排在 B/C 位置，学习者会下意识靠排版线索蒙对，彻底绕过了真正建立存储强度所需的检索努力。',
      },
    ],
    mission: '在电脑里新建一个空文件夹，挑一个你一直想补齐但老是看两篇博客就弃坑的技术专题，照着 /teach 的结构先写 10 行 MISSION.md，再亲手收集 3 份真正的一手官方文档放进 RESOURCES.md，感受一下“先定目标和一手源”与随便问 AI 的差别。',
  },

  {
    id: 'ch12-beta-governance',
    num: '12',
    part: 'meta',
    title: '实验室前瞻与仓库克制哲学',
    en: 'In-Progress Beta Skills, Software Factory & SCOPE.md Governance',
    skillsTag: 'in-progress/* · misc/* · SCOPE.md · .out-of-scope/*',
    level: '前瞻与治理',
    minutes: 22,
    lead: '看懂一个 33 万 Star 仓库为什么历经大半年依然克制在 27 个正式技能，比背诵任何单个命令都更有启发。',
    goal: '全景扫一遍 9 个 in-progress 实验技能（重点掌握 software-factory 与 chief-of-staff）和 4 个冻结 misc 工具；学会用 SCOPE.md 的克制哲学治理自己的团队技能库。',
    labId: 'lab12',
    illustration: null, // Phase 2 illustration queued in docs/illustrations/phase2-plan.md
    sources: [
      { label: 'software-factory/SKILL.md', path: 'skills/in-progress/software-factory/SKILL.md', anchors: ['Start slow', 'Fill every slot', 'Question every task'] },
      { label: 'chief-of-staff/SKILL.md', path: 'skills/in-progress/chief-of-staff/SKILL.md', anchors: ['Write history, not the present', 'After friction'] },
      { label: 'SCOPE.md', path: 'SCOPE.md', anchors: ['The bar', 'Already decided'] },
      { label: 'in-progress/README.md', path: 'skills/in-progress/README.md', anchors: ['software-factory'] },
      { label: 'misc/README.md', path: 'skills/misc/README.md', anchors: ['git-guardrails-claude-code'] },
    ],
    execCard: {
      when: '想窥探 Matt 下一步正在打磨的新工作流（软件工厂、幕僚长、写作三件套、文档标准），或准备在团队内部建一座不烂尾的共享 Skills 仓库时。',
      rules: [
        'Beta 技能不在插件里，需要用 npx skills@latest add mattpocock/skills --skill=<name> 单独尝鲜；misc/ 技能永久冻结，改法是拷回自己项目改。',
        '搭自动化软件工厂遵循「先装三道刹车（自动检查 / 独立审查 / 人工把关），每次只开一个节流触发器」。',
        '治理团队技能库照搬 SCOPE.md 两道硬门槛：必须有真实会话失败记录，且不加迎合个人喜好的配置开关。',
      ],
      prompt: '参考 mattpocock/skills 的 SCOPE.md，帮我们团队起草一份内部 skills 仓库的准入红线，并按“软件工厂三道刹车”列出我们第一步应该先接哪一个低频触发器。',
      skills: ['software-factory', 'chief-of-staff', 'perfect-docs', 'writing-fragments', 'SCOPE.md'],
    },
    sections: [
      {
        id: 'ch12-s1',
        title: 'software-factory：无刹车的加速器就是“垃圾大炮”',
        badge: '[仓库规范]',
        anchor: 'Start slow',
        paragraphs: [
          'in-progress/ 里最受瞩目的 Beta 技能是 software-factory（配 5 份子文档调研各服务槽位）。它把一座把工单自动变成线上代码的“软件工厂”拆成两半：通用可买的服务槽位（Ticket tracker、Ticket source、Git host、Orchestrator、Runner、Observability platform）与承载你团队独特设计的任务（Task / Trigger / Run）。其中对 Runner 和 Run 的界定极其硬核：每次 Run 跑在用完即抛的 Runner 上，绝不原地等人类，它的全部记忆只存在外部追踪器、Git 宿主和编排器里。',
          '最值得记住的一句警告是：Every trigger is an accelerator. Accelerators without brakes make a slop cannon.（每个触发器都是油门，没有刹车的油门只会造出一门垃圾大炮。）它规定了三道刹车：确定性自动检查、冷启动独立自动审查 Run，以及人类合入前把关（把人类揪出的错反哺回前两道刹车）。启动时必须从十分之一的抽样或每天一次低频定时开始，等刹车赢得信任再拧大节流阀，任何自动循环都必须设上限次数。正如 Matt 在 2026-11-25 X 帖子里提醒的：CI 检查本身也不能写得臃肿慢吞吞，否则会把整座工厂拖慢。',
        ],
      },
      {
        id: 'ch12-s2',
        title: 'chief-of-staff、写作三件套与其余 7 个 Beta 技能速览',
        badge: '[仓库规范]',
        anchor: 'Write history, not the present',
        paragraphs: [
          'chief-of-staff（幕僚长）展现了多 Agent 长期协作的另一种形态：主会话不亲自写繁重代码，只做两件事——把任务靠上下文指针派给后台新鲜子 Agent，并把学到的东西写进一座带索引的 Markdown Wiki。它最妙的纪律是“只写带日期与 commit 的历史，永不写现在时”：不写“系统目前支持 X”，而是写“截至 mattpocock/skills@abc1234，retro 在第一步加载 writing-for-agents”，变了就追加新日期记录并标明旧条已被取代，彻底治好了文档撒谎病。另外每跑五次子 Agent 就顺手抽检一次 /retro。',
          '其余 7 个 Beta 各有侧重。perfect-docs（含 6 份子文档）定义了开源库文档站的终态（快速上手/Learn/Guides/Reference、一事实一归宿、代码示例与源码校验），setup-ts-deep-modules 用 dependency-cruiser 在 TypeScript 仓库从工具层硬锁深模块入口边界。此外，loop-me 与 claude-handoff 探索多会话持续拷问和 claude --bg 后台接力，而 writing-fragments → writing-shape / writing-beats 则是 Matt 自己用来挖碎片素材并逐段塑形文章的写作三件套。',
          '至于 skills/misc/ 里的 4 个老工具（git-guardrails-claude-code 拦危险 git 命令、migrate-to-shoehorn、scaffold-exercises、setup-pre-commit），因为作者自己不再天天用，已被永久冻结——依然留在仓库供需要的人拿 skills.sh 拷走自改，但绝不为了低频工具消耗核心维护精力。',
        ],
      },
      {
        id: 'ch12-s3',
        title: 'SCOPE.md 与 .out-of-scope/：为什么敢对热门提议说“不”',
        badge: '[仓库规范]',
        anchor: 'The bar',
        paragraphs: [
          '读完整个仓库，最让人佩服的是 Matt 系统性地拒绝了哪些需求。SCOPE.md 为每一条 Issue 和 PR 划了两道硬门槛：第一，Observed failure，必须描述真实会话里跑了什么、技能做了什么、和你预期差在哪，纯脑补的“要是有 X 就更好了”一律关掉，点赞数和 +1 毫无权重；第二，Fits the philosophy，绝不加迎合某一个人的配置开关、绝不加宿主特化分支、能由现有技能组合出来的绝不新开技能。',
          '更可贵的是，.out-of-scope/ 目录公开发布了 8 份拒绝备忘录：为什么不限制 /grill-me 提问次数（question-limits）、为什么不绑死宿主原生提问弹窗工具（native-question-tool）、为什么不为避免和 Copilot/Claude 内置命令重名而改名（harness-name-collisions，改用命名空间调用）、为什么只内置三套主流追踪器（mainstream-issue-trackers-only）、为什么不给 setup 加 verify 模式、为什么拒绝子 Agent 无限递归。正是靠把每一次拒绝写成公开边界，这个 33 万 Star 的仓库才没有膨胀成谁也读不懂的大杂烩。',
        ],
      },
      {
        id: 'ch12-s4',
        title: '30 天渐进落地路线：把这套基本功变成你自己的',
        badge: '[教学推演]',
        anchor: 'Already decided',
        paragraphs: [
          '千万不要第一天就试图把全部 40 个技能一股脑套在团队头上。结合 Matt 在 README 和访谈里的建议，最稳的落地节奏是分四周渐进：',
          '第 1 周只用 /grill-with-docs 和 /wait-what，先把“动手前问透并顺手更新 GLOSSARY.md”练成习惯。第 2 周接上 /to-spec → /to-tickets → /tdd → /code-review 主干流程，亲手感受 150k 聪明区切分与双轴审查。第 3 周在每次磕绊会话后跑 /retro，并挑一天用 /improve-codebase-architecture 清理一处高频变更浅模块。第 4 周遇到真正看不清路的大项目再启用 /wayfinder，或者按团队自己的真实失败模式，用 /writing-for-agents 裁剪出属于你们自己的精简技能集。记住 Matt 留在 README 第一屏的话：Hack around with them. Make them your own.',
        ],
      },
    ],
    table: {
      caption: '表 12 · 9 个 Beta 技能与 4 个冻结技能全览',
      headers: ['技能名', '分桶', '核心定位', '安装方式'],
      rows: [
        ['software-factory', 'in-progress', '软件工厂统一词表、6 槽位与三道刹车', 'skills.sh 单独按名安装'],
        ['chief-of-staff', 'in-progress', '新鲜子 Agent 委派 + 带日期与 commit 历史 Wiki', 'skills.sh 单独按名安装'],
        ['perfect-docs', 'in-progress', '开源库文档站终态规范（含 6 份子文档）', 'skills.sh 单独按名安装'],
        ['setup-ts-deep-modules', 'in-progress', '用 dependency-cruiser 硬锁 TS 深模块边界', 'skills.sh 单独按名安装'],
        ['loop-me / claude-handoff', 'in-progress', '多会话工作流规格拷问 / claude --bg 后台接力', 'skills.sh 单独按名安装'],
        ['writing-fragments / shape / beats', 'in-progress', '三段式写作技能组（挖碎片 → 塑段落 → 推节拍）', 'skills.sh 单独按名安装'],
        ['git-guardrails / pre-commit / shoehorn / scaffold', 'misc（冻结）', '历史实用工具，不再维护，欢迎拷回自改', 'skills.sh 拷贝后本地维护'],
      ],
    },
    recalls: [
      {
        q: '为什么 software-factory 说“没有刹车的触发器是垃圾大炮（Slop Cannon）”？它要求装哪三道刹车？',
        hint: '想想自动化触发后，代码进入主干前要经过哪三关。',
        a: '自动触发器只是放大吞吐的油门，如果缺少质量门禁就会高速量产垃圾代码。必须依次配备：确定性自动检查（类型/Lint/测试）、冷启动独立自动审查 Run、以及人类合入把关（并将人类发现持续下沉回前两道刹车）。',
      },
      {
        q: 'chief-of-staff 为什么规定 Wiki 只能写“带日期与 commit 的历史记录”，绝不写“现在时”？',
        hint: '想想代码每天都在改，文档却无法实时同步会发生什么。',
        a: '任何写着“系统目前做 X”的文档都会随着下一次提交悄悄变成谎言，误导后续 Agent；给每条记录钉上日期和 repo@commit，变化时追加新条并标明旧条已取代，历史记录永远诚实可核验。',
      },
      {
        q: '如果有人给你维护的团队技能库提一个呼声很高的 PR，按 SCOPE.md 的两道门槛应该怎么审？',
        hint: '回忆 Observed failure 与 Fits the philosophy。',
        a: '先看有没有真实会话中观察到的具体失败（不接纯想象和 +1 投票），再看它是否违背核心哲学（不加个人配置开关、不塞宿主特化分支、可由现有技能组合就不新增），两道全过才推进，否则写入 .out-of-scope/ 并体面关闭。',
      },
    ],
    mission: '对照本章 30 天渐进路线，选出下周准备在自己项目里落地的 2 个技能（建议从 /grill-with-docs 与 /retro 开始），写在本章笔记里；一周后回来看一次，记录哪一条规矩真正帮你避开了一次返工。',
  },
];
