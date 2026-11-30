# `mattpocock/skills` 源码深度分析报告

- **目标仓库**：`https://github.com/mattpocock/skills`（Skills For Real Engineers）
- **固定快照版本**：`v1.3.2` · commit `adadb05629fd2a12717e1db6b4aa698116b6c3c9`（2026-11-30）
- **本地快照路径**：`sources/mattpocock-skills/`
- **许可证**：MIT License

---

## 一、仓库整体结构与体量

`mattpocock/skills` 采用**按稳定性分桶（Bucket） + 按调用方分轴（User-invoked vs Model-invoked）**的二维架构，全库共收录 **40 个 Skill**（27 个正式发布 + 9 个实验测试 + 4 个冻结工具），并自带 27 篇人类可读文档（`docs/`）、8 篇拒绝边界记录（`.out-of-scope/`）、2 篇架构决策记录（`.agents/adr/`）以及项目自身的 `GLOSSARY.md` 和 `SCOPE.md`（自身就是这套方法论的“吃自己狗粮”示范）。

| 分桶目录 | 数量 | 是否进入官方插件 | 是否配人类文档 | 定位 |
|---|---:|---|---|---|
| `skills/engineering/` | 20 | 是（11 User + 9 Model） | 是（`docs/engineering/*.md`） | 日常编码工程主力工作流 |
| `skills/productivity/` | 7 | 是（5 User + 2 Model） | 是（`docs/productivity/*.md`） | 跨领域思考、沟通、教学与写给 Agent 的文档规范 |
| `skills/in-progress/` | 9 | 否（需 `skills.sh` 单独安装） | 否 | 公开 Beta 实验区（软件工厂、幕僚长、写作三件套、文档标准等） |
| `skills/misc/` | 4 | 否（永久冻结，不接受 Issue） | 否 | 历史保留工具（Git 护栏、Shoehorn 迁移、练习脚手架、Pre-commit） |

---

## 二、核心设计轴：User-invoked vs Model-invoked

全库最精巧的工程约束之一写在 `README.md`、`CLAUDE.md` 和 `writing-for-agents/SKILL-MECHANICS.md` 中：

- **User-invoked（16 个正式技能）**：在 frontmatter 中设置 `disable-model-invocation: true`（及 `agents/openai.yaml` 的 `allow_implicit_invocation: false`）。职责是**编排流程**。它们不占用模型每轮的上下文负载（Zero context load），但需要人类记住名字（或通过 `/ask-matt` 路由器查询）。**一个 User-invoked 技能可以调用 Model-invoked 技能，但绝不能调用另一个 User-invoked 技能。**
- **Model-invoked（11 个正式技能）**：保留模型可读的 `description` 触发器，既能由用户手动输入，也能被 Agent 自动触发，还能作为**可复用原语或共享词汇层**被其他技能调用（例如 `grill-me` 只调用 `grilling`，`grill-with-docs` 同时调用 `grilling` + `domain-modeling`）。

---

## 三、全量 40 个技能清单与调用关系

### 3.1 `skills/engineering/`（20 个正式工程技能）

**User-invoked（11 个）**
1. `ask-matt`（含 `PHASE-BOUNDARIES.md`）：全库唯一路由器，覆盖主流程、三条入口支线、健康巡检、独立工具与五选一阶段边界决策树。
2. `setup-matt-pocock-skills`（含 `issue-tracker-github/gitlab/local.md`、`triage-labels.md`、`domain.md`）：每仓库运行一次的交互初始化脚手架。
3. `grill-with-docs`：组合调用 `grilling` + `domain-modeling`，边拷问边实时维护 `GLOSSARY.md` 和 `docs/adr/`。
4. `wayfinder`：处理单会话装不下的大型迷雾工程；在 Issue Tracker 上构建 `wayfinder:map` 决策图与 `research`/`prototype`/`grilling`/`task` 四类决策工单，只产出决策不写代码。
5. `triage`（含 `AGENT-BRIEF.md`、`OUT-OF-SCOPE.md`）：外部 Issue/PR 2 类别 × 5 状态机分诊流程，内建查重、拒稿知识库检索与复现核实。
6. `improve-codebase-architecture`（含 `HTML-REPORT.md`）：先看 `git log` 变更热点（YAGNI），扫描浅模块并输出临时目录独立 HTML 可视化报告，再就选中候选展开拷问。
7. `to-spec`：不做采访，直接综合已有讨论，先锁定最少/最高的测试接缝（Seam），产出不含易过期路径的规格文档并标 `ready-for-agent`。
8. `to-tickets`：把规格拆为垂直切片曳光弹工单（Tracer-bullet tickets）与阻塞边 DAG；对大范围机械重构特设 Expand-Contract 例外规则。
9. `implement`：按工单逐个执行，在约定接缝跑 `/tdd`，结束前跑 `/code-review` 并提交。
10. `implement-spec`：在单条集成枝上将工单当作任务图（Task Graph），为前沿（Frontier）就绪工单并发拉起独立 Worktree 的新鲜实现子 Agent，合并后统一做 `/code-review`。
11. `retro`：强制先加载 `writing-for-agents`，回顾会话日志并按严重度提出**环境改进建议**（导航指针、自动检查、审查规范、精简 `AGENTS.md`、工具效率、无用指令、信息通道）。

**Model-invoked（9 个）**
12. `prototype`（含 `LOGIC.md`、`UI.md`）：一次性代码验证一个设计问题——逻辑用单页交互 HTML，UI 用单路由多变体切换；验证完把原型存到 `prototype/<name>` 分支留作一手信源。
13. `diagnosing-bugs`：六阶段排障纪律（强制先建秒级必红反馈回路 → 复现与最小化 → 3–5 个可证伪假设 → 单变量带标签插桩 → 正确接缝写回归测试 → 清理）。
14. `research`：后台新鲜子 Agent 查阅一手信源（官方文档/源码/规范），输出带引用的单篇 Markdown。
15. `tdd`（含 `tests.md`、`mocking.md`）：先确认测试接缝再写红灯测试，禁止实现耦合测试、同义反复测试与水平批量写测试；只在系统边界 Mock；重构不放在红绿循环中而交由审查阶段。
16. `domain-modeling`（含 `GLOSSARY-FORMAT.md`、`ADR-FORMAT.md`）：主动挑战冲突术语、精炼模糊词、用边缘场景压测、与源码交叉验证；`GLOSSARY.md` 严禁写实现细节；ADR 需同时满足难逆转/无上下文会困惑/真实权衡三条。
17. `codebase-design`（含 `DEEPENING.md`、`DESIGN-IT-TWICE.md`）：深模块共享词汇表（Module/Interface/Implementation/Depth/Seam/Adapter/Leverage/Locality）、删除测试、四类依赖测试策略及并行“设计两次”子 Agent 模式。
18. `code-review`：固定基点三点 Diff，平行拉起两个独立上下文子 Agent——**Standards 轴（仓库规范 + Fowler 12 坏味道基线）** 与 **Spec 轴（需求覆盖与范围蔓延）**，结果严禁合并重排。
19. `pr`（致谢 Dex Horthy `show-me`）：最小视觉摘要（伪代码/调用树/组件树/文件树/Mermaid/Diff）+ 变更前后实证（截图 S 级 / 执行输出 A 级）+ 单向/双向门与爆炸半径。
20. `wizard`（含 `template.sh`）：为只能由人类完成的外部操作（密钥、后台点击、一次性切换）生成交互式 Bash 向导脚本，复用固定脚本库。

### 3.2 `skills/productivity/`（7 个正式效率技能）

**User-invoked（5 个）**
21. `grill-me`：无状态拷问入口，7 行封装直接调用 `grilling`。
22. `handoff`：把会话压缩为便携交接文档写入 `$TMPDIR`（非仓库目录），附推荐技能，不复写已有文件，敏感信息脱敏。
23. `teach`（含 4 份 `*-FORMAT.md`）：基于认知科学（流畅度 vs 存储强度、必要难度、ZPD）的多会话教学工作区，产出可复用组件与单页 HTML 课程。
24. `to-questionnaire`：反向拷问——针对发送对象与目标缺口生成异步或会议调研问卷。
25. `wait-what`：7 行纠偏器，要求 Agent 用 ASD-STE100 简明技术英语结合 `GLOSSARY.md` 重新解释没听懂的上一条消息。

**Model-invoked（2 个）**
26. `grilling`：全库最核心的采访原语——构建决策树、按前沿（Frontier）分轮提问、每题附推荐答案且措辞支持“yes”直选、事实由新鲜子 Agent 查证不问用户。
27. `writing-for-agents`（含 `SKILL-MECHANICS.md`）：写给 Agent 读的文档的元圣经（Context Pointers、两类负载、三层信息层级与渐进披露、完成条件的清晰度与要求度、引导词与否定反模式、修剪沉积物与无用指令）。

### 3.3 `skills/in-progress/`（9 个 Beta 技能）与 `skills/misc/`（4 个冻结技能）

- **Beta（9 个）**：`software-factory`（含 5 份槽位调研文档，定义软件工厂词汇与三道刹车）、`chief-of-staff`（后台子 Agent 委派 + 只记录带日期与 commit 历史的 Wiki 记忆系统）、`perfect-docs`（含 6 份子文档，库文档站终态规范）、`loop-me`（多会话持续拷问工作流规格）、`claude-handoff`（`claude --bg` 后台接力）、`setup-ts-deep-modules`（`dependency-cruiser` 强制深模块边界）、`writing-fragments` / `writing-shape` / `writing-beats`（三段式写作技能组）。
- **Misc 冻结（4 个）**：`git-guardrails-claude-code`、`migrate-to-shoehorn`、`scaffold-exercises`、`setup-pre-commit`。

---

## 四、跨宿主分发与外部依赖

- **受管自动更新通道**：Claude Code 通过 `claude-plugins-official` 官方市场安装；Codex 与 GitHub Copilot/VS Code 通过本仓库 `.claude-plugin/marketplace.json` 安装（仅打包 27 个正式技能，详见 ADR 0002）。
- **通用可编辑安装**：`npx skills@latest add mattpocock/skills -a <agent>`（支持 Cursor / OpenCode / Devin / Windsurf / Amp / Pi 等）或 Gemini CLI `gemini skills install`。
- **外部 CLI 依赖**：GitHub 追踪器依赖 `gh` CLI；GitLab 追踪器依赖 `glab` CLI；Local Markdown 追踪器零外部依赖（`.scratch/<feature>/`）。
- **与内置命令冲突处理**：明确写入 `.out-of-scope/harness-name-collisions.md`——永不为迎合宿主改名，用户可通过命名空间 `/mattpocock-skills:code-review` 显式调用。
