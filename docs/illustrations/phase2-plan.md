# 《拷问之书》第二期剩余插图计划（6 张 · 待生图配额恢复）

> 第一期已成功生成、人工目检通过并接入线上与离线单文件版 **7 张**插图（覆盖序章 + 第 01–06 章完整一、二两篇）：
> `00-skills-panorama.jpg`、`01-grilling-frontier.jpg`（锚定样图）、`02-ubiquitous-language.jpg`、`03-wayfinder-fog.jpg`、`04-smart-zone-boundaries.jpg`、`05-tracer-bullets.jpg`、`06-tdd-and-frontier.jpg`。
>
> 在生成第 07 张时，生图模型返回 `HTTP 429 RESOURCE_EXHAUSTED`（提示配额将于约 **4 小时 38 分钟后**恢复）。遵循 `mow-repo2ebook` 配额守则，已立即停止重试，并移除了第 07–12 章未生成图片的占位引用，确保当前全书零裂图。待配额恢复后，使用双参考图（`docs/illustrations/references/ref-matt-pocock.jpg` + `docs/illustrations/references/style-anchor.jpg`）按单张顺序补齐以下 6 张并重新执行 `npm run export` 即可。

| 编号 | 章节 | 目标文件名 | 状态 | 画面主标题与核心标注 |
|---|---|---|---|---|
| **07** | 第 07 章（`ch07-deep-modules`） | `public/illustrations/07-deep-modules.jpg` | 待配额恢复 | 标题：`深模块：为失忆 Agent 修好环境`；左：`✗ 浅模块迷宫` / `接口碎 · 易迷路`；右：`✓ 深模块` / `小接口 · 高杠杆 · 局部性` |
| **08** | 第 08 章（`ch08-review-pr-debug`） | `public/illustrations/08-review-and-debug.jpg` | 待配额恢复 | 标题：`双轴审查与六阶段排障`；左：`规范轴` / `规格轴` / `平行独立`；右：`先造必红回路` / `最小化 → 假设 → 回归` |
| **09** | 第 09 章（`ch09-triage-wizard`） | `public/illustrations/09-triage-and-wizard.jpg` | 待配额恢复 | 标题：`外部需求分诊与人工向导`；左：`查重 · 拒稿库 · 复现` / `五态分诊机`；右：`/wizard 人工向导` / `密钥 · 外部后台` |
| **10** | 第 10 章（`ch10-writing-retro`） | `public/illustrations/10-writing-for-agents.jpg` | 待配额恢复 | 标题：`写给 Agent 读的文档与复盘`；左：`上下文负载 vs 认知负载`；中：`引导词激活先验` / `✗ 别想大象`；右：`/retro 改环境` |
| **11** | 第 11 章（`ch11-teach-cognition`） | `public/illustrations/11-teach-storage.jpg` | 待配额恢复 | 标题：`/teach 认知科学与存储强度`；左：`流畅度幻觉`；右：`检索 · 间隔 · 交错` / `真正存储强度` |
| **12** | 第 12 章（`ch12-beta-governance`） | `public/illustrations/12-software-factory.jpg` | 待配额恢复 | 标题：`软件工厂刹车与克制哲学`；三闸：`自动检查` / `自动审查` / `人工把关`；警示：`无刹车 = 垃圾大炮` |
