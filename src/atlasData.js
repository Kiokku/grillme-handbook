// Complete 5-dimension Atlas & Glossary covering ALL 40 skills in mattpocock/skills v1.3.2 (commit adadb05)

export const SCENARIOS = [
  {
    id: 'sc-new-feature',
    title: '要做一个单会话能装下的新功能',
    when: '范围大致清晰，但边界、异常和交互细节还没完全想透',
    route: ['/grill-with-docs', '/to-spec', '/to-tickets', '/implement', '/code-review', '/retro'],
    chapterId: 'ch01-grilling-frontier',
    sourcePath: 'skills/engineering/ask-matt/SKILL.md',
    note: '不要先跑 Plan Mode，用 /grill-with-docs 在一个连续上下文里把决策树前沿问透，顺手写进 GLOSSARY.md 与 ADR。',
  },
  {
    id: 'sc-huge-fog',
    title: '接手一个迷雾重重的超大工程 / 绿地项目',
    when: '一次拷问根本装不下，连拆什么工单都看不清',
    route: ['/wayfinder', '/research', '/prototype', '/to-spec', '/to-tickets', '/implement-spec'],
    chapterId: 'ch03-wayfinder-fog',
    sourcePath: 'skills/engineering/wayfinder/SKILL.md',
    note: '/wayfinder 只产出决策不写代码；在 Issue Tracker 上画决策工单 DAG，每次拨开一片迷雾，看清后再交给 /to-spec。',
  },
  {
    id: 'sc-hard-bug',
    title: '遇到死活复现不稳的顽固 Bug 或性能退化',
    when: '看代码靠猜容易南辕北辙，越改越乱',
    route: ['/diagnosing-bugs', '/tdd', '/retro'],
    chapterId: 'ch08-review-pr-debug',
    sourcePath: 'skills/engineering/diagnosing-bugs/SKILL.md',
    note: 'Phase 1 拿不到秒级必红反馈回路前严禁猜原因；修完后顺手跑 /retro 把缺口变成自动化防线。',
  },
  {
    id: 'sc-mud-arch',
    title: '代码库越来越碎，Agent 每次改代码都迷路',
    when: '大量浅模块传来传去，改一处动十处，测试难写',
    route: ['/improve-codebase-architecture', '/codebase-design', '/grill-with-docs'],
    chapterId: 'ch07-deep-modules',
    sourcePath: 'skills/engineering/improve-codebase-architecture/SKILL.md',
    note: '每隔几天跑一次架构巡检，看 git log 变更热点，把浅模块合并为小接口、高杠杆、高局部性的深模块。',
  },
  {
    id: 'sc-incoming-backlog',
    title: '外部 Issue / PR 堆成山，不知道哪些能交给 Agent',
    when: '社区报 Bug、提需求、开外部 PR，质量参差不齐',
    route: ['/triage', '/implement', '/code-review', '/pr'],
    chapterId: 'ch09-triage-wizard',
    sourcePath: 'skills/engineering/triage/SKILL.md',
    note: '/triage 先查重、再查 .out-of-scope/、再验证复现，最终路由到 ready-for-agent / ready-for-human / needs-info / wontfix。',
  },
  {
    id: 'sc-context-hand',
    title: '上下文快撞上 150k 聪明区上限，或要换工具/交同事',
    when: '刚结束一个阶段（拷问完 / 写完一块），不确定该继续还是压缩',
    route: ['/ask-matt', '/handoff', '/clear', '/compact'],
    chapterId: 'ch04-setup-boundaries',
    sourcePath: 'skills/engineering/ask-matt/PHASE-BOUNDARIES.md',
    note: '只在阶段边界做决定，按五问顺序：继续 → /clear → /handoff → 子 Agent → /compact。',
  },
];

// All 40 skills (20 Engineering + 7 Productivity + 9 In-Progress + 4 Misc)
export const SKILLS_CATALOG = [
  // Engineering · User-invoked (11)
  { id: 'ask-matt', bucket: 'engineering', invocation: 'user', chapterId: 'ch04-setup-boundaries', path: 'skills/engineering/ask-matt/SKILL.md', summary: '全库唯一路由器：根据当前处境推荐对应技能、流程和阶段边界策略。' },
  { id: 'setup-matt-pocock-skills', bucket: 'engineering', invocation: 'user', chapterId: 'ch04-setup-boundaries', path: 'skills/engineering/setup-matt-pocock-skills/SKILL.md', summary: '每仓库跑一次的初始化向导：配置 Issue Tracker、分诊标签与领域文档布局。' },
  { id: 'grill-with-docs', bucket: 'engineering', invocation: 'user', chapterId: 'ch02-domain-language', path: 'skills/engineering/grill-with-docs/SKILL.md', summary: '组合调用 grilling 与 domain-modeling：边拷问需求边实时更新 GLOSSARY.md 与 ADR。' },
  { id: 'wayfinder', bucket: 'engineering', invocation: 'user', chapterId: 'ch03-wayfinder-fog', path: 'skills/engineering/wayfinder/SKILL.md', summary: '为单会话装不下的大型迷雾工程建立决策工单地图（DAG），逐一拨开战争迷雾。' },
  { id: 'to-spec', bucket: 'engineering', invocation: 'user', chapterId: 'ch05-spec-tickets', path: 'skills/engineering/to-spec/SKILL.md', summary: '不做采访，直接把当前讨论综合成不含易过时路径的规格书，并提前敲定最高测试接缝。' },
  { id: 'to-tickets', bucket: 'engineering', invocation: 'user', chapterId: 'ch05-spec-tickets', path: 'skills/engineering/to-tickets/SKILL.md', summary: '把规格拆为可独立验收的曳光弹垂直切片工单与阻塞边 DAG（大重构用 Expand-Contract）。' },
  { id: 'implement', bucket: 'engineering', invocation: 'user', chapterId: 'ch06-tdd-delivery', path: 'skills/engineering/implement/SKILL.md', summary: '逐单实现工单：在约定接缝驱动 /tdd，结束前跑 /code-review 再提交。' },
  { id: 'implement-spec', bucket: 'engineering', invocation: 'user', chapterId: 'ch06-tdd-delivery', path: 'skills/engineering/implement-spec/SKILL.md', summary: '把整份规格的工单当作任务图，在独立 Worktree 并行派发新鲜实现子 Agent 合入集成枝。' },
  { id: 'improve-codebase-architecture', bucket: 'engineering', invocation: 'user', chapterId: 'ch07-deep-modules', path: 'skills/engineering/improve-codebase-architecture/SKILL.md', summary: '按 git log 热点扫描浅模块，产出可视化前后对比 HTML 报告并就选定项展开拷问。' },
  { id: 'triage', bucket: 'engineering', invocation: 'user', chapterId: 'ch09-triage-wizard', path: 'skills/engineering/triage/SKILL.md', summary: '把外部原始 Issue 和 PR 跑过 2 类别 × 5 状态机，核查重复与拒稿记录并写 Agent 简报。' },
  { id: 'retro', bucket: 'engineering', invocation: 'user', chapterId: 'ch10-writing-retro', path: 'skills/engineering/retro/SKILL.md', summary: '复盘会话日志并按严重度提出改进 Agent 环境的建议（机械错下沉检查，判断类进规范）。' },

  // Engineering · Model-invoked (9)
  { id: 'domain-modeling', bucket: 'engineering', invocation: 'model', chapterId: 'ch02-domain-language', path: 'skills/engineering/domain-modeling/SKILL.md', summary: '主动打磨领域模型：挑出术语冲突、用边缘场景压测、交叉核对源码、严控 ADR 门槛。' },
  { id: 'prototype', bucket: 'engineering', invocation: 'model', chapterId: 'ch03-wayfinder-fog', path: 'skills/engineering/prototype/SKILL.md', summary: '写一次性代码回答一个设计问题（单页 HTML 逻辑原型 / 单路由多变体 UI 原型），并归档到分支。' },
  { id: 'research', bucket: 'engineering', invocation: 'model', chapterId: 'ch03-wayfinder-fog', path: 'skills/engineering/research/SKILL.md', summary: '拉起后台新鲜子 Agent 查阅一手信源（官方文档/源码/规范），产出带引用的单篇调研报告。' },
  { id: 'tdd', bucket: 'engineering', invocation: 'model', chapterId: 'ch06-tdd-delivery', path: 'skills/engineering/tdd/SKILL.md', summary: '红→绿垂直切片循环：先签字确认测试接缝，禁绝实现耦合、同义反复与水平批量测试。' },
  { id: 'codebase-design', bucket: 'engineering', invocation: 'model', chapterId: 'ch07-deep-modules', path: 'skills/engineering/codebase-design/SKILL.md', summary: '深模块共享设计词表（Module/Interface/Depth/Seam/Adapter/Leverage/Locality）与设计两次模式。' },
  { id: 'code-review', bucket: 'engineering', invocation: 'model', chapterId: 'ch08-review-pr-debug', path: 'skills/engineering/code-review/SKILL.md', summary: '固定基点双轴平行审查（Standards + Fowler 12 坏味道 vs Spec 需求核对），严禁合并重排。' },
  { id: 'pr', bucket: 'engineering', invocation: 'model', chapterId: 'ch08-review-pr-debug', path: 'skills/engineering/pr/SKILL.md', summary: '致谢 Dex Horthy：用最小视觉图、变更前后实证与单/双向门爆炸半径写高信噪比 PR 说明。' },
  { id: 'diagnosing-bugs', bucket: 'engineering', invocation: 'model', chapterId: 'ch08-review-pr-debug', path: 'skills/engineering/diagnosing-bugs/SKILL.md', summary: '六阶段排障循环：拿不到秒级必红反馈回路绝不许猜原因，先最小化再提 3–5 个可证伪假设。' },
  { id: 'wizard', bucket: 'engineering', invocation: 'model', chapterId: 'ch09-triage-wizard', path: 'skills/engineering/wizard/SKILL.md', summary: '基于固定 template.sh 生成交互式 Bash 向导，引导人类完成外部后台点击、密钥和一次性迁移。' },

  // Productivity · User-invoked (5)
  { id: 'grill-me', bucket: 'productivity', invocation: 'user', chapterId: 'ch01-grilling-frontier', path: 'skills/productivity/grill-me/SKILL.md', summary: '无状态拷问入口（7 行封装直接调用 grilling），适合不在代码库里的方案、文章与决策。' },
  { id: 'wait-what', bucket: 'productivity', invocation: 'user', chapterId: 'ch01-grilling-frontier', path: 'skills/productivity/wait-what/SKILL.md', summary: '听不懂上一句时立即喊停：用 ASD-STE100 简明技术英语和 GLOSSARY.md 重新讲人话。' },
  { id: 'to-questionnaire', bucket: 'productivity', invocation: 'user', chapterId: 'ch01-grilling-frontier', path: 'skills/productivity/to-questionnaire/SKILL.md', summary: '反向拷问发送方（发给谁、需要带回什么决策），替你写一份面向他人的异步发现问卷。' },
  { id: 'handoff', bucket: 'productivity', invocation: 'user', chapterId: 'ch04-setup-boundaries', path: 'skills/productivity/handoff/SKILL.md', summary: '把当前会话压缩成便携交接文档存进 $TMPDIR，用于换宿主、换目录、转同事或分叉支线。' },
  { id: 'teach', bucket: 'productivity', invocation: 'user', chapterId: 'ch11-teach-cognition', path: 'skills/productivity/teach/SKILL.md', summary: '有状态多会话教学工作区：区分流畅度与存储强度，围绕任务目标生成可复用 HTML 课程与参考卡。' },

  // Productivity · Model-invoked (2)
  { id: 'grilling', bucket: 'productivity', invocation: 'model', chapterId: 'ch01-grilling-frontier', path: 'skills/productivity/grilling/SKILL.md', summary: '全库核心采访原语：构建决策树、按前沿分轮发问、每题带推荐答案且支持 Yes 直选、事实自己查。' },
  { id: 'writing-for-agents', bucket: 'productivity', invocation: 'model', chapterId: 'ch10-writing-retro', path: 'skills/productivity/writing-for-agents/SKILL.md', summary: '写给 Agent 读的文档元规范：上下文指针、两类负载、信息层级、完成条件、引导词与修剪无用指令。' },

  // In-Progress · Beta (9)
  { id: 'software-factory', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/software-factory/SKILL.md', summary: 'Beta · 软件工厂统一设计词表（Task/Trigger/Run/Runner 与 6 大服务槽位）及三道防 Slop 刹车。' },
  { id: 'chief-of-staff', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/chief-of-staff/SKILL.md', summary: 'Beta · 幕僚长模式：把任务委派给新鲜子 Agent，并把教训写进只记带日期与 commit 历史的 Wiki。' },
  { id: 'perfect-docs', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/perfect-docs/SKILL.md', summary: 'Beta · 开源库文档站终态标准（Quick Start / Learn / Guides / Reference，一事实一归宿）。' },
  { id: 'loop-me', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/loop-me/SKILL.md', summary: 'Beta · 多会话持续把零散想法拷问成可执行工作流规格的有状态工作区。' },
  { id: 'claude-handoff', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/claude-handoff/SKILL.md', summary: 'Beta · 用 claude --bg 直接把当前会话交给后台新 Agent 立刻接着跑。' },
  { id: 'setup-ts-deep-modules', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/setup-ts-deep-modules/SKILL.md', summary: 'Beta · 用 dependency-cruiser 在 TypeScript 仓库硬性锁死深模块入口边界。' },
  { id: 'writing-fragments', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/writing-fragments/SKILL.md', summary: 'Beta · 写作三件套之一：通过拷问把脑中碎片素材挖出来追加到原始素材文件。' },
  { id: 'writing-shape', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/writing-shape/SKILL.md', summary: 'Beta · 写作三件套之二：把碎片素材逐段塑形成文章，每一步讨论列表、表格和版式取舍。' },
  { id: 'writing-beats', bucket: 'in-progress', invocation: 'user', chapterId: 'ch12-beta-governance', path: 'skills/in-progress/writing-beats/SKILL.md', summary: 'Beta · 写作三件套之三：互动选分支式推进文章节拍（Beat by beat），适合叙事文体。' },

  // Misc · Frozen (4)
  { id: 'git-guardrails-claude-code', bucket: 'misc', invocation: 'misc', chapterId: 'ch12-beta-governance', path: 'skills/misc/git-guardrails-claude-code/SKILL.md', summary: 'Frozen · 给 Claude Code 配置拦截危险 Git 命令（push / reset --hard / clean）的钩子。' },
  { id: 'migrate-to-shoehorn', bucket: 'misc', invocation: 'misc', chapterId: 'ch12-beta-governance', path: 'skills/misc/migrate-to-shoehorn/SKILL.md', summary: 'Frozen · 把测试代码里的 TypeScript `as` 断言迁移为 @total-typescript/shoehorn。' },
  { id: 'scaffold-exercises', bucket: 'misc', invocation: 'misc', chapterId: 'ch12-beta-governance', path: 'skills/misc/scaffold-exercises/SKILL.md', summary: 'Frozen · 为教学课程仓库生成带题目、解答与讲解的练习目录脚手架。' },
  { id: 'setup-pre-commit', bucket: 'misc', invocation: 'misc', chapterId: 'ch12-beta-governance', path: 'skills/misc/setup-pre-commit/SKILL.md', summary: 'Frozen · 配置 Husky + lint-staged + Prettier + 类型检查与测试提交前钩子。' },
];

export const LEADING_WORDS = [
  { word: 'Leading Word', zh: '引导词', origin: 'Matt Pocock（借用文学 Leitwort）', chapterId: 'ch10-writing-retro', effect: '把模型预训练中已有的经典术语（如 tracer bullet、deep module、fog of war）当作紧凑锚点反复使用，以最少 Token 激活整片深层工程能力。' },
  { word: 'Frontier', zh: '前沿', origin: 'grilling / to-tickets / implement-spec / wayfinder', chapterId: 'ch01-grilling-frontier', effect: '所有前置依赖均已解决、当前立刻可以提问或认领的决策/工单集合；一轮只推进前沿，绝不猜测下游问题。' },
  { word: 'Ubiquitous Language', zh: '统一语言', origin: 'Eric Evans《领域驱动设计》', chapterId: 'ch02-domain-language', effect: '人、代码、GLOSSARY.md 与 Agent 共享同一套业务词表，用 1 个精准词替代 20 个啰嗦解释，减少思考 Token 并便于 grep 导航。' },
  { word: 'Fog of War', zh: '战争迷雾', origin: '/wayfinder', chapterId: 'ch03-wayfinder-fog', effect: '在目标范围内、但因前置问题未决还无法精确写成工单的模糊区域，记在地图的 Not yet specified 区，随前沿推进毕业为正式工单。' },
  { word: 'Smart Zone', zh: '聪明区', origin: 'Dex Horthy（~150k tokens）', chapterId: 'ch04-setup-boundaries', effect: '模型注意力与推理依然敏锐的上下文区间；超过后进入愚蠢区，必须在阶段边界切分会话或拆工单。' },
  { word: 'Tracer Bullet', zh: '曳光弹垂直切片', origin: '《程序员修炼之道》', chapterId: 'ch05-spec-tickets', effect: '单张工单必须窄而完整地打穿数据、接口、UI 与测试全层并可独立验收，绝不按技术层水平切。' },
  { word: 'Expand-Contract', zh: '扩展—迁移—收缩', origin: '/to-tickets 大范围重构例外', chapterId: 'ch05-spec-tickets', effect: '面对触及全库调用方的机械重构，先并存新旧形态，再按爆炸半径分批迁移保 CI 绿灯，最后删旧形态。' },
  { word: 'Deep Module', zh: '深模块', origin: 'John Ousterhout《软件设计哲学》', chapterId: 'ch07-deep-modules', effect: '极小、干净的接口背后封装大量复杂实现；衡量标准是给调用方的杠杆（Leverage）和给维护者的局部性（Locality）。' },
  { word: 'Seam', zh: '接缝', origin: 'Michael Feathers《修改代码的艺术》', chapterId: 'ch06-tdd-delivery', effect: '无须修改内部代码就能观察和替换行为的公共边界位置；测试只活在接缝上，永远不戳内部实现。' },
  { word: 'Tautological Test', zh: '同义反复测试', origin: '/tdd 反模式', chapterId: 'ch06-tdd-delivery', effect: '用与被测代码相同的计算方式拼出期望值，测试按构造必然通过却抓不到真错；期望值必须来自独立真值。' },
  { word: 'Context Pointer', zh: '上下文指针', origin: '/writing-for-agents', chapterId: 'ch10-writing-retro', effect: '常驻上下文里的一行简短指引，说明外部资料是什么以及在哪些分支条件下需要去读它，实现渐进式披露。' },
  { word: 'Memento-Driven Development', zh: '《记忆碎片》驱动开发', origin: 'Matt Pocock（Pragmatic Engineer 访谈）', chapterId: 'ch07-deep-modules', effect: '每个新会话的 Agent 都像每天失忆的初来者；人类靠记忆能硬扛烂代码，Agent 不能，所以必须把代码库当成 Agent 的运行环境来修整。' },
];

export const CLASSIC_BOOKS = [
  { title: 'The Pragmatic Programmer', zh: '《程序员修炼之道》', author: 'David Thomas & Andrew Hunt', concepts: '软件熵、曳光弹、不要跑在前灯前面、巧合式编程', chapterId: 'ch05-spec-tickets' },
  { title: 'A Philosophy of Software Design', zh: '《软件设计哲学》', author: 'John Ousterhout', concepts: '战术编程 vs 战略编程、深模块 vs 浅模块、设计两次（Design It Twice）', chapterId: 'ch07-deep-modules' },
  { title: 'Domain-Driven Design', zh: '《领域驱动设计》', author: 'Eric Evans', concepts: '统一语言（Ubiquitous Language）、限界上下文（Bounded Context）', chapterId: 'ch02-domain-language' },
  { title: 'The Design of Design', zh: '《设计的设计》', author: 'Frederick P. Brooks', concepts: '设计概念（Design Concept）—— 多方协作时悬浮于头脑间的共同构想', chapterId: 'ch01-grilling-frontier' },
  { title: 'Extreme Programming Explained', zh: '《解析极限编程》', author: 'Kent Beck', concepts: '每天投资系统设计、先让改动变容易再做容易的改动（Prefactoring）', chapterId: 'ch05-spec-tickets' },
  { title: 'Working Effectively with Legacy Code', zh: '《修改代码的艺术》', author: 'Michael Feathers', concepts: '接缝（Seam）与可测边界', chapterId: 'ch06-tdd-delivery' },
  { title: 'Refactoring (Ch. 3)', zh: '《重构》第 3 章', author: 'Martin Fowler', concepts: '12 种代码坏味道基线（神秘命名、依恋情结、发散式变化、霰弹式修改等）', chapterId: 'ch08-review-pr-debug' },
];

export const GLOSSARY = [
  { term: 'Design Tree', zh: '决策树', def: '把一个模糊想法展开成互相依赖的决策分支；每次回答上层节点都会解锁下一批可问的下层节点。' },
  { term: 'Frontier', zh: '前沿', def: '前置依赖已经全部敲定、此刻就能立刻提问或并发领取的决策节点或工单集合。' },
  { term: 'User-invoked', zh: '用户显式调用', def: '设置 disable-model-invocation: true 的编排类技能：零常驻上下文负载，只能由人输入命令触发，也不能被其他技能自动调用。' },
  { term: 'Model-invoked', zh: '模型可调用', def: '保留 description 触发器的原语或词汇技能：人和 Agent 都能触发，其他技能也可复用它，代价是占用常驻上下文负载。' },
  { term: 'Ubiquitous Language', zh: '统一语言', def: '人、Agent、GLOSSARY.md 与代码命名共用的精确领域词表，消除鸡同鸭讲并压缩推理 Token。' },
  { term: 'ADR', zh: '架构决策记录', def: '仅在同时满足「难逆转 + 无上下文会困惑 + 真实权衡」三个条件时才写下的短决策备忘。' },
  { term: 'Decision Ticket', zh: '决策工单', def: '/wayfinder 在 Issue Tracker 上建的子议题，装的是一个待决问题而非编码切片，完成后以评论记结论并关闭。' },
  { term: 'Fog of War', zh: '战争迷雾', def: '范围之内、但受上游未决问题遮挡而暂时写不成清晰工单的模糊地带，放在地图的 Not yet specified 区。' },
  { term: 'Smart Zone', zh: '聪明区', def: 'Dex Horthy 提出的概念：无论上下文窗口标称多大，前沿模型保持敏锐推理的有效区大约在前 150k tokens 内。' },
  { term: 'Phase Boundary', zh: '阶段边界', def: '会话中两个工作阶段之间（如拷问完、实现完）的自然停顿点，是唯一适合决定继续、清理或压缩的时机。' },
  { term: 'Primary Source', zh: '一手信源', def: '未经摘要压缩的原始会话记录、官方文档、真实源码或原型分支；与会丢失细节的二手摘要相对。' },
  { term: 'Tracer Bullet', zh: '曳光弹切片', def: '一条窄但端到端打穿全栈（数据/接口/UI/测试）并可独立演示验证的垂直工单切片。' },
  { term: 'Expand-Contract', zh: '扩展—迁移—收缩', def: '应对大范围机械重构的三步策略：先新增并存、再分批迁移保持 CI 绿灯、最后删除旧形态。' },
  { term: 'Seam', zh: '接缝', def: 'Michael Feathers 提出的术语：无需改动模块内部即可观察或替换行为的公共接口位置，是测试唯一应该落脚的地方。' },
  { term: 'Tautological', zh: '同义反复测试', def: '用和业务实现同样的逻辑去算预期结果，导致测试按构造必然通过，永远抓不到真 Bug。' },
  { term: 'Deep Module', zh: '深模块', def: '小而稳定的接口背后隐藏大量复杂实现的模块，同时为调用方提供高杠杆、为维护者提供高局部性。' },
  { term: 'Leverage', zh: '接口杠杆', def: '调用方或测试每学习一单位接口所能换取的行为能力；深模块的核心收益之一。' },
  { term: 'Locality', zh: '维护局部性', def: '变更、排障、领域知识和测试集中在同一处而非散落到十几个调用方文件中。' },
  { term: 'Deletion Test', zh: '删除测试', def: '假设删掉某个模块：如果复杂度随之消失，它只是透传浅模块；如果复杂度在多处调用方重新冒出，它就值回票价。' },
  { term: 'Adapter', zh: '适配器', def: '放在接缝处满足接口契约的具体实现角色（如生产 HTTP 适配器 vs 测试内存适配器）；只有一个适配器说明接缝只是空想。' },
  { term: 'Leading Word', zh: '引导词', def: '借助模型预训练已有的经典概念词（如 tracer bullet、relentless）在极少 Token 内锚定一整套推理与执行行为。' },
  { term: 'Context Pointer', zh: '上下文指针', def: '放在常驻上下文里的轻量索引行，标明外部文档的内容和触发读取的分支条件。' },
  { term: 'Progressive Disclosure', zh: '渐进式披露', def: '把只在部分分支才需要的参考材料推到独立文件并挂上上下文指针，保护主文件顶部的执行步骤不被淹没。' },
  { term: 'No-op', zh: '无用指令', def: '模型默认本来就会照做、写了不改变任何行为却白占上下文的规则，应整句删掉。' },
  { term: 'Storage Strength', zh: '存储强度', def: '长期留存并在新场景下能调取出来的真掌握，与“当下听着很顺（流畅度）”相对。' },
  { term: 'Slop Cannon', zh: '垃圾大炮', def: 'software-factory 里的警告比喻：给自动化工厂加上触发加速器却不装自动检查、自动审查与人工刹车，只会高速量产垃圾代码。' },
  { term: 'One-way Door', zh: '单向门', def: '合入后难以或昂贵回滚的高危变更（如破坏性迁移、外部契约变更），必须在 PR 的 Merge Danger 中重点标明。' },
  { term: 'Prefactoring', zh: '预重构', def: '先做小改动让接下来的功能变容易，再做容易的新功能（Kent Beck）。' },
];
