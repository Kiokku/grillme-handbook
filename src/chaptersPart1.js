// Chapters 01–06 of 《追问之艺 · mattpocock/skills 交互式读本》

export const CHAPTERS_PART_1 = [
  {
    id: 'ch01-grilling-frontier',
    num: '01',
    part: 'align',
    title: '先拷问，再写码：决策树前沿与无情追问',
    en: 'Relentless Grilling & The Decision-Tree Frontier',
    skillsTag: '/grilling · /grill-me · /wait-what · /to-questionnaire',
    level: '必读入门',
    minutes: 18,
    lead: 'Coding Agent 翻车的头号原因很少是“不会写代码”，而是它顺着你的模糊描述默默补齐了十几个未经同意的假设。',
    goal: '理解 /grilling 原语如何把模糊想法展开成决策树并按前沿分轮收敛；分清何时用 /grill-me、何时用 /wait-what 纠偏、何时用 /to-questionnaire 把问题发给握有答案的同事。',
    labId: 'lab01',
    illustration: {
      src: './illustrations/01-grilling-frontier.jpg',
      alt: '先拷问，再写码：Matt Pocock 在决策树前沿黑板前分轮追问，右侧区分事实归 Agent、决策归人类',
      caption: '图 01 · /grilling 的核心纪律：按决策树前沿分轮追问，每一题附推荐答案且支持 yes 直选；能从代码库查到的事实一律交给子 Agent。',
    },
    sources: [
      { label: 'grilling/SKILL.md', path: 'skills/productivity/grilling/SKILL.md', anchors: ['design tree', 'frontier', 'Finding _facts_'] },
      { label: 'grill-me/SKILL.md', path: 'skills/productivity/grill-me/SKILL.md', anchors: ['disable-model-invocation'] },
      { label: 'wait-what/SKILL.md', path: 'skills/productivity/wait-what/SKILL.md', anchors: ['ASD-STE100'] },
      { label: 'to-questionnaire/SKILL.md', path: 'skills/productivity/to-questionnaire/SKILL.md', anchors: ['Grill the send'] },
    ],
    execCard: {
      when: '脑子里有个新功能、方案或文章构想，但边界、异常处理和取舍还没完全敲定，动笔或写代码前先对齐。',
      rules: [
        '在代码仓库里优先用 /grill-with-docs，无仓库上下文时用无状态的 /grill-me。',
        '让 Agent 按决策树前沿（Frontier）分轮提问，并把每一题写成回复 yes 就能接受推荐答案。',
        '发现 Agent 问你代码库里能查到的事实，立刻让它自己派新鲜子 Agent 去翻源码，不要替它做人肉搜索。',
      ],
      prompt: '/grill-me 我想给现有 CLI 加一个离线缓存层，先别写计划也别改代码，按决策树前沿一轮轮拷问我，直到所有分支都敲定。',
      skills: ['grilling', 'grill-me', 'wait-what', 'to-questionnaire'],
    },
    sections: [
      {
        id: 'ch01-s1',
        title: '为什么默认 Plan Mode 不够用：缺失的「设计概念」',
        badge: '[作者访谈]',
        anchor: 'design tree',
        paragraphs: [
          'Matt Pocock 在 AI Engineer 演讲与仓库 README 里把“Agent 没做我想要的”排在所有失败模式的第一位。他借用了 Frederick P. Brooks《设计的设计》里的概念——设计概念（Design Concept）：两个人协同造东西时，头脑之间必须悬浮着一份共同的构想，否则写得越快，偏得越远。',
          '很多人习惯一上来就开 Claude Code 或 Cursor 的 Plan Mode，但 Matt 指出 Plan Mode 的默认心态是“急着交出一份计划文档然后马上开工”。它在信息不足时倾向于默默替你拍板，把一堆隐藏假设藏进长计划里。相比之下，/grilling 把 Agent 切换成了“资深架构师对手”：在达成共同理解之前，禁止动手写代码，也禁止跳过任何分支。',
          '在 The Pragmatic Engineer 访谈里，主持人 Gergely Orosz 分享了自己实测 /grill-me 的经历：他原本只想做一个“检查邮箱是否已订阅”的小 API，结果被连续追问了 35 个问题——鉴权用 Bearer Token 还是 JSON、未命中返 200 还是 404、限流精确到什么粒度。他形容那种体验“又烦又震撼”，因为每一个问题都戳中了他写代码前根本没想过的坑。',
        ],
      },
      {
        id: 'ch01-s2',
        title: '前沿（Frontier）分轮提问与推荐答案机制',
        badge: '[仓库规范]',
        anchor: 'frontier',
        paragraphs: [
          '早期爆火的 /grill-me 只有寥寥几行“每次问一题”。随着仓库演进到 v1.3.2，真正干活的 Model-invoked 原语被抽成了 skills/productivity/grilling/SKILL.md，而 /grill-me 本身瘦身成 7 行包装器（直接调用 grilling）。新版的核心升级是把整个访谈建模成一棵 Design Tree，并引入了 Frontier（前沿）概念。',
          '所谓前沿，是指所有前置依赖都已经敲定、此刻就能立刻提问的一批节点。Agent 不再机械地一轮只挤一题，也不会把互相依赖的十几个问题一股脑糊你脸上，而是把当前前沿全部编号列出，每一题给出明确推荐答案（➡️），并刻意把措辞写成你回一个 yes 就能采纳。一旦你回答完本轮，树形结构随之更新，原先被阻塞的下游问题才会进入下一轮前沿。',
          '这种设计精准拿捏了“减少打字摩擦”和“逼迫人类思考”之间的平衡。如果下游问题依赖上游还没拍板的决定，它绝不该出现在本轮里——提前问下游，本质上是在逼双方拿猜测盖楼。',
        ],
      },
      {
        id: 'ch01-s3',
        title: '事实归 Agent，决策归人类',
        badge: '[仓库规范]',
        anchor: 'Finding _facts_',
        paragraphs: [
          'grilling/SKILL.md 第 28 行立下了一条极硬的分工线：Finding facts is your job, never the user’s（查事实是 Agent 的活，绝不是用户的活）。当某个前沿问题需要确认代码库目录、框架版本或现有接口约束时，Agent 必须派一个全新上下文窗口的子 Agent 去环境里查，不许开口问你“你们项目用的是哪个 ORM”。',
          '更有工程味的是它的非阻塞策略：正在跑探索的子 Agent 被视为一个尚未结清的前置条件，所以只阻塞依赖该事实的那几条下游分支，当前前沿里的其他问题照常发给用户。等前沿彻底清空、整棵决策树再无静默假设，并且用户明确点头确认后，拷问才算结束。',
        ],
      },
      {
        id: 'ch01-s4',
        title: '两个常被忽略的搭档：/wait-what 与 /to-questionnaire',
        badge: '[仓库规范]',
        anchor: 'ASD-STE100',
        paragraphs: [
          '在任何拷问或讨论中途，只要 Agent 甩出一大段黑话堆砌、让你读完一头雾水的回复，立刻输入 /wait-what。这个只有 7 行的技能会要求 Agent 停下来，补上你缺的背景上下文，并用航空航天领域经典的受控简明英语标准 ASD-STE100，配合你仓库里的 GLOSSARY.md 重新讲一遍。它是事后急救，而下一章的 /grill-with-docs 则是事前治本。',
          '另一种卡壳在于，关键答案既不在你脑子里，也不在代码库里，而是在产品经理、运维或客户手里。这时不要让 Agent 瞎猜，调用 /to-questionnaire。它被设计成 /grill-me 的反向镜像：不拷问主题本身，只拷问“发送动作”（发给谁、对方懂什么、你需要带回哪几项决定），然后生成一份按重要度排序、单题单意、带“为何重要”说明的异步 Markdown 问卷（to-questionnaire-<slug>.md）。对方填完拿回来，刚好喂进下一轮 /grill-with-docs。',
        ],
      },
    ],
    table: {
      caption: '表 01 · 四个对齐与沟通技能的分工边界',
      headers: ['技能', '调用方', '落盘产物', '最适合的现场'],
      rows: [
        ['/grilling', 'Model-invoked', '无（纯采访原语）', '被其他技能复用，或你只想跑裸采访循环'],
        ['/grill-me', 'User-invoked', '无（无状态）', '不在代码仓库里：理方案、构思文章、做个人决策'],
        ['/wait-what', 'User-invoked', '无', '对话中途没听懂 Agent 在说什么，要求立刻说人话'],
        ['/to-questionnaire', 'User-invoked', 'to-questionnaire-<slug>.md', '关键决策权在别人手里，需要发一份高质量异步问卷'],
      ],
    },
    recalls: [
      {
        q: '为什么 /grilling 要把访谈组织成“决策树前沿（Frontier）”而不是一次性抛出全部 20 个问题？',
        hint: '想想下游问题和上游答案之间的依赖关系。',
        a: '因为下游分支取决于上游还没拍板的决定。一次性抛出所有问题要么是在瞎猜前提，要么会制造大量作废问题；按前沿分轮提问，每一轮只问前置条件已结清的问题，回答后重算前沿，既紧凑又不跑偏。',
      },
      {
        q: '拷问过程中，什么情况下 Agent 应该自己派子 Agent，什么情况下必须停下来问你？',
        hint: '记住 grilling/SKILL.md 第 28 行的二分法。',
        a: '环境、源码、配置文件里能核实出来的属于“事实”，必须由新鲜子 Agent 去查，且不阻塞无关前沿问题；涉及业务取舍、风险偏好和交互边界的属于“决策”，必须交给人类拍板。',
      },
      {
        q: '/to-questionnaire 和 /grill-me 的拷问对象有什么根本区别？',
        hint: '回想原文短语 “Grill the send, not the subject”。',
        a: '/grill-me 拷问的是方案和主题本身，前提是用户掌握决策信息；/to-questionnaire 只拷问“发送对象与目标缺口”（给谁看、对方知道什么、需要拿回哪些具体决定），因为主题答案在收件人脑子里。',
      },
    ],
    mission: '找一个你最近准备动手做的新功能或技术改造，先不要开 Plan Mode，在对话里手写或调用 /grill-me 跑完整三轮前沿追问；数一数其中有多少个边界问题是你动工前完全没想到的。',
  },

  {
    id: 'ch02-domain-language',
    num: '02',
    part: 'align',
    title: '统一语言与领域建模：治好 Agent 的啰嗦病',
    en: 'Ubiquitous Language, GLOSSARY.md & Sparing ADRs',
    skillsTag: '/grill-with-docs · /domain-modeling',
    level: '核心必读',
    minutes: 18,
    lead: 'Agent 每次进新会话都要现猜业务黑话，于是用 20 个词绕弯子，还把同一个概念写成三个不同的函数名。',
    goal: '掌握 /grill-with-docs 如何把拷问与领域建模合二为一；学会维护干净的 GLOSSARY.md（不含实现细节）并用三条件铁律克制地写 ADR。',
    labId: 'lab02',
    illustration: {
      src: './illustrations/02-ubiquitous-language.jpg',
      alt: '统一语言与领域建模：把 20 词啰嗦解释经由 GLOSSARY.md 压成统一语言，并经由三道门筛选 ADR',
      caption: '图 02 · Matt 认为仓库里“最酷的单一技巧”：边拷问边更新 GLOSSARY.md，只把难逆转、易困惑、有真实权衡的决定写入 ADR。',
    },
    sources: [
      { label: 'grill-with-docs/SKILL.md', path: 'skills/engineering/grill-with-docs/SKILL.md', anchors: ['grilling'] },
      { label: 'domain-modeling/SKILL.md', path: 'skills/engineering/domain-modeling/SKILL.md', anchors: ['Challenge against the glossary', 'Update GLOSSARY.md inline', 'Offer ADRs sparingly'] },
      { label: 'GLOSSARY-FORMAT.md', path: 'skills/engineering/domain-modeling/GLOSSARY-FORMAT.md', anchors: ['Language'] },
      { label: 'ADR-FORMAT.md', path: 'skills/engineering/domain-modeling/ADR-FORMAT.md', anchors: ['Decision'] },
    ],
    execCard: {
      when: '只要你在真实代码仓库里构思改动，一律用 /grill-with-docs 替代无状态的 /grill-me。',
      rules: [
        '术语一旦在讨论中定名，立刻内联更新 GLOSSARY.md，不要攒到会话结束再补。',
        'GLOSSARY.md 只放领域词条与词条间关系，严禁混入数据库表结构、文件路径或实现细节。',
        'ADR 必须同时满足「难逆转 + 无上下文会困惑 + 真实权衡」三项才写，缺一条就跳过。',
      ],
      prompt: '/grill-with-docs 我们准备重构订单取消与部分退款流程。边拷问边帮我对照 GLOSSARY.md 挑出模糊词，有需要记录的架构取舍再提示我写 ADR。',
      skills: ['grill-with-docs', 'domain-modeling', 'GLOSSARY.md', 'docs/adr/'],
    },
    sections: [
      {
        id: 'ch02-s1',
        title: '7 行组合技：为什么仓库里永远优先用 /grill-with-docs',
        badge: '[仓库规范]',
        anchor: 'grilling',
        paragraphs: [
          '打开 skills/engineering/grill-with-docs/SKILL.md，你会发现全文和 /grill-me 一样只有 7 行，核心指令就一句：Call the Skill tool twice, for "grilling" and "domain-modeling"。这是整座仓库“小原语自由组合”的教科书范例。',
          '早期版本里，Matt 曾把统一语言做成一个独立技能 ubiquitous-language，让它扫描全库生成术语表。但实战中他发现静态扫出来的词表很快就会和真实讨论脱节。于是在 2026 年 4 月的更新里，他把它和拷问合流成了 /grill-with-docs——你本来就得和 Agent 对齐需求，顺手在对话现场就把模糊词汇钉死、把难解释的权衡记成 ADR，零额外仪式感却留下永久纸面轨迹。',
        ],
      },
      {
        id: 'ch02-s2',
        title: '从 22 个词压成 6 个词：统一语言的复利',
        badge: '[作者访谈]',
        anchor: 'Challenge against the glossary',
        paragraphs: [
          'Matt 在 README 里直言，建立共享领域语言“可能是这个仓库里最酷的单一技巧”。他举了自己在 course-video-manager 里的真实前后对比：在没有术语表之前，他每次都得跟 Agent 解释“当一门课程某章节里的一节课变成真实存在（也就是在文件系统里分到了位置）时出了问题”；和 Agent 一起造出“幽灵课程”与“物化级联（materialization cascade）”这两个词后，同样的话缩成了一句：“物化级联出了问题”。',
          '这种压缩带来的复利远不止少打字。第一，变量名、函数名和文件名从此全库统一，不再一半叫 makeReal 一半叫 syncDisk；第二，新会话启动的失忆 Agent 直接 grep 领域词就能精准跳到目标模块；第三，Matt 观察推理链后发现，模型在思考过程里也开始直接用这套简洁词汇，耗费的思考 Token 明显变少。',
          '你甚至可以在本仓库根目录的 GLOSSARY.md 里看到 Matt 自己吃狗粮的实录：仓库里明确区分 Issue tracker（宿主持有工具，弃用 backlog manager）、Issue（普通追踪单元，弃用泛称 ticket）与 Decision ticket（专指 wayfinder 的决策子单），把原先一词多义的 backlog 彻底清场。',
        ],
      },
      {
        id: 'ch02-s3',
        title: '主动建模的四板斧与 GLOSSARY.md 的洁癖',
        badge: '[仓库规范]',
        anchor: 'Update GLOSSARY.md inline',
        paragraphs: [
          'domain-modeling/SKILL.md 刻意区分了“消费词表”和“主动建模”：普通技能顺手读一眼 GLOSSARY.md 只是消费；而 domain-modeling 要求 Agent 在讨论里主动出手做四件事——发现你的说法和既有词表打架时立刻叫停（“词表说 cancellation 是整单取消，你刚才怎么提了部分取消？”）、遇到 account 这种一词三义的词立刻逼你拆成 Customer 还是 User、主动编造边缘场景压测概念边界，以及把你的口述和现有源码交叉核对。',
          '一旦某个词达成共识，必须当场写入 GLOSSARY.md，不要等到聊天结束再整理，否则上下文一长就被遗忘。而且文件本身实行懒创建（有第一个定名术语才新建），Monorepo 才在根目录多放一张 GLOSSARY-MAP.md 指向各限界上下文。最重要的一条洁癖是：GLOSSARY.md 里绝不准塞进实现细节、规格草稿或代码路径，它就是一本纯粹的领域词典。',
        ],
      },
      {
        id: 'ch02-s4',
        title: '为什么 ADR 要“抠门”地写：三条件铁律',
        badge: '[仓库规范]',
        anchor: 'Offer ADRs sparingly',
        paragraphs: [
          '很多团队推行架构决策记录（ADR）失败，是因为事无巨细都写，三个月后仓库里躺着八十份没人读的过时文档。domain-modeling/SKILL.md 明确规定 Offer ADRs sparingly，只有同时满足三条才配提议写一份 ADR：第一，难逆转（将来反悔代价很大）；第二，脱离上下文会让人困惑（后来者读代码会忍不住问“他们当年为什么这样干”）；第三，存在真实备选方案的权衡。',
          '只要缺了任何一条就果断跳过。同时仓库近期 commit 8755a4c 还补上了一条演进规则：当代码后续变化推翻了旧决定时，不要悄悄删掉旧 ADR，而是在状态里标明已被新决定取代，保留完整来龙去脉。',
        ],
      },
    ],
    table: {
      caption: '表 02 · GLOSSARY.md vs ADR vs Spec 的内容边界',
      headers: ['文档', '回答什么问题', '更新时机', '严禁混入的内容'],
      rows: [
        ['GLOSSARY.md', '业务概念叫什么、彼此什么关系、弃用哪些同义词', '讨论中词条定名的当下内联更新', '表结构、文件路径、实现方案、临时待办'],
        ['docs/adr/NNNN-*.md', '为什么放弃备选方案、锁定这个难逆转的取舍', '仅在三条件全中时提议新建', '琐碎样式改动、毫无争议的默认选型'],
        ['Spec（/to-spec）', '这一次要交付什么用户故事、接缝与验收边界', '拷问对齐后一次性综合发布', '易过时的具体行号与大段样板代码'],
      ],
    },
    recalls: [
      {
        q: '为什么 domain-modeling 要求在讨论中途“内联更新 GLOSSARY.md”，而不是等整场拷问结束再统一整理？',
        hint: '考虑长会话的上下文压力，以及后续问题对新词的立刻复用。',
        a: '一方面避免会话拉长后细节被遗忘或挤压出注意力；另一方面术语一旦落盘，后续拷问轮次、规格和代码命名立刻能用统一语言沟通，马上兑现压缩与去歧义的收益。',
      },
      {
        q: '为什么要严禁在 GLOSSARY.md 里写实现细节？',
        hint: '想想代码重构频率和领域概念稳定度之间的差别。',
        a: '实现细节（文件路径、数据库字段、内部函数）变动极快，一旦塞进词典就会迅速过期，把 GLOSSARY.md 污染成一份不可信的过时文档；保持纯粹的领域语言才能跨越多次重构长期有效。',
      },
      {
        q: '一个架构选择如果“很难逆转”，但全场其实只有一个可行方案没有真实权衡，该不该写 ADR？',
        hint: '回忆 Offer ADRs sparingly 的逻辑运算符（AND 还是 OR）。',
        a: '不该写。三条条件是“全部同时满足”的逻辑与关系——缺少“存在真实备选权衡”或“无上下文会困惑”中的任意一条，都应该跳过，把 ADR 的信噪比留给真正需要防后来者踩坑的决定。',
      },
    ],
    mission: '打开你主力仓库，找出 3 个同事口头叫法不统一、代码里也有两三种命名的核心业务词；在仓库根目录建一份最小 GLOSSARY.md，写清楚每个词的准确定义、弃用别名（_Avoid_）以及彼此关系。',
  },

  {
    id: 'ch03-wayfinder-fog',
    num: '03',
    part: 'align',
    title: '拨开战争迷雾：/wayfinder、调研与原型',
    en: 'Charting Large Ambiguous Work with Wayfinder, Research & Prototype',
    skillsTag: '/wayfinder · /research · /prototype',
    level: '高阶战略',
    minutes: 22,
    lead: '当一个项目大到一次拷问根本装不下、连工单都还写不出来时，硬写大文档只会制造“虚假清晰”。',
    goal: '掌握 /wayfinder 如何用决策工单 DAG 和战争迷雾管理跨多会话的超大规划；懂得何时不该用它，以及如何配合 /research 与 /prototype 解决前置未知数。',
    labId: 'lab03',
    illustration: {
      src: './illustrations/03-wayfinder-fog.jpg',
      alt: 'wayfinder 拨开战争迷雾：Matt Pocock 手持圆规与提灯小助手照亮决策地图前沿，右侧划出范围之外',
      caption: '图 03 · /wayfinder 的地图隐喻：左侧是已关闭的决策工单，灯下是可推进的前沿，前方是暂未细化的战争迷雾，红线外是明确排除项。',
    },
    sources: [
      { label: 'wayfinder/SKILL.md', path: 'skills/engineering/wayfinder/SKILL.md', anchors: ['Plan, don\'t do', 'Ticket Types', 'Fog of war', 'Out of scope'] },
      { label: 'research/SKILL.md', path: 'skills/engineering/research/SKILL.md', anchors: ['primary sources'] },
      { label: 'prototype/SKILL.md', path: 'skills/engineering/prototype/SKILL.md', anchors: ['Pick a branch', 'Capture it when done'] },
      { label: 'prototype/LOGIC.md', path: 'skills/engineering/prototype/LOGIC.md', anchors: ['HTML'] },
    ],
    execCard: {
      when: '面对绿地项目或跨多个会话的超大特性，连终点路径都看不清；若目标已经很清楚（没有迷雾），绝不要硬上 /wayfinder。',
      rules: [
        '地图只存索引与一行结论摘要，具体细节活在各张决策工单里，一处真值绝不重复抄写。',
        '每场会话最多只解决一张决策工单（research 后台并发除外），先认领再干活，且只产决策不偷跑写产品代码。',
        '所有前沿决策清空、路径清晰后，交给 /to-spec 折叠成可施工规格，不要直接拿地图去写代码。',
      ],
      prompt: '/wayfinder 我想把现有单体产品改造成支持多租户计费与插件市场的新平台，目前还有不少未知决策。请先和我锁定终点，再广度优先画出一张决策地图。',
      skills: ['wayfinder', 'research', 'prototype', 'to-spec'],
    },
    sections: [
      {
        id: 'ch03-s1',
        title: '什么时候用 /wayfinder，什么时候千万别用',
        badge: '[作者动态]',
        anchor: 'Plan, don\'t do',
        paragraphs: [
          '在 /ask-matt 的导航里，/wayfinder 被明确标成全库“认知负荷最高”的一条支线。Matt 在 Pragmatic Engineer 访谈里给过一张极清晰的三档规模决策表：改五行代码的小修直接先做后审；单会话能装下的清晰功能直接走 /grill-with-docs；只有大到一次拷问根本装不下、前期充满未知数的项目（比如做一个 Stripe 克隆，甚至他自己在花园里盖一间工作室），才值得启动 /wayfinder。',
          '2026 年 11 月 25 日 Matt 在 X 上展示自己写了 2,000 个 commit 的新项目 cookout 时，有读者追问“这项目是不是用 wayfinder 规划的、花了多久”。Matt 直接回答：“没有，直接干出来了——我研究完 Vercel Board 之后一开始就非常清楚自己要做什么，根本没什么迷雾。”这条真实自白比任何说明书都清楚：/wayfinder 治的是“战争迷雾”，不是“代码行数多”。如果你画地图时发现根本没有迷雾，wayfinder/SKILL.md 甚至明确命令 Agent 立刻停手，让你换更轻的流程。',
        ],
      },
      {
        id: 'ch03-s2',
        title: '决策工单、战争迷雾与范围之外',
        badge: '[仓库规范]',
        anchor: 'Fog of war',
        paragraphs: [
          'wayfinder 的核心产物是 Issue Tracker 上一张打着 wayfinder:map 标签的父议题，下面挂着若干被称为 Decision Ticket（决策工单）的子议题。它和后面 /to-tickets 产出的实现工单不同：决策工单装的是一个“待决问题”，不装编码切片。解决后在评论里写明结论、关闭工单，再往地图的 Decisions so far 追加一行带链接的索引。地图本身永远保持低分辨率，绝不把工单正文复制粘贴进来。',
          '为了让大型规划不陷入过度设计，地图故意保留了三块截然不同的区域：已经写得足够精确的问题（哪怕被上游阻塞）建为正式决策工单，依赖关系用追踪器原生的阻塞边连起来，让人类一眼看见哪几张在前沿（Frontier）可认领；在目标范围内但眼下还写不清的模糊地带，放进 Not yet specified（战争迷雾），等上游决出答案再逐块“毕业”成新工单；超出终点范围的需求，则果断划入 Out of scope 并关闭，既不进迷雾也不进决策记录。',
        ],
      },
      {
        id: 'ch03-s3',
        title: '四类决策工单：HITL 与 AFK 的清晰分工',
        badge: '[仓库规范]',
        anchor: 'Ticket Types',
        paragraphs: [
          '每张决策工单通过标签标明四种类型之一，且严格区分人类在环（HITL）与离键自主（AFK）：',
          '第一类 wayfinder:research（AFK），当决策卡在外部 API、官方文档或本地资料时，派新鲜后台子 Agent 调用 /research 查一手信源并把带引用的调研报告存到独立 research/<name> 分支（只推分支不开 PR，永不合入主干）。第二类 wayfinder:prototype（HITL），当纸上谈兵看不清状态或视觉效果时调用 /prototype 造出粗糙可交互物。第三类 wayfinder:grilling（HITL，默认类型），同时调 grilling 与 domain-modeling 和人对话敲定决策。第四类 wayfinder:task（HITL 或 AFK），是地图里唯一“动手做事”的例外，仅用于解除某项决策的物理阻塞（例如先注册某服务拿到 API 才能评估它），绝不是用来偷跑交付最终产品。',
          '规范特别强调了一条红线：HITL 工单必须由真人参与决断，Agent 绝不允许自问自答替人类把拷问工单关掉。',
        ],
      },
      {
        id: 'ch03-s4',
        title: '双翼工具：/research 的一手信源与 /prototype 的双分支',
        badge: '[仓库规范]',
        anchor: 'Pick a branch',
        paragraphs: [
          '即使脱离 /wayfinder，/research 和 /prototype 也是日常极其好用的独立模型可调用技能。/research 只有 12 行，要求后台新鲜子 Agent 直接追踪官方文档、源码和一手规范，拒绝二手博客转述，把每条论断附上出处落盘成单篇 Markdown，让你在主会话里继续干别的事不用干等。',
          '/prototype 则专门回答两类在纸上吵不出结果的问题，并由此分叉出两条截然不同的实现路径：如果问的是“这套状态机或业务逻辑手感对不对”（LOGIC.md），它生成一个双击就能打开的单文件交互 HTML，配自由操作按钮和分步导览，甚至能让非工程师直接点着试；如果问的是“这个界面应该长什么样”（UI.md），它在单个路由下生成几套风格迥异的 UI 变体，用 URL 参数和底部浮条一键切换。',
          '原型从第一天起就坚持“零测试、无持久化、不打磨、每次操作把内部状态完整摊在屏幕上”。但“一次性（throwaway）”约束的是写法，不是销毁它：结论验证完、收进正式方案后，原型本身要提交到独立的 prototype/<name> 分支留作一手信源，并在实现议题里挂上指针。',
        ],
      },
    ],
    table: {
      caption: '表 03 · 三档工程规模与 /wayfinder 四类决策工单速查',
      headers: ['维度 / 类型', '模式', '产出物', '关键边界'],
      rows: [
        ['wayfinder:research', 'AFK（后台可并行）', '引用一手信源的 Markdown（推至 research/ 分支）', '只查事实，不开 PR、不合主干'],
        ['wayfinder:prototype', 'HITL', '单页 HTML 逻辑原型或单路由多 UI 变体', '结论进正式方案，原型存 prototype/ 分支作一手源'],
        ['wayfinder:grilling', 'HITL（默认）', '关闭工单的结论评论 + 更新 GLOSSARY/ADR', '严禁 Agent 替人类自问自答'],
        ['wayfinder:task', 'HITL / AFK', '完成清单与新获取的事实（URL/行数等）', '只为解锁决策而动手，不替代最终交付'],
      ],
    },
    recalls: [
      {
        q: '为什么 /wayfinder 规定地图只记录“一行摘要 + 工单链接”，而不把每项决策的细节写进地图正文？',
        hint: '想想每个新会话启动时都要加载这张地图，会花掉多少上下文。',
        a: '地图是每次新会话必读的低分辨率总览索引。如果把全部决策细节塞进地图，很快就会把聪明区撑爆，而且一处改动两处漂移；细节留在各自工单里，只在需要时按链接按需放大（Zoom as needed）。',
      },
      {
        q: '“战争迷雾（Not yet specified）”和“范围之外（Out of scope）”在地图上有什么根本区别？',
        hint: '判断标准分别是“写得清不清”还是“在不在终点内”。',
        a: '战争迷雾是在终点范围内、只是因为上游未决还写不成精确工单的内容，未来会逐步毕业成正式工单；范围之外则是明确划在终点以外的工作，永远不会毕业，除非重画终点另起一张地图。',
      },
      {
        q: '地图全部前沿清空后，为什么不建议直接把地图扔给 /implement，而是要先经过 /to-spec？',
        hint: '想想分散在十几张已关闭子议题里的决策彼此是什么关系。',
        a: '分散在各张决策单里的零碎结论容易在实现阶段被遗漏或互相打架；/to-spec 负责把整张地图的关联结论折叠成一份完整、自洽且敲定了测试接缝的可施工规格。',
      },
    ],
    mission: '挑一个你一直想做却因为“太大不知从哪下手”拖延了很久的副业或架构改造，写下它的 1 句话 Destination，再手动把脑中浮现的事项分进三栏：此刻就能问清的前沿问题、还看不清的战争迷雾、明确本期不做的 Out of scope。',
  },

  {
    id: 'ch04-setup-boundaries',
    num: '04',
    part: 'deliver',
    title: '初始化、聪明区与五种阶段边界',
    en: 'Setup, The 150k Smart Zone & Five Phase Boundaries',
    skillsTag: '/setup-matt-pocock-skills · /ask-matt · /handoff',
    level: '落地必备',
    minutes: 20,
    lead: '无论模型宣传 200k 还是 1M 上下文窗口，有效推理区大约只有前 15 万 Token；会不会在阶段边界切会话，决定了整条流水线的上限。',
    goal: '把 mattpocock/skills 正确装进 Claude Code、Codex、Copilot 或 Cursor 并跑通每仓库初始化；彻底掌握 PHASE-BOUNDARIES.md 的五选一决策树。',
    labId: 'lab04',
    illustration: {
      src: './illustrations/04-smart-zone-boundaries.jpg',
      alt: '聪明区与五种阶段边界：左侧对比 150k 聪明区与愚蠢区，右侧 Matt Pocock 站在五层路牌前',
      caption: '图 04 · 阶段边界五选一顺序：Continue → /clear → /handoff → Subagent → /compact，排在最后的 /compact 是兜底项而非首选。',
    },
    sources: [
      { label: 'PHASE-BOUNDARIES.md', path: 'skills/engineering/ask-matt/PHASE-BOUNDARIES.md', anchors: ['The five options', 'The tree', 'Primary and secondary sources'] },
      { label: 'setup-matt-pocock-skills/SKILL.md', path: 'skills/engineering/setup-matt-pocock-skills/SKILL.md', anchors: ['Section A: Issue tracker', 'Pick the file to edit'] },
      { label: 'handoff/SKILL.md', path: 'skills/productivity/handoff/SKILL.md', anchors: ['temporary directory'] },
      { label: 'ask-matt/SKILL.md', path: 'skills/engineering/ask-matt/SKILL.md', anchors: ['Context hygiene'] },
    ],
    execCard: {
      when: '首次把本仓库接入你的项目，或者在任何一个阶段结束（拷问完、拆完单、写完一块）犹豫要不要 /clear 或 /compact 时。',
      rules: [
        '每个 Agent 只选一种安装渠道（插件自动更新 或 skills.sh 手动拷贝），不要混装导致每个技能出现两份。',
        '装完在目标仓库里先跑一次 /setup-matt-pocock-skills，把追踪器、标签和领域文档写进 docs/agents/。',
        '只在阶段边界决定上下文去留，严禁在阶段中途 /compact；按「继续 → /clear → /handoff → 子 Agent → /compact」依次排查。',
      ],
      prompt: '/setup-matt-pocock-skills 请先探查这个仓库的 git remote、CLAUDE.md/AGENTS.md 和现有目录结构，再分段和我确认配置。',
      skills: ['setup-matt-pocock-skills', 'ask-matt', 'PHASE-BOUNDARIES.md', 'handoff'],
    },
    sections: [
      {
        id: 'ch04-s1',
        title: '30 秒装进多宿主：插件自动更新 vs skills.sh 可编辑副本',
        badge: '[仓库规范]',
        anchor: 'Section A: Issue tracker',
        paragraphs: [
          '仓库 README 与 ADR 0002 把安装分成两条清晰路线：如果你想要开箱即用且自动跟进更新，Claude Code 直接运行 claude plugin install mattpocock-skills@claude-plugins-official，Codex 和 GitHub Copilot/VS Code 通过本仓库自带的 .claude-plugin/marketplace.json 安装，这三个受管渠道都只打包 27 个正式技能（不会混进 Beta 或冻结工具）。',
          '如果你使用 Cursor、OpenCode、Devin、Windsurf、Amp 或 Pi，或者你想直接魔改某个 SKILL.md，就用 npx skills@latest add mattpocock/skills -a <agent>（记得把 setup-matt-pocock-skills 一起选上）；Gemini CLI 则通过两次 gemini skills install 分别拉取 engineering 和 productivity 目录。切记同一个宿主不要同时装插件和 skills.sh，否则每个斜杠命令都会重复出现。',
        ],
      },
      {
        id: 'ch04-s2',
        title: '/setup-matt-pocock-skills 的克制设计',
        badge: '[仓库规范]',
        anchor: 'Pick the file to edit',
        paragraphs: [
          '所有工程技能（/to-spec、/to-tickets、/triage、/wayfinder）都需要知道议题存在哪、标签叫什么、词典放哪。但 Matt 没有写死一堆 JSON 配置文件，而是把初始化做成了一个先探查、再分段确认的提示词技能 /setup-matt-pocock-skills。',
          '它会先默默检查 git remote、现有 CLAUDE.md/AGENTS.md、旧命名 CONTEXT.md（如有则帮你 git mv 迁移到 GLOSSARY.md）以及是否存在 Monorepo 特征，然后按三段只问真正有分叉的选择：A 段选 Issue Tracker（内置 GitHub via gh、GitLab via glab、本地 .scratch/ Markdown 三套模板，其余如 Jira/Linear 允许用一段自由文本描述）；B 段仅在检测到已装 triage 时确认 5 个分诊标签；C 段默认单上下文不打扰，只在 Monorepo 时才问要不要多上下文。',
          '落盘时它同样守规矩：如果仓库已有 CLAUDE.md 就只改 CLAUDE.md，已有 AGENTS.md 就只改 AGENTS.md，绝不擅自多造一个平行文件；具体操作细节全部下沉到 docs/agents/issue-tracker.md 等独立文件，入口文件里只留简短指针。',
        ],
      },
      {
        id: 'ch04-s3',
        title: '150k 聪明区与「一手信源 vs 二手摘要」',
        badge: '[仓库规范]',
        anchor: 'Primary and secondary sources',
        paragraphs: [
          '整套工作流为什么反复强调“烤问到拆单留在同一会话，写代码按工单重开窗口”？底层依据是 Dex Horthy 的 Smart Zone（聪明区）观察：不管模型宣称多大上下文窗口，真正推理敏锐的区段大约就在前 15 万 Token 内，越往后注意力越稀释，进入愚蠢区。',
          '但切会话并不是越勤越好。PHASE-BOUNDARIES.md 点破了一个常被忽视的代价：除了 Continue（继续留在当前会话）之外，/compact 和 /handoff 都会把“一手信源（原原本本发生过的讨论）”降格成“二手信源（有损压缩摘要）”。一手信源信息全、噪声多、余量小；二手信源噪声少、余量大，却可能把某个关键权衡压扁，导致新会话极其自信地做错决定。',
          '因此 ask-matt 明确建议：从 /grill-with-docs → /to-spec → /to-tickets 尽量保持在同一个不打断的窗口里，让规格和工单直接吸收拷问的一手推理；直到工单落地后，才迎来最干脆的 /clear。',
        ],
      },
      {
        id: 'ch04-s4',
        title: '五选一决策树：为什么 /compact 排在最末位',
        badge: '[仓库规范]',
        anchor: 'The tree',
        paragraphs: [
          '切记第一条前提：只在阶段边界（你心里觉得“好，这一段告一段落了”的时刻）做这个决定，绝不在阶段中途压缩，否则 Agent 立刻丢线。到达边界后，严格从 1 到 5 往下问，谁先回答“是”就执行谁：',
          '第 1 问：还能在当前会话继续吗？（下一阶段需要一手原话，且聪明区余量够）→ Continue。第 2 问：当前上下文对下一步彻底没用了吗？→ /clear，这是棋盘上最便宜的一步，换回满血窗口（且旧会话仍可恢复，但切记错清相关上下文会永久丢失“为什么这样写”的来龙去脉）。第 3 问：需要带着上下文迁移吗？→ /handoff 的适用面其实很窄，只服务于四种场景：换宿主（Claude→Codex）、换目录/仓库、转交同事、或中途分叉一条支线；它把精简交接稿写到系统临时目录 $TMPDIR 而非仓库，列出推荐技能并脱敏密钥。第 4 问：下一步能放手 AFK 跑完吗？→ 派 Subagent 在独立窗口跑完交报告。第 5 问：前面四条全否（上下文有用、同宿主同目录、人还要留着把关）→ 此时才落到 /compact，并且务必附上方向提示（如 /compact 接下来我们要 QA 支付模块）。',
        ],
      },
    ],
    table: {
      caption: '表 04 · 阶段边界五种操作的成本与信息损耗对照',
      headers: ['顺位', '操作', '信源性质', '何时选它', '最常见误用'],
      rows: [
        ['1', 'Continue', '一手（无损）', '下一阶段依赖原话，且远未逼近 150k', '明明已满 140k 还在硬撑进愚蠢区'],
        ['2', '/clear', '全新空白', '工单已自包含落盘，前文全是噪声', '还没写完规格或工单就提前清空丢了“为什么”'],
        ['3', '/handoff', '二手（可携带）', '换宿主 / 换目录 / 转同事 / 拆支线', '原地同宿主继续干活却多此一举写交接文件'],
        ['4', 'Subagent', '隔离上下文', '边界清晰、可 AFK 独立完成的子任务（审查/调研）', '把需要人类反复拍板的任务丢进黑盒'],
        ['5', '/compact', '二手（原地压缩）', '同目录同宿主、需保留脉络且人要继续参与', '把它当成默认首选，还不加压缩重点提示'],
      ],
    },
    recalls: [
      {
        q: '为什么 PHASE-BOUNDARIES.md 把 /compact 排在五选一决策树的最后，而不是第一选择？',
        hint: '对照“一手信源 vs 二手信源”的表格。',
        a: '因为前四个选项要么零损耗（Continue）、要么最省钱彻底（/clear）、要么精准解决便携性（/handoff）或隔离性（Subagent）。一上来就 /compact 会把关键决定压扁成有损摘要，制造“自信地犯错”的新会话。',
      },
      {
        q: '为什么 /handoff 明确要求把交接文档写进操作系统的临时目录（$TMPDIR / /tmp），而不是当前代码仓库？',
        hint: '想想交接文档的生命周期和跨目录/跨仓库用途。',
        a: '交接文档是会话之间的一次性桥梁，不是要进 Git 历史的项目资产；放进系统临时目录既不会弄脏工作树，又方便跨目录或切换不同工具时直接读取，同时还要求脱敏密钥且不复写已有文件。',
      },
      {
        q: '同一个 Agent 宿主如果同时用插件和 skills.sh 安装了 mattpocock/skills，会发生什么问题？',
        hint: '回顾 README 的 30 秒安装警告。',
        a: '每个技能都会在宿主里出现两份重复定义，既白占上下文描述负载，也会在调用斜杠命令时造成混乱。每个宿主应只选受管插件或手动 skills.sh 中的一种。',
      },
    ],
    mission: '在你常用的主力仓库里跑一遍安装命令与 /setup-matt-pocock-skills，检查生成的 docs/agents/issue-tracker.md 与 docs/agents/domain.md；并在你下一次真实开发会话的阶段边界，照着五问顺序刻意停顿 5 秒做选择。',
  },

  {
    id: 'ch05-spec-tickets',
    num: '05',
    part: 'deliver',
    title: '规格与曳光弹切片：把大工程拆进单会话',
    en: 'Synthesizing Specs & Slicing Tracer-Bullet Tickets',
    skillsTag: '/to-spec · /to-tickets',
    level: '主干核心',
    minutes: 19,
    lead: '把拷问的共识变成可施工的蓝图，重点在于切得够窄、每刀都打穿全栈，并把阻塞边标清楚。',
    goal: '掌握 /to-spec 如何提前锁定最少最高的测试接缝并规避易过期细节；熟练用 /to-tickets 拆出曳光弹垂直切片，以及在全库大重构时切换到 Expand-Contract。',
    labId: 'lab05',
    illustration: {
      src: './illustrations/05-tracer-bullets.jpg',
      alt: '规格与曳光弹垂直切片：对比按层水平切与打穿全层的曳光弹切片，底部展示大重构三步法',
      caption: '图 05 · /to-tickets 的两条铁律：常规需求一律垂直打穿成可独立演示的曳光弹切片；大范围机械重构走 Expand → Migrate → Contract。',
    },
    sources: [
      { label: 'to-spec/SKILL.md', path: 'skills/engineering/to-spec/SKILL.md', anchors: ['Do NOT interview', 'highest seam possible', 'Do NOT include specific file paths'] },
      { label: 'to-tickets/SKILL.md', path: 'skills/engineering/to-tickets/SKILL.md', anchors: ['vertical-slice-rules', 'Wide refactors', 'Quiz the user'] },
    ],
    execCard: {
      when: '拷问或 /wayfinder 地图已经达成共识，且实现规模超过单会话，需要整理出规格并拆成可逐单或并行施工的工单图。',
      rules: [
        '/to-spec 不再反复采访，只做两件事：先和你确认最少最高的测试接缝，再发布不含易过时文件路径的规格。',
        '/to-tickets 每张工单必须窄而完整地打穿全层（垂直切片），装得进单个新鲜 150k 窗口，并标清阻塞边。',
        '遇到牵动全库调用方的机械重命名或类型改写，不要硬套垂直切片，改用 Expand → 分批 Migrate → Contract。',
      ],
      prompt: '我们刚才已经对齐了所有决策，请直接运行 /to-spec 先和我确认测试接缝并发布规格，确认后再运行 /to-tickets 拆成带阻塞边的曳光弹工单。',
      skills: ['to-spec', 'to-tickets'],
    },
    sections: [
      {
        id: 'ch05-s1',
        title: '/to-spec：不再追问，先锁最高测试接缝',
        badge: '[仓库规范]',
        anchor: 'highest seam possible',
        paragraphs: [
          'v1.1 之前这个技能叫 /to-prd，后来更名为 /to-spec，定位也变得异常锋利：第一行就声明“不要再采访用户，直接把当前会话已经聊透的内容综合成规格”。它默认紧跟在 /grill-with-docs 之后运行在同一个上下文窗口里，直接使用 GLOSSARY.md 的领域词汇并尊重相关 ADR。',
          '它在正式落盘前唯一会停下来向你确认的一步，是勾画测试接缝（Seam）：优先复用既有接缝，尽量选最高层的接缝，全库接缝越少越好，理想情况只有一个。这一步极有远见——提前把测试边界钉死在规格里，后面无论是人工逐单 /implement 还是并发跑 /implement-spec，子 Agent 都不会胡乱给每个私有小函数写一堆脆测试。',
        ],
      },
      {
        id: 'ch05-s2',
        title: '为什么规格与工单都禁止写具体文件路径？',
        badge: '[仓库规范]',
        anchor: 'Do NOT include specific file paths',
        paragraphs: [
          '细读 to-spec/SKILL.md 和 to-tickets/SKILL.md，你会发现两份文件都反复强调同一条看似反直觉的规矩：不要在规格和工单里写死具体文件路径或大段代码片段，因为它们过期得太快。真正该写进规格的是“从用户视角看问题与方案”“详尽编号的用户故事列表”“要改动的模块及其接口契约”“测试决策与先例”以及“明确不在范围里的事”。',
          '唯一的例外写得非常细腻：如果前一步的 /prototype 产出了一段比散文更精准地承载核心决策的代码（比如状态机定义、Reducer 转移表、Schema 或类型形状），允许只裁剪出富含决策的那一小段内联进来，并注明来自原型——绝不把整份 Demo 代码全粘进来。另外规格发布后直接贴上 ready-for-agent 标签，不必再送去 /triage 兜一圈。',
        ],
      },
      {
        id: 'ch05-s3',
        title: '曳光弹垂直切片与阻塞边任务图',
        badge: '[仓库规范]',
        anchor: 'vertical-slice-rules',
        paragraphs: [
          '轮到 /to-tickets 出场时，它的第一动作是看看有没有 Kent Beck 所说的 Prefactoring（预重构）机会——“先让改动变容易，再做容易的改动”，如果有就把预重构排在最前面。',
          '接下来它用《程序员修炼之道》里的经典引导词 Tracer Bullet（曳光弹）切分工单：每一张工单都必须窄而完整地切穿数据库、接口、UI 和测试全层，合入后能独立演示或验证，且体量正好装进单个新鲜上下文窗口。切分完先不发布，而是带着清单反问你三件事：粒度是不是太粗或太细？阻塞边是不是只连了真正卡脖子的前置单？有没有要合并或再拆的？等你点头批准，它才按依赖顺序（前置单先建以拿真实 ID）写入本地 .scratch/<feature>/issues/01-*.md 或用 GitHub/GitLab 原生阻塞边建立父子议题。',
        ],
      },
      {
        id: 'ch05-s4',
        title: '什么时候垂直切片会失灵：Expand-Contract 三步法',
        badge: '[仓库规范]',
        anchor: 'Wide refactors',
        paragraphs: [
          '任何教条推到极端都会翻车。to-tickets/SKILL.md 专门为 Wide Refactor（大范围机械重构）开了明确例外：当你要重命名一个核心字段或改写一个被全库几百处引用的共享类型时，单改一处就会瞬间红掉上千个调用点，根本切不出独立绿灯的垂直切片。',
          '此时的标准编排是三步 Expand-Contract：第一张单 Expand，把新形态加在老形态旁边并存，谁都不报错；接着按爆炸半径（按包或按目录）把调用方拆成若干批次迁移单，全部阻塞于 Expand，每批改完 CI 照样全绿；最后单开一张 Contract 工单，阻塞于所有迁移批次，确认再无旧引用后安全删掉老形态。如果连分批都无法单独保绿，就让它们共用一条集成枝，由最终的“集成并验证”工单统一承诺绿灯。',
        ],
      },
    ],
    table: {
      caption: '表 05 · 常规特性切分 vs 大范围重构切分对照',
      headers: ['切分维度', '常规新功能 / 改造（曳光弹垂直切片）', '大范围机械重构（Expand-Contract）'],
      rows: [
        ['单张工单形态', '窄而全：打穿 Schema / API / UI / 测试', '按阶段拆：1 张扩展 + N 批迁移 + 1 张收缩'],
        ['每张单合入时 CI', '必须独立绿灯、可演示验证', '每批迁移靠新旧并存保持 CI 绿灯'],
        ['依赖图结构', '前沿可多线并行（无阻塞即可同时开工）', '扩展 → N 批并行迁移 → 最终收缩'],
        ['写进正文的内容', '用户视角端到端行为 + 验收清单（不写易过时路径）', '爆炸半径批次边界 + 旧形态清零条件'],
      ],
    },
    recalls: [
      {
        q: '为什么 /to-spec 与 /to-tickets 都要求默认不写具体文件路径，却对原型代码留了一个窄口子？',
        hint: '比较“文件位置”和“状态机/类型契约”哪一个更容易在施工前两步就变。',
        a: '文件路径和行号极易在前置重构或早期工单完成后立刻失效，写进文档只会误导后续 Agent；但原型提炼出的精简状态机、Schema 或类型形状承载的是比散文更精确的架构决定，裁剪后内联能防止信息失真。',
      },
      {
        q: '为什么 /to-tickets 在发布到真实 Issue Tracker 时要严格按“前置阻塞单优先”的顺序创建？',
        hint: '想想原生阻塞边和占位符 #42 的坑。',
        a: '因为只有前置议题先创建拿到真实编号，后续工单才能准确挂载原生阻塞关系和交叉引用，避免用假编号占位导致追踪器自动乱链到无关旧议题。',
      },
      {
        q: '面对一个触及 300 个调用方的字段改名，硬套垂直切片为什么会崩？Expand-Contract 怎么化解？',
        hint: '想想单次改名瞬间的编译和 CI 状态。',
        a: '直接改名会瞬间打爆 300 处调用，单会话装不下且 CI 全红。Expand-Contract 先让新旧形态并存（Expand），再按目录/包分批迁移保持全程 CI 绿灯，最后所有迁移完成后再删旧形态（Contract）。',
      },
    ],
    mission: '拿你手头最近做过的一份大需求（或还没开工的计划），试着把它重拆成 4–6 张“单张就能独立演示”的曳光弹垂直切片，画清楚每张单被哪张前置单阻塞，看看有几张其实可以并行开工。',
  },

  {
    id: 'ch06-tdd-delivery',
    num: '06',
    part: 'deliver',
    title: '严格 TDD 与前沿并行交付',
    en: 'Seam-First TDD, /implement & Task-Graph /implement-spec',
    skillsTag: '/tdd · /implement · /implement-spec',
    level: '主干核心',
    minutes: 22,
    lead: 'TDD 原本是为工作记忆有限的人类发明的；在 Agent 时代，它变成了防止模型瞎编、作弊与跑在前灯前面的硬锁。',
    goal: '掌握 /tdd 的接缝先行、红绿单切片与三大测试反模式；分清手动逐单 /implement 与自动化任务图并行 /implement-spec 的运转机制。',
    labId: 'lab06',
    illustration: {
      src: './illustrations/06-tdd-and-frontier.jpg',
      alt: '严格 TDD 与前沿并行交付：左侧先定接缝做红绿单切片，右侧多个独立 Worktree 子 Agent 并行推进并合入集成枝',
      caption: '图 06 · 交付双引擎：微观上靠 /tdd 在公共接缝红→绿锁质量，宏观上靠 /implement-spec 用独立 Worktree 并发推平前沿。',
    },
    sources: [
      { label: 'tdd/SKILL.md', path: 'skills/engineering/tdd/SKILL.md', anchors: ['Seams: where tests go', 'Anti-patterns', 'Rules of the loop'] },
      { label: 'tdd/tests.md', path: 'skills/engineering/tdd/tests.md', anchors: ['Tautological tests'] },
      { label: 'tdd/mocking.md', path: 'skills/engineering/tdd/mocking.md', anchors: ['system boundaries', 'SDK-style'] },
      { label: 'implement/SKILL.md', path: 'skills/engineering/implement/SKILL.md', anchors: ['pre-agreed seams'] },
      { label: 'implement-spec/SKILL.md', path: 'skills/engineering/implement-spec/SKILL.md', anchors: ['integration branch', 'context pointers', 'worktree'] },
    ],
    execCard: {
      when: '工单已经清晰落地，准备动手把代码写出来并保证每一步都有真实行为验证。',
      rules: [
        '写第一行测试前必须先列出测试接缝并获确认；严禁在未确认接缝上盲写测试。',
        '红灯在前、一次只走一个垂直切片；重构不在红绿循环里顺手做，而留到 /code-review 阶段。',
        '单张单亲自盯就用 /implement（每单之间 /clear）；整份规格交由编排并发跑就用 /implement-spec。',
      ],
      prompt: '/implement 请先读取工单 #12 并复述标题，列出准备落脚的测试接缝让我确认，确认后用 /tdd 逐个红绿切片推进，最后跑 /code-review 再提交。',
      skills: ['tdd', 'implement', 'implement-spec', 'code-review'],
    },
    sections: [
      {
        id: 'ch06-s1',
        title: '重新理解 Agent 时代的 TDD：从辅助记忆转向防止作弊',
        badge: '[作者访谈]',
        anchor: 'Seams: where tests go',
        paragraphs: [
          '在 Pragmatic Engineer 访谈里，Matt 对 TDD 做了一次非常坦诚的复盘：传统 TDD 很大程度上是为了帮“工作记忆很小的人类”记住自己写到哪一步了（挂一个红灯测试当书签）。Agent 的工作记忆比人强得多，从这个角度看 TDD 原本瞄准的痛点变了。',
          '但 Matt 依然把 /tdd 留在核心主干，理由极其现实：第一，Agent 必须有紧反馈回路，否则就会像《程序员修炼之道》警告的“跑在前灯前面（outrun your headlights）”，一口气吐出几百行看似合理实则跑不通的代码；第二，先写必红测试让 Agent 极难作弊——他常跟 Agent 说的一句话是“给我 TDD 证据，证明没加这行改动前测试真的会红”。',
          'tdd/SKILL.md 的第一道闸门是“先签字确认接缝（Seam）”：在写任何测试之前，Agent 必须先写下准备在哪个公共接口边界下测试、每一条接缝能抓到什么又会漏掉什么，经过人类点头后才能动笔。测试只允许活在公共接缝上，绝不探手戳内部细节。',
        ],
      },
      {
        id: 'ch06-s2',
        title: '严打三大 AI 测试反模式与系统边界 Mock',
        badge: '[仓库规范]',
        anchor: 'Anti-patterns',
        paragraphs: [
          '放任模型自己写测试，最容易长出三类毒草，tdd/SKILL.md 与 tests.md 把它们逐一定罪：',
          '第一类是实现耦合测试（Implementation-coupled）：疯狂 mock 内部模块、测私有方法、断言某内部函数被调用了几次，或者绕过接口直接查数据库表。特征是业务行为没变，你一重构代码测试就全红。第二类是同义反复测试（Tautological）：Matt 吐槽 Agent 特别爱干这事——测试里用和业务实现一模一样的公式去算 expected（甚至把常量断言等于它自己），测试按构造必然通过，永远抓不到错。期望值必须来自独立真值（写死字面量、手工算例或规格）。第三类是水平批量写测试（Horizontal slicing）：先一口气写完 20 个测试再写实现，这本质上是在测试“想象中的结构”，必须改成一次一测试→最小实现→再下一切片的垂直节奏。',
          '至于 Mock，mocking.md 的规矩干净利落：只在系统边界（第三方支付/邮件 API、时间随机数、必要时的数据库或文件系统）Mock，绝不 Mock 你自己控制的内部类与模块；而且在边界上优先设计依赖注入的 SDK 风格独立函数（getUser / createOrder），而不是塞满条件分支的万能 fetch(endpoint)。另外注意一条特别的反直觉纪律：tdd/SKILL.md 第 38 行把重构明确移出了红绿循环，交给紧随其后的 /code-review 阶段处理，让实现循环保持纯粹。',
        ],
      },
      {
        id: 'ch06-s3',
        title: '/implement：17 行的单工单稳态节奏',
        badge: '[仓库规范]',
        anchor: 'pre-agreed seams',
        paragraphs: [
          '如果你偏好亲手一张张把控节奏，/implement 只有 17 行，却把关键节奏卡得很准。它先从追踪器拉取工单并报出标题（防止拿错单，编号含糊就问），接着在约定接缝调用 /tdd 实现。写代码期间频繁跑类型检查和单文件测试，临收尾跑一次全量测试套件，交付前强制跑完 /code-review 再提交到当前分支。',
          '每完成一张工单，按第 04 章的阶段边界直接 /clear，开启下一个满血 150k 聪明区继续领下一张前沿工单。',
        ],
      },
      {
        id: 'ch06-s4',
        title: '/implement-spec：把工单变成并发任务图',
        badge: '[仓库规范]',
        anchor: 'integration branch',
        paragraphs: [
          '到了 v1.3，Matt 把更高杠杆的编排方式正式毕业为 /implement-spec。它把工单看作一张带阻塞边的任务图（Task Graph），而不是线性待办清单：任何时刻都有一批无阻塞的前沿（Frontier）工单可以并行认领。',
          '编排主会话本身不写代码，只建一条集成枝（integration branch，如有需要可在首次合入后开 Draft PR）。必要时先派一名探索子 Agent 把跨工单要用到的背景笔记存到仓库外的共享目录，省得后面的实现子 Agent 重复翻代码。接着，每张前沿工单各自派一名全新上下文窗口的实现子 Agent，独占自己的 Git Worktree 与分支——开工前确认基于集成枝，内部调用 /tdd 干活，报完工前先自己把集成枝最新提交合进分支。随后由专职的合并子 Agent（Merger）合入集成枝，立刻解锁下一批前沿工单并发启动。',
          '全部工单落地后，主会话在整条集成枝上统一跑一次 /code-review，再派一名新鲜实现子 Agent 一次性修完所有审查意见，把 Draft PR 标为 Ready，最后清理全部 Worktree。整个过程里主会话与子 Agent 之间坚持“稀疏通信”：只传规格、工单、笔记和提交号的上下文指针，绝不把长文复制粘贴进子 Agent 提示词。',
        ],
      },
    ],
    table: {
      caption: '表 06 · /implement 逐单模式 vs /implement-spec 并行编排模式对比',
      headers: ['对比维度', '/implement（手动逐单）', '/implement-spec（任务图并发）'],
      rows: [
        ['上下文管理', '每张工单之间人工 /clear', '每张工单由新鲜上下文子 Agent 独立承接'],
        ['分支与隔离', '在当前工作分支顺序提交', '单条集成枝 + 每实现子 Agent 独立 Git Worktree'],
        ['并发度', '串行，人类每单随时介入', '按任务图前沿（Frontier）后台最大并发'],
        ['代码审查时机', '每张工单收尾各跑一次 /code-review', '全部工单合入集成枝后统一跑一次 /code-review 并统一修复'],
        ['通信方式', '当前窗口直接读单', '稀疏上下文指针（规格/工单/调研笔记/Commit 引用）'],
      ],
    },
    recalls: [
      {
        q: '什么是“同义反复测试（Tautological Test）”？为什么 Agent 特别容易写出它，又该如何根治？',
        hint: '想想测试代码里的 expected 是怎么算出来的。',
        a: '同义反复测试是用和业务实现一样的逻辑去现算预期值，导致测试按构造必然通过却抓不住真实逻辑错误。根治方法是要求期望值必须来自独立真值（已知字面量、手工算例或规格定义），并通过红灯先行与审查轴把关。',
      },
      {
        q: '为什么 /implement-spec 要让探索子 Agent 把笔记存到仓库外的共享目录，且与实现子 Agent 靠“上下文指针”沟通？',
        hint: '考虑重复探索的 Token 消耗以及避免弄脏 Git 工作树。',
        a: '集中探索一次并写到仓库外目录，既避免每个实现子 Agent 各自重读一遍代码库浪费聪明区，又不会把临时笔记误提交进 Git；只传路径和提交号等稀疏指针能把子 Agent 的上下文留给真正的编码与调试。',
      },
      {
        q: '按 tdd/SKILL.md，为什么“重构”被刻意挪出了红→绿循环，放到 /code-review 阶段去做？',
        hint: '对照红绿循环的职责和审查阶段的全局视角。',
        a: '红→绿阶段聚焦最小可验证行为切片，保持极短反馈回路；把重构放到完成切片后的 /code-review 阶段，能站在整份 Diff 视角统一对照代码规范和坏味道基线，避免半路过度设计。',
      },
    ],
    mission: '在你的项目里打开最近一份由 AI 辅助生成的测试文件，对照 tdd/tests.md 逐条检查：有没有 Mock 内部模块、绕过接口查数据库、或者用业务公式自算期望值的测试？挑出最糟的一条，改写成站在公共接缝上的行为测试。',
  },
];
