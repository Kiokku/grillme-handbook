---
name: 追问之艺 · mattpocock/skills 交互式读本
description: 温暖精密的英式工程蓝图工作室（继承感知之书与后厨之艺的静谧阅读骨架，融合 Matt Pocock 蓝图钴蓝与漫画明黄语汇）
colors:
  primary: "oklch(.44 .135 248)"
  primary-hover: "oklch(.38 .135 248)"
  amber: "oklch(.74 .155 82)"
  bg: "oklch(.987 .006 95)"
  panel: "oklch(.964 .010 92)"
  panel-warm: "oklch(.958 .018 88)"
  ink: "oklch(.22 .016 250)"
  muted: "oklch(.47 .018 250)"
  line: "oklch(.885 .014 92)"
  nav-active: "oklch(.925 .028 248)"
  success: "oklch(.42 .110 155)"
  warn: "oklch(.54 .130 72)"
  error: "oklch(.48 .155 26)"
typography:
  display:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "clamp(38px, 4.3vw, 60px)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-.025em"
  headline:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.38
    letterSpacing: "-.02em"
  title:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "23px"
    lineHeight: 1.55
  body:
    fontFamily: "Manrope, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "15px"
    lineHeight: 1.95
  code:
    fontFamily: "'SFMono-Regular', ui-monospace, Consolas, monospace"
    fontSize: ".83em"
---

# Design System: 追问之艺 · mattpocock/skills 交互式读本

## Creative North Star
**"英式工程蓝图工作室（Warm Atelier & Blueprint Desk）"** —— 在《感知之书》的冷调动效实验室与《后厨之艺》的焦糖红薯暖调后厨之外，为 Matt Pocock 的工程纪律找到专属气质：**象牙绘图纸暖白底色 + 牛津深蓝图主色 + 漫画惊叹明黄点缀**。色彩直接呼应用户提供的 Matt Pocock 卡通参考图（天蓝背景与三道明黄惊叹射线），同时保持全天候长文阅读的温润与高对比度（正文与主色对比度均 ≥ 5.5:1）。

## Color Tokens (OKLCH)
- **绘图纸暖白 (`--bg`)**：`oklch(.987 .006 95)`，护眼主阅读画布，与系列插图的暖象牙纸底无缝衔接。
- **亚麻石暖灰 (`--panel`)**：`oklch(.964 .010 92)`，左侧导航栏、顶部元信息条与右侧原文抽屉底色。
- **羊皮草图暖底 (`--panel-warm`)**：`oklch(.958 .018 88)`，交互推演室、30 秒行动卡与回忆自测框。
- **牛津蓝图钴蓝 (`--primary`)**：`oklch(.44 .135 248)`，主操作按钮、激活态、路径连线与核心徽章。
- **漫画惊叹明黄 (`--amber`)**：`oklch(.74 .155 82)`，提示标记、前沿节点与作者思考火花点缀（文字场景仅作深色背景或边框/装饰，绝不用亮黄字写浅底以防对比度不达标）。
- **深墨蓝灰 (`--ink`) & 次级墨灰 (`--muted`)**：正文与注释层级。
- **语义三色**：通过绿 (`--success`)、迷雾/警示琥珀 (`--warn`)、反模式砖红 (`--error`)——任何状态必须同时配有文字标签与清晰边框/符号，不单靠颜色传递信息。

## Structural & Accessibility Guarantees
1. **原生 `<dialog closedby="any">`** 用于 `Cmd+K` 速查图谱、窄屏原文查看器与插图全屏灯箱，`display: flex` 仅写在 `dialog[open]`。
2. **所有正文内联链接强制下划线**，确保通过 Axe `link-in-text-block` 规则。
3. **320px / 390px / 1440px 全视口零横向溢出**：正文 `overflow-wrap: anywhere`，代码块与预格式化块局部横向滚动或合理断行。
4. **Banner 插图规范**：每章插图位于 `<header>` 最顶部，不设图眉（kicker），不放可见放大按钮，整张图可点击/键盘聚焦打开原生灯箱，保留清晰 `alt` 与一行图注。
