# 原照档案袋 v2 · 闭合平铺素材

日期：2026-12-15（Asia/Shanghai）。

- 输出：`assets/objects/source-envelope-v2.png`。
- 生成原图：`/Users/lipeilin/.codex/generated_images/01a27456-c207-7392-a3b3-83c17a76b5c5/exec-7a5981e8-547d-4a8c-9328-80eedb2a1e51.png`，保留未修改。
- 方法：内置 ImageGen，`transparent_background: true`；全新单件素材，一次生成，无修复、无像素编辑。
- 原始 PNG：1122 × 1402，RGBA 8-bit，3,321,675 bytes。画布宽高比约 1:1.25，主体为完整闭合的正上方平铺牛皮纸袋。
- 上下文检查：生成前查看 `docs/qa/desktop-final.jpg`，理解页面现有灰绿切割垫、复古纸品与左侧约 320px 的落位；此截图未传给生成工具，避免沿用旧照片夹的竖起背板形态。此次生成没有输入参考图，外观要求在下方完整提示词中解析。

## Alpha 检查

边界使用 `[left, top, right, bottom]`，右／下边界为 exclusive，测量直接读取 PNG 并还原过滤行，没有修改图像。

| 条件 | 像素边界 |
| --- | --- |
| alpha > 0 | [0, 21, 1090, 1360] |
| alpha > 15 | [46, 62, 1079, 1346] |
| alpha > 127 | [46, 62, 1076, 1339] |
| alpha > 250 | [48, 63, 1075, 1338] |

存在真实 alpha 通道，225,585 个像素完全透明。最左侧有极低 alpha 像素使非零边界触及 x=0，主体及通常可见边缘以 alpha > 15 / 127 的范围为准。低 alpha 轮廓和右下柔影需以目标底色合成后的浏览器观感为准；这里未改代码或做浏览器验收。

## 空标签定位

以下均为相对于整张 1122 × 1402 PNG 的归一化坐标，由可见标签边缘估读，供 HTML 叠字起点使用：

- 标签外缘约 x `0.150–0.842`，y `0.654–0.822`。
- 建议文字安全区约 x `0.185–0.805`，y `0.686–0.789`。
- 标签中心约 `(0.496, 0.738)`。
- 标签在下半部，与两枚纸扣和绕绳分离。空白，无烘焙文字、图标或数字。叠字时应以实际显示和目标字号做最后对齐，避免覆盖标签边缘高光。

## 检查与可用边界

- 一件完整闭合纸袋；无照片、无外露内页、无竖起背板、无等距侧墙。
- 正上方平铺，外轮廓基本平行；少量纸层厚度以接缝、短接触阴影和窄边高光表达。
- 上部折叠封口襟片、两枚圆形纸扣及细棉绳八字绕线齐全。中央紧固点为小型金属铆钉，纸扣主体仍是牛皮纸。
- 纸纤维、压痕折线、襟片接触暗部与棉绳纤维可辨，整体暖焦糖色，边缘只有轻微使用痕迹，无重污渍或破损。
- 图像只是可复用物件素材，未改代码、浏览器、Git 或其他已有素材；阴影与文字落位仍由应用方验收。

## 完整实际生成提示词

```text
Use case: product-mockup.
Asset type: one isolated transparent-background photorealistic raster UI prop for a refined retro photographic miniature workbench, to be displayed approximately 320 pixels wide.
Primary request: create exactly ONE completely CLOSED vintage kraft-paper archive envelope for storing old photographs, lying perfectly FLAT and seen from STRICT DIRECTLY OVERHEAD ORTHOGRAPHIC FLAT LAY. Real archival object product photography / meticulous high-resolution object scan, not illustration.

Composition and object:
The closed envelope is portrait, physical width-to-height about 1:1.25, centered and upright with parallel left/right edges and horizontal top/bottom edges, almost fills the canvas at approximately 90% of canvas height with clear transparent margins all around. The outline is a clean closed paper envelope with gently softened corners, NOT a standing file holder, NOT an open folder, NOT a wallet with a tall rear panel. Show ONLY its upper/back closure surface viewed from directly above; no upright panel, no open mouth, no protruding photo, no interior, no perspective box sidewalls, no isometric thickness or camera tilt. It lies on the same flat plane as a desktop.

Materials and closure:
Warm caramel-tan genuine finely fibrous kraft paper, tactility from fine paper grain, subtle natural mottling and compression, delicate folded creases and realistic layered paper edges. A neatly folded sealing flap overlaps the envelope's body across the upper portion. Exactly TWO small flat round kraft-paper button discs with small central fastening rivets, arranged vertically along the envelope's center line: one on the folded flap and one on the body below the flap. A fine off-white cotton string wraps around BOTH paper buttons in a neat functional FIGURE EIGHT, visibly holding the envelope closed. A small restrained loose string tail is fine but stays within the envelope outline. Paper buttons are paper, not shiny brass knobs. The closure shows refined compressed contact-shadow where string, discs and folded flap touch.
Leave a single clean, EMPTY pale warm-cream long horizontal rectangular paper label in the LOWER HALF below the string closure. Label aspect ratio roughly 3.5:1, width about 66 percent of envelope body, height about 15 percent of body. It has subtly rounded paper corners and a thin believable raised paper edge. Entire label stays clear of the two buttons and string and has generous empty writing area. Absolutely NO WORDS, NO LETTERS, NO NUMBERS, NO SYMBOLS, NO STAMPS, NO LOGO anywhere, including the label.

Lighting and quality:
Soft broad window light from upper left. Thin gently brighter upper-left edge, fine folded paper-layer thickness visible only as subtle top-down edge detail, plausible dark contact line under the sealing flap and paper discs. A soft SHORT translucent cast/contact shadow falls just a little toward lower right and remains fully inside canvas. Preserve a REAL transparent alpha background outside object and its soft shadow; do not draw a desk, cutting mat, colored backdrop or fake checkerboard. Tasteful physically realistic aged paper, only very restrained clean use wear at a few edges; no heavy grunge, large stains, burnt edges, tears, crushed wrinkles or yellow blotches.
High quality tactile photorealism, macro paper and cotton fibers that remain useful after scaling to 320px, realistic material variation and soft photographic transitions. Not a flat vector, cartoon, painted illustration, 3D game icon, plastic render or flat solid-color shape.
Output ONE standalone closed envelope, no other props, no hands, no photos, no tools, no watermark, no frame, no border, no screen or interface.
```

