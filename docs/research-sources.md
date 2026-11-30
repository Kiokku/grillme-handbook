# `mattpocock/skills` 背景资料与访谈语料库

本文件汇总电子书策划阶段从 **本地 Cubby 收藏库**、**Matt Pocock (`@mattpocockuk`) X 公开动态**、**AI Hero (`aihero.dev`) 官方更新日志与文章** 以及 **深度访谈与社区解读** 中核实收集的全部资料，并标注每份资料与全书章节的映射关系，严格区分**仓库规则**、**作者公开观点**与**社区二手解读**。

---

## 一、本地 Cubby 收藏库归档（全文位于 `docs/sources/`）

通过 `cubby` CLI 检索 `pocock` / `grill-me` / `wayfinder` / `deep module` / `ousterhout` / `total typescript` 等关键词，导出并核对 5 份相关收藏，其中 2 份为核心长文：

| 本地归档 | 平台与日期 | 主题与价值 | 映射章节 |
|---|---|---|---|
| [cubby-pragmatic-engineer-matt-pocock.md](./sources/cubby-pragmatic-engineer-matt-pocock.md) | `x:2100560279209979934`（`meng shao`，2026-09-17） | **The Pragmatic Engineer（Gergely Orosz）× Matt Pocock 96 分钟深度访谈实录整理**：覆盖从声乐教练到 Total TypeScript 再到 AI Hero 的完整经历、战术 vs 战略编程、150k Token 聪明区、**引导词（Leading Words / Leitwort）**、**《记忆碎片》驱动开发（Memento-driven development）**、TDD 反思、告别本地开发环境与“知识免费、策展与智慧稀缺” | 序章、第 01、02、04、06、07、10、11 章 |
| [cubby-ilusan-matt-pocock-skills.md](./sources/cubby-ilusan-matt-pocock-skills.md) | `weibo:5292728204132909`（`i陆三金`，2026-04-28） | **AI Engineer 演讲与六大失败模式解读**：拆解 Frederick Brooks「设计概念（Design Concept）」、统一语言、跑在前灯前面、深模块 vs 浅模块、“设计接口、委托实现”、愚蠢区与 DAG 看板 | 序章、第 01、02、05、06、07 章 |
| [cubby-nolan-lawson-slower-better-code.md](./sources/cubby-nolan-lawson-slower-better-code.md) | `weibo:5302753303988202`（`蚁工厂`，2026-05-26） | 社区呼应视角：用 AI 更慢地写出更高质量的代码，与 Matt 反对无脑 Vibe Coding 互为印证 | 第 07 章 |
| [cubby-huang-ai-dev-workflow.md](./sources/cubby-huang-ai-dev-workflow.md) | `x:2108577165306687938`（`黄同学h`，2026-10-09） | 一线工程师把 `grill-me` / spec / tickets / review 融入大厂日常开发的真实落地样本 | 第 04、12 章 |

---

## 二、Matt Pocock (`@mattpocockuk`) X 公开动态核实记录

> 访问说明：未登录状态下 `https://x.com/mattpocockuk` 主页可公开读取最近 5 条帖子及具体单帖 URL，Articles 标签与站内搜索受登录墙保护（严格遵守规则未绕过）。

- **个人简介**：*"I teach devs for a living. Author of Total TypeScript and AI Hero. Ex-@vercel. Used to be a voice coach."* · `aihero.dev` · 约 40.3 万关注者。
- **关键核实帖子（2026-11）**：
  1. **为什么 `cookout` 没用 `/wayfinder`**（2026-11-25，`https://x.com/mattpocockuk/status/2125543341500563631`）：回复读者询问是否用 `wayfinder` 规划 2,000 commits 的 `cookout` 时直言：*"No, just slammed it out. I had a pretty good idea of what I wanted straight away thanks to studying Vercel Board, so not much fog"* —— 极佳的反面验证：**没有迷雾就不该硬上 `/wayfinder`**。
  2. **软件工厂里的 CI 速度**（2026-11-25，`https://x.com/mattpocockuk/status/2125561070404428270`）：*"Automated checks are great but it's so easy to sloptimize them and slow down the whole factory"* —— 对应第 12 章软件工厂的刹车与反馈速度权衡。
  3. **何时把一个过载的长期 Agent 拆成两个**（2026-11-25，`https://x.com/mattpocockuk/status/2125567797656977783`）：探讨从不 compact/clear 的长程 Agent 何时职责过载。
  4. **`#cookout` 界面中的结构化 Grilling 实战**（2026-11-24，`https://x.com/mattpocockuk/status/2124960763450126399`）：展示在多 Agent UI 中直接发起 `Q1 / Q2 / Q3` 带推荐答案的拷问轮次。
  5. **休产假暂别 X 至 2027-01-01**（2026-11-25 置顶，`https://x.com/mattpocockuk/status/2125619044640592189`）。

---

## 三、AI Hero (`https://www.aihero.dev`) 官方更新日志与核心长文

### 3.1 `mattpocock/skills` 版本演进里程碑（2026-04 — 2026-10）
官网 `aihero.dev/skills` 显示截至 2026 年 11 月：**336,141 GitHub Stars**、**3,510 万次 `skills.sh` 安装**、**135,500+ 邮件课订阅者**、**27 个正式技能**。

1. **2026-04-30 · `ubiquitous-language` 进化为 `/grill-with-docs`**（`https://www.aihero.dev/skills/skills-changelog-ubiquitous-language-grill-with-docs`）：确立 `engineering / productivity / misc / deprecated` 分桶，把统一语言与 ADR 融入拷问流程。
2. **2026-05-11 · 引入 `/handoff` 与 `/prototype`**（`https://www.aihero.dev/skills/skills-changelog-handoff-prototype-review-and-writing`）：补齐跨会话交接与一次性原型验证。
3. **2026-06-18 · v1.0 正式版：Token 消耗直降 63%**（`https://www.aihero.dev/skills/skills-changelog-v1-announcement`）：引入 `disable-model-invocation` 划分 **User-invoked vs Model-invoked**，推出 `/ask-matt` 路由器、`/writing-great-skills`、`/domain-modeling` 与 `/codebase-design`。
4. **2026-07-08 · v1.1：`/wayfinder`、`/to-spec` 与 `/to-tickets`**（`https://www.aihero.dev/skills/skills-changelog-v1-1-wayfinder-to-spec-to-tickets-grilling-improvements`）：上线战争迷雾决策图；原 `/to-prd` 更名为 `/to-spec`，原 `/to-plan` + `/to-issues` 合并为 `/to-tickets`。
5. **2026-08-05 · v1.2：进入 Claude Code 官方插件市场**（`https://www.aihero.dev/skills/skills-changelog-v12-wait-what-writing-for-agents-claude-code-plugin-and-more`）：新增 `/wait-what`、`/wizard`、`/to-questionnaire`，`/writing-great-skills` 升格为 `/writing-for-agents`。
6. **2026-10-05 · v1.3：`/implement-spec`、`/pr`、`/retro` 与 `GLOSSARY.md`**（`https://www.aihero.dev/skills/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md`）：名言——*"Writing code got cheap. Reading it did not. So this release is about everything around the code."* 原 `CONTEXT.md` 正式更名为 `GLOSSARY.md`。

### 3.2 代表性技术长文与词典
- *My 'Grill Me' Skill Went Viral*（2026-03-23，`aihero.dev/my-grill-me-skill-has-gone-viral`）
- *9 Things People Get Wrong With /grill-me and /grill-with-docs*（2026-05-25，`aihero.dev/things-people-get-wrong-with-grill-me-and-grill-with-docs`）
- *How To Make Codebases AI Agents Love*（2026-02-26，`aihero.dev/how-to-make-codebases-ai-agents-love`）—— *"AI is not a super-powered developer. It's a new starter with no memory."*
- *My Skill Makes Claude Code GREAT At TDD*（2026-02-10，`aihero.dev/skill-test-driven-development-claude-code`）
- *Learn Anything With My /teach Skill*（2026-06-08，`aihero.dev/learn-anything-with-my-teach-skill`）
- *Watch me ship a 21,000-line feature with mattpocock/skills*（2026-11-18，`aihero.dev/watch-me-ship-a-21-000-line-feature-with-mattpocock-skills~ez95n`）
- *The Home Repo Pattern* & *AI Coding Dictionary*（2026-11-12，`aihero.dev/the-home-repo-pattern`、`aihero.dev/ai-coding-dictionary`）
- *Software Factories for Real Engineers Cohort*（2026-09-26）—— *"The simple truth about coding agents is that they're entropy-generating machines."*

---

## 四、经典软件工程著作与章节映射

| 经典著作 / 理论来源 | 核心概念（引导词） | 对应技能与落位章节 |
|---|---|---|
| David Thomas & Andrew Hunt《程序员修炼之道》 | Software Entropy、Tracer Bullets（曳光弹）、Don't Outrun Your Headlights、Programming by Coincidence | `/to-tickets`、`/tdd`（序章、第 05、06 章） |
| Frederick P. Brooks《设计的设计》 | Design Concept（设计概念） | `/grilling`、`/grill-me`（第 01 章） |
| Eric Evans《领域驱动设计》 | Ubiquitous Language（统一语言）、Bounded Context | `/domain-modeling`、`/grill-with-docs`、`/wait-what`（第 02 章） |
| John Ousterhout《软件设计哲学》 | Tactical vs Strategic Programming、Deep vs Shallow Modules、Design It Twice | `/codebase-design`、`/improve-codebase-architecture`（序章、第 07 章） |
| Kent Beck《解析极限编程》 | 每天投资系统设计、Make the change easy, then make the easy change（Prefactoring） | `/to-tickets`、`/tdd`（第 05、06、07 章） |
| Michael Feathers《修改代码的艺术》 | Seam（接缝） | `/codebase-design`、`/tdd`、`/to-spec`、`/diagnosing-bugs`（第 05、06、07、08 章） |
| Martin Fowler《重构》第 3 章 | 12 种经典代码坏味道基线 | `/code-review`（第 08 章） |
| Dex Horthy（HumanLayer） | Smart Zone (~150k tokens) / Dumb Zone、`show-me` PR 视觉摘要 | `PHASE-BOUNDARIES.md`、`/pr`（第 04、08 章） |
| Bjork & Bjork / Vygotsky（认知学习理论） | Fluency vs Storage Strength、Desirable Difficulty、Zone of Proximal Development | `/teach`（第 11 章） |
