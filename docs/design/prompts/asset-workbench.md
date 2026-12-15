# 工作台背景与工具条：素材生成记录

使用内置 `image_gen.imagegen`。原始生成图保留，未修改原图。所有图片均在生成前后通过 `view_image` 查看。

## 交付文件与组装坐标

- 背景：`assets/backgrounds/workbench.png`，1586 × 992，RGB。
- 背景切割垫色域边界：`[29, 90, 1557, 914]`，右、下边界不包含在矩形内；归一化为 `[0.018285, 0.090726, 0.981715, 0.921371]`。
- 工具条：`assets/objects/desk-tools.png`，2172 × 724，RGBA，alpha 范围 0–255。
- 工具条有效 alpha > 10 边界：`[22, 323, 2154, 395]`；alpha > 128 边界：`[25, 324, 2149, 390]`。
- 工具条上下保留了生成工具产生的透明留白。可用 CSS `object-fit: cover; object-position: 50% 49.5%` 放入约 1240 × 42 的槽位，或由独立工具层按此 alpha 边界定位。无需将黑色预览底当作实际背景；文件具有真实透明度。
- 背景初稿的纵坐标有重复数字，已通过第二次生成修正。最终稿纵向标注 0、5、10、15、20、25、30，底部 0–60。细网格局部有轻微生成纹理波动。

## 背景初稿

参数：`transparent_background: false`。

输入参考：

`/Users/lipeilin/.codex/generated_images/01a27426-2b4e-7873-9e1d-f758a40aaaef/exec-799ace99-b5a6-431c-b825-b4623678a170.png`

原始输出：

`/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-0b3db640-f82d-4f2e-a510-beb9095695a5.png`

完整提示词：

```text
Use case: ui-mockup asset, clean background extraction/recreation.
Create ONE high-resolution full-viewport 16:10 1440x900 raster background asset for a flat skeuomorphic vintage model-making desktop HTML app. The reference is the approved complete UI, but your deliverable is ONLY its bottom two physical layers: the pale desaturated oak table and one medium green cutting mat. REMOVE absolutely every foreground object and all UI: no printer, no folders, no photographs, no knife, no ruler, no navigation, no wordmark, no heading, no instructions, no buttons, no caption, no icons, no counters, no shadows of removed objects. The mat itself's tiny printed measurement numbers and angle guides ARE the only permitted text, since intrinsic printed markings.

Precise layout for target 1440x900: light pale oat oak desk full bleed, subtle tiny horizontal wood grain, approximate #E6DCCB. One clean axis-aligned rectangular green mat from x28,y78 to x1412,y850, all four edges visible. Near-square tiny 3px rounded corners. A thin subtle dark green vinyl edge and tiny contactshadow separate it from wood; no strong 3D extrusions.
Mat diffuse main color medium gray-green eucalyptus #678874; small natural vinyl variations around #64816F and #6D8B77. The approved reference's balance matters: not dark forest green, not pale olive, not mint/turquoise.
Precise square grid: 22px small squares at target1440; thin crisp warm-white minor grid lines around45% opacity, every fifth line slightly stronger around65%. Grid visible across blank surface, softly luminous ivory rather than harsh white, no blur. Major lines not too thick.
Narrow fine ruler ticks and small coherent numbers along left and bottom borders. Left bottom origin0, bottom numbers0,5,10..60; vertical up left0,5,10..30. Tiny30/45/60degree diagonal guide in lower-left corner. White/cream printing. No extra commercial logos.
Mat surface smooth matte self-healing vinyl, fine nearly invisible micrograin, very light use but clean. No large scratches, no dark grunge, no stains, no excessive noise, no scratches of missing tools or shadows where objects were.
Perfectly FLAT ORTHOGRAPHIC VIEW: no camera perspective, no horizon, no receding edges. Rectangle edges parallel to image borders. Soft diffuse even neutral daylight across whole scene, no vignette.
Do not generate the whole UI again. This asset must be an empty, usable workbench background so real HTML UI and transparent object images can be layered over it. Reproduce the reference's approved wood and medium-green palette without any foreground content.
```

## 背景最终稿：宽屏与刻度修正

参数：`transparent_background: false`。

输入参考为背景初稿：

`/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-0b3db640-f82d-4f2e-a510-beb9095695a5.png`

原始输出（复制为正式背景）：

`/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-72e39b12-541f-46fd-bf29-5bc5cdc98e56.png`

完整提示词：

```text
Refine this background image with two targeted corrections and absolutely no foreground objects. Deliver ONE exact widescreen landscape 16:10 canvas, target1440pixels wide by900pixels high. The supplied image is too tall; make the canvas distinctly wider and shallower. Preserve the same medium muted model-making green vinyl mat color, crisp warm-white fine square grid, and desaturated light oat oak wood. All content flat orthographic with rectangular screen-parallel edges.

Canvas1440x900. Place green cuttingmat outer edge x28,y78 to1412,y850. The visible wood margin above the mat is78px and below50px, sides28px. Mat width1384height772. Mat corners tiny3px radius; clean thin vinyl edge and very soft contactshadow. No perspective, no vignette.
Fine square grid exactly22px per square, major lines every5squares, precise fine white minorlines with45%opacity, major65%. Green approx#678874, no darkforest or paleolive.
Printed scale should be COHERENT and avoid duplicates: vertical left scale starts0 atbottom, progresses5,10,15,20,25,30 going upward, each number ONCE at equal spacing. Do not print a second5. Bottom scale0,5,10,15,...60 once. Tiny30/45/60degree angle guide in lower-left. No other text or logos. Tiny measurement numbers can be subtle.
NO ruler, knife, printer, folder, photos, buttons, text labels, navigation, wordmark, instructions or any foreground objects; only green griddedmat atop wood desk. Keep clean refined vintage material, no prominent wear, no new props. Horizontal widescreen16:10 is mandatory.
```

## 工具条

参数：`transparent_background: true`。

输入参考：`docs/approved-concept.png`，即已确认的中明度绿色版本。

完整本机参考路径：

`/Users/lipeilin/Desktop/个人Skill开发/photo2model-demo/docs/approved-concept.png`

原始输出：

`/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-018b8459-3c58-4418-a0c2-2fca09069f94.png`

完整提示词：

```text
Use case: product-mockup supporting transparent UI sprite. Generate ONLY TWO REALISTIC FLAT TOOLS as a single very shallow horizontal strip on a truly TRANSPARENT alpha background. Target canvas approximately1240pixels wide and64pixels high, extremely wide and shallow. No desk, no cutting mat, no photos, no machine, no words or logo, no paper, no extra objects.

Reference role: the approved desktop concept contains a thin horizontal silver steel30cm ruler at its upper left and a thin silver craft knife at its upper right. Extract/recreate their style and placement alone.

Composition: both tools perfectly horizontal, flat top-down orthographic, centered vertically in the SAME shallow strip. The left steel ruler occupies x5 to835, approximately830px long by40px tall, very thin metal thickness, ruler's top and bottom edges exactly straight parallel; tiny realistic fine black metric scale ticks and small coherent measurements permitted, no brand or text except small scale numerals. One small round hanging hole near the ruler's right end. Ruler fine brushed warm silver steel with subtle soft highlights, no dramatic reflection or heavy wear.
A large fully transparent gap from aboutx845 to975 separates tools. At right a slim precision craft knife occupiesx980 to1235, about255px long, gripdiameter17px. Blade points LEFT, straight silver cylindrical handle extends right, diamond knurled grip near blade, fine machined metal highlights. Knife's complete blade tip and handle end fully in canvas.
Tiny soft contactshade immediately below each tool may exist, keep alpha transparent elsewhere. No perspective, no foreshortening, no tilt in any axis, no receding surfaces. Not crossed or diagonal. Refined clean vintage real metal matching warm cream/green workbench source. Keep generous transparent gap but very little transparent padding above or below. Foreground tools only, transparent strip.
```

## 再生成时的边界

提示词中的目标尺寸不等于工具返回尺寸，应读取实际 PNG 尺寸与透明边界后再组装。素材是静态拟物层；应用文字、动态数量、参数与交互不应烧入这些图片。不要将素材生成成功等同于 HTML 的视觉或交互验证通过。
