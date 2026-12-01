# 《追问之艺 · mattpocock/skills 交互式读本》全书规划方案

## 1. 产品定位与书名

- **书名**：**《追问之艺 · mattpocock/skills 交互式读本》**（*The Grill-Me Handbook*）
- **副标题**：从 `/grill-me` 到 `/wayfinder`：用经典软件工程基本功驾驭 Coding Agent
- **目标读者**：
  1. **想立刻用起来的工程师（速览路径 ~25 分钟）**：听过 `/grill-me` 或 `mattpocock/skills`，想快速搞懂 40 个技能怎么装、先用哪几个、每个技能在工作流里的位置。
  2. **想练出战略判断力的进阶工程师 / Tech Lead（精读路径 ~4–5 小时）**：不满足于抄几个 Markdown，想系统掌握 Matt Pocock 背后融合的三本工程经典（《程序员修炼之道》《领域驱动设计》《软件设计哲学》）以及“引导词”“聪明区边界”“深模块接缝”与“写给 Agent 的文档工程”。
- **三部曲定位**：与《感知之书》（`ui-motion-book`，动效品味与微交互）和《后厨之艺》（`pstackbook`，大规模验证与高吞吐自治后厨）互为姊妹书，聚焦 **“战略规划、拷问对齐、经典软件工程纪律与 Agent 文档写作”**。

---

## 2. 全书骨架（封面 + 序章 + 4 篇 12 章 + 13 个交互实验）

覆盖全部 27 个正式技能 + 9 个 Beta 技能 + 4 个冻结技能 + `PHASE-BOUNDARIES.md` + `SCOPE.md` / `.out-of-scope/`，总计 **100% 源码覆盖**。

| 位置 | 标题 | 覆盖核心文件 / 技能 | 交互实验 |
|---|---|---|---|
| **封面 + 序章** | 5 分钟看懂 `mattpocock/skills` 全景 | `README.md`, `CLAUDE.md`, `GLOSSARY.md`, `ask-matt` | **Lab 00 · `/ask-matt` 技能分诊台**：6 类场景实时路由 |
| **第 01 章** | 先拷问，再写码：决策树前沿与无情追问 | `grilling`, `grill-me`, `wait-what`, `to-questionnaire` | **Lab 01 · 决策树前沿拷问模拟器**：分轮推进 Frontier，区分事实与决策 |
| **第 02 章** | 统一语言与领域建模：治好 Agent 的啰嗦病 | `grill-with-docs`, `domain-modeling`, `GLOSSARY-FORMAT`, `ADR-FORMAT` | **Lab 02 · 统一语言压缩台 & ADR 三问法官** |
| **第 03 章** | 拨开战争迷雾：`/wayfinder`、调研与原型 | `wayfinder`, `research`, `prototype` (`LOGIC.md`/`UI.md`) | **Lab 03 · 战争迷雾 DAG 地图演练台** |
| **第 04 章** | 初始化、聪明区与五种阶段边界 | `setup-matt-pocock-skills`, `ask-matt`, `PHASE-BOUNDARIES.md`, `handoff` | **Lab 04 · 阶段边界五选一决策器 & 宿主配置器** |
| **第 05 章** | 规格与曳光弹切片：把大工程拆进单会话 | `to-spec`, `to-tickets` | **Lab 05 · 垂直切片 vs 水平切片 & Expand-Contract 演练台** |
| **第 06 章** | 严格 TDD 与前沿并行交付 | `tdd` (`tests`/`mocking`), `implement`, `implement-spec` | **Lab 06 · TDD 反模式质检台 & Task Graph 前沿调度器** |
| **第 07 章** | 架构深模块：为失忆的 Agent 修建好环境 | `codebase-design` (`DEEPENING`/`DESIGN-IT-TWICE`), `improve-codebase-architecture` | **Lab 07 · 深浅模块删除测试仪 & 四类依赖测试矩阵** |
| **第 08 章** | 双轴审查、实证 PR 与六阶段排障纪律 | `code-review`, `pr`, `diagnosing-bugs` | **Lab 08 · 双轴审查四象限 & 排障守门员** |
| **第 09 章** | 外部需求分诊状态机与人工 Bash 向导 | `triage` (`AGENT-BRIEF`/`OUT-OF-SCOPE`), `wizard` (`template.sh`) | **Lab 09 · Issue/PR 分诊状态机演练台** |
| **第 10 章** | 写给 Agent 读的文档与会话复盘进化 | `writing-for-agents` (`SKILL-MECHANICS`), `retro` | **Lab 10 · 引导词重构与 Skill 负载瘦身台** |
| **第 11 章** | 别把学习外包出去：`/teach` 的认知科学 | `teach`（4 份 FORMAT 模板） | **Lab 11 · 流畅度 vs 存储强度实验室 & 题干防暗示审计** |
| **第 12 章** | 实验室前瞻与仓库克制哲学 | `in-progress/*` (9 Beta), `misc/*` (4 Frozen), `SCOPE.md`, `.out-of-scope/*` | **Lab 12 · 软件工厂三道刹车模拟器 & 范围守门员** |

---

## 3. 常驻视图与阅读体验保障

1. **双深度模式**：每章顶部支持「精读模式 / 30 秒速览」一键切换 + 默认可见的 **30 秒行动卡**（什么时候用 / 3 条硬规则 / 可复制提示词 / 关联技能）。
2. **多文件 Tab 原文抽屉**：宽屏右侧固定展示本章关联的原始 `SKILL.md` 与子文档（保留行号、滚动同步高亮、可暂停跟随、`Cmd+K` 跳转锁定文件）；窄屏用原生 `<dialog closedby="any">` 模态查看。
3. **`Cmd+K` 五维全景速查图谱**：按「工作流场景 / 27 正式技能 / 9 Beta + 4 Frozen / 核心工程概念与引导词 / 经典著作出处」瞬间检索直达。
4. **内联术语弹层 + 本地进度/笔记/间隔复习**：`localStorage` 独立 key `grillme-book-v1`，支持 1/3/7/14 天间隔复习与 Markdown 笔记导出。
5. **零依赖离线单文件导出**：`npm run export` 生成 `output/追问之艺.html`，字体、插图、徽标与 40 个技能源码全部内联。
