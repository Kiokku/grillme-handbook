# 拷问之书 · mattpocock/skills 交互式读本

在线阅读：[https://kiokku.github.io/grillme-handbook/](https://kiokku.github.io/grillme-handbook/)

一本面向工程师的中文交互电子书，结合本地 Cubby 收藏、Matt Pocock（`@mattpocockuk`）公开访谈与 AI Hero 文章，以及 [`mattpocock/skills`](https://github.com/mattpocock/skills) 固定源码快照（`v1.3.2` · commit `adadb05` · MIT），系统拆解从 `/grill-me` 到 `/wayfinder` 的 40 个技能与背后的经典软件工程基本功。独立中文教学整理与注解，非官方出版物。

## 内容概览

- **封面与序章**：`/ask-matt` 首屏技能分诊台（Lab 00）、Matt Pocock 背景、四大失败模式、User-invoked vs Model-invoked 双轴架构与三条阅读路线。
- **全书 4 篇 12 章完整精读 + 13 个交互实验**（支持「精读 / 30 秒速览」切换、术语首次出现内联弹层、多文件 Tab 固定源码对照抽屉、合书自测与 1/3/7/14 天间隔复习）：
  - **第一篇 · 先想清楚再动手**：01 先拷问，再写码 · 02 统一语言与领域建模 · 03 拨开战争迷雾
  - **第二篇 · 跨越聪明区交付**：04 初始化、聪明区与五种阶段边界 · 05 规格与曳光弹切片 · 06 严格 TDD 与前沿并行交付
  - **第三篇 · 质量、排障与常青**：07 架构深模块 · 08 双轴审查、实证 PR 与六阶段排障 · 09 外部需求分诊与人工向导
  - **第四篇 · 驯化你的 Agent 环境**：10 写给 Agent 读的文档与复盘进化 · 11 `/teach` 认知科学 · 12 实验室前瞻与仓库克制哲学
- **五维全景速查图谱（`Cmd+K`）**：覆盖全部 27 个正式插件技能、9 个 Beta（`in-progress/`）、4 个冻结工具（`misc/`）、6 类开发现场、12 个核心引导词与 7 本经典软件工程著作。
- **离线单文件导出**：`npm run export` 打包出零外部网络请求的 `output/拷问之书.html`，字体、图标、全套章节插图与全部源码快照全部内联。

## 本地运行与测试

- 安装依赖：`npm install`
- 开发预览：`npm run dev`
- 生产构建：`npm run build`
- 导出单文件离线版：`npm run export`（产物位于 `output/拷问之书.html`）
- 运行 Playwright 与 Axe 无障碍验证：`npm test`

## 规划与资料文档

- [`pstackbook` 制作流程复盘](docs/pstackbook-workflow-summary.md)
- [仓库深度分析](docs/repo-analysis.md)
- [背景资料与访谈语料库](docs/research-sources.md)
- [全书规划方案](docs/book-plan.md)
- [视觉设计系统](DESIGN.md)
- [插图风格圣经](docs/illustrations/STYLE-BIBLE.md)
- [去 AI 味润色记录](docs/chinese-edit-2026-11-30.md)
