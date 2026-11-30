# 《拷问之书》专属插图与信息图风格圣经（STYLE-BIBLE v1 · 基于 Matt Pocock 卡通形象参考图）

> 基于用户提供的 Matt Pocock 卡通参考图（`docs/illustrations/references/ref-matt-pocock.jpg`），沿用 `pstackbook` 验证成功的「参考图锚定 + 风格圣经 + 分文件 Prompt」工作流定稿。

---

## 1. 全局配置

```yaml
project: 拷问之书 · mattpocock/skills 交互式读本
language: zh-CN
aspect_ratio: 16:9
resolution: high (16:9 comic-ink & editorial watercolor drafting infographic)
output_dir: public/illustrations/
prompt_dir: docs/illustrations/prompts/
references:
  - ref_01: docs/illustrations/references/ref-matt-pocock.jpg      # 用户提供的 Matt Pocock 卡通形象参考图（光头、黑框眼镜、微须、黑衬衫、黄色惊叹射线）
  - style_anchor: docs/illustrations/references/style-anchor.jpg   # 01 号样图目检通过后锁定，后续批量生图双图直投
```

---

## 2. 5 个核心视觉锚点

1. **主角形象锚点（Matt Pocock 卡通工程师形象 — 严格忠实于 `ref-matt-pocock.jpg`）**：
   - Q 版温暖漫画风男性工程师：圆润光头、两侧带极淡的浅灰褐短发茬、下巴带几笔轻巧的淡短须（subtle light stubble）、**粗黑方框眼镜（thick black rectangular glasses）**、弯眼大笑或专注思考的友善神情、身穿**利落的黑色翻领长袖衬衫（crisp black collared button-down shirt，袖口可微卷）**。
   - **标志性漫画动效彩蛋**：当他抛出犀利问题、点破本质或给出洞察时，头顶常带**三道明黄色手绘惊叹射线（three bright yellow comic emphasis rays）**——直接呼应原截图里的视觉基因！
2. **Agent 配角锚点（蓝图小助手精灵 · Blueprint Bot Sprites）**：
   - 统一画成**圆润可爱的象牙白+天蓝色小机器人/精灵（round ivory-and-sky-blue drafting sprites）**：光滑圆头、简洁灵动的深蓝豆豆眼、头顶一根小巧的铅笔尖或天蓝小天线、短小手臂。
   - 不同分工靠迷你道具区分：举问号剪贴板（`/grilling`）、抱词典书（`/domain-modeling`）、提探照灯与卷轴地图（`/wayfinder`）、举红绿测试牌（`/tdd`）、戴放大镜与标尺（`/code-review`）、推着装满工单的小车（`/implement-spec`）。
3. **工程工作室标志道具（Signature Motifs）**：
   - 摊开的蓝图图纸、经典精装书叠（象征《程序员修炼之道》《领域驱动设计》《软件设计哲学》）、木框白板与便利贴任务图（DAG）、黄铜圆规、红/绿测试指示灯、暖白陶瓷咖啡杯、手绘箭头与引导词气泡。
4. **媒介、笔触与纸面配色锚点（Editorial Comic Ink & Watercolor）**：
   - **利落手绘深墨色漫画钢笔线稿 + 柔和透明水彩/水粉平涂晕染**，落在**暖象牙绘图纸底色（`#FBF9F2`）**上，自然融入书页，不出现死板的黑边相框。
   - 配色体系与 `DESIGN.md` 严丝合缝：
     - 暖象牙绘图纸底色（高留白 ≥ 25%）
     - 牛津钴蓝 / 蓝图深蓝（主标题、架构模块、路径连线）
     - 清爽天蓝（局部呼应原图背景色块、小精灵点缀）
     - 漫画明黄 / 琥珀金（三道惊叹射线、前沿高亮节点、灯泡与关键标注）
     - 鼠尾草通过绿（TDD 绿灯、验证通过）与砖红（反模式、红灯测试、错误警示）
   - **防色号泄漏铁律**：严禁把任何 `#hex` 色号、色名、调色板色块图例画进图里。
5. **中文标题与信息图克制规范**：
   - 顶部或左上角配清爽醒目的**手绘编辑风简体中文大标题**，每张图拆成 2–4 个清晰阅读分区（左→右或上→下动线）。
   - 每处中文标签严格控制在 **2–8 个汉字**（允许少量真实斜杠命令如 `/grill-me`、`/wayfinder`、`/tdd`），严禁长段落文字、乱码伪字、社交平台水印或角标（绝不画原截图底部的黑条字幕或左上角星号图标！）。

---

## 3. 通用 System Prompt 模板

```markdown
Create a charming, crisp, hand-drawn comic-ink and soft watercolor editorial infographic illustration in 16:9 widescreen aspect ratio.

CHARACTER & STYLE CONSISTENCY:
- Main character (Matt Pocock): faithfully match the exact cute cartoon male engineer from the attached reference image (ref-matt-pocock.jpg) — friendly chibi proportions, smooth bald head with subtle light-grey shaved sides and tiny light chin stubble, thick black rectangular glasses, expressive warm smile or focused curious eyes, wearing a crisp black collared button-down shirt (sleeves neatly rolled when working). Include his signature three bright yellow comic emphasis rays near his head when asking a sharp question or revealing an insight. NEVER copy the black caption bar, speech bubble text "poteto", other person's hair on the right, or top-left icon from the reference photo.
- AI Agent helpers: adorable round ivory-white and sky-blue little drafting sprites with simple expressive dark-blue eyes, tiny stubby hands/feet, and role-specific mini props (clipboard, dictionary book, cartographer's lantern, red/green test paddles, magnifying glass, compass).
- Art medium: clean expressive dark-ink comic line art with gentle matte watercolor washes on a warm ivory drafting-paper background so the illustration blends seamlessly into a light editorial web book.
- Visual props: architectural blueprints, classic engineering hardcover books, clean DAG sticky-note boards, brass compasses, glowing green/red test lamps, and ceramic mugs.

COLOR HARMONY (rendering guidance ONLY — NEVER print hex codes, color names, or swatch legends anywhere in the image):
- Warm ivory drafting-paper canvas with at least 25% generous clean whitespace around titles and margins.
- Deep Oxford blueprint cobalt blue and crisp sky blue for structural elements, headings, and sprites.
- Bright comic mustard-yellow for emphasis rays, frontier highlights, and key callouts.
- Botanical green for passing tests/checks, muted brick red for anti-patterns or failing red tests.

CHINESE TYPOGRAPHY & CLARITY:
- Organize the visual narrative into 2 to 4 uncluttered, easy-to-scan zones with clear visual reading flow.
- All text MUST be super crisp, cleanly legible Simplified Chinese (plus exact short slash commands like /grill-me, /wayfinder, /tdd where specified) in neat hand-lettered editorial comic typography.
- Render ONLY the exact text labels explicitly specified in the scene prompt. Zero extra filler captions, zero gibberish text, zero watermarks, zero social-media banners.

NEGATIVE CONSTRAINTS:
- NO dark cyberpunk backgrounds, NO neon glows, NO photorealistic photography, NO glossy 3D CGI, NO dense paragraphs, NO garbled Chinese characters, NO hex color codes printed on the canvas, NO black video caption bars, NO "poteto" text.
```
