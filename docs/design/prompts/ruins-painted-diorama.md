# 废墟照片：干净上色完成态 × 摄影棚地台

- 日期：2026-12-14（Asia/Shanghai）。
- 生成工具：内置 Image Gen；未调用 CLI/API，未做像素后处理。
- 项目文件：`assets/photos/ruins-painted-diorama.png`。
- 生成源文件：`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-ec44bf2d-a935-419d-805c-8557cc7b7832.png`。
- 制作状态：干净低饱和橄榄绿涂装，无主动旧化。
- 呈现形式：摄影棚地台场景。
- 本次首版采用，未进行修复。

## 输入角色

1. `assets/photos/ruins-original.png`：主体数量、姿态、损坏和原图相对视线方向的依据。
2. `assets/photos/ruins-bare-diorama.png`：本次编辑目标与共享布局参考，沿用完整地台、近景建筑片段、灯光与背景。
3. `assets/photos/ruins-weathered.png`：仅用于对比涂装色调，禁止复制其锈蚀、泥土、掉漆、文字和底座裁切。
4. 原图为黑白照片，橄榄绿是保守艺术配色，不表示已考证的历史颜色。

## 完整解析提示词

```text
Use case: style-transfer. Asset type: one Photo2Model demonstration photograph for a local HTML portfolio app. Output one landscape photograph at approximately 1.81:1, matching the original photograph and shared demo fixture.

INPUT IMAGE ROLES:
Image 1 ruins-original.png is the original historical photograph and the authority for retained subjects, geometry, source-supported damage, source-relative viewing height, pitch and viewing direction.
Image 2 ruins-bare-diorama.png is the edit target and accepted shared miniature layout reference: preserve its exactly one vehicle, compact colored ruined-building scenic base, complete visible thin dark plinth, studio surface, backdrop, lighting and framing. Change the vehicle's build state from bare plastic to clean painted model.
Image 3 ruins-weathered.png is a finish comparison only: its muted olive painted color helps establish a restrained palette, but do not copy any rust, chips, dirt, dust, pigments, stains, markings or its cropped base. It is not the geometry or camera authority.

Create a convincingly photographed handcrafted physical miniature of exactly one damaged tracked armored vehicle in compact brick-and-plaster ruins. No people, no second vehicle. Preserve the original's box-like turret and hull silhouette, prominent gun projecting toward viewer-left, open hatch, broad linked tracks and visible roadwheel structure, tilted posture on uneven rubble, visibly bent and torn front-left fender and irregular broken components. Keep compact ruined walls behind the vehicle and the dark damaged architectural opening on the right. Preserve the original-relative mildly elevated oblique front three-quarter direction, qualitative pitch and visible upper surfaces rather than inventing a reverse view. All physical subjects, ground and support must share one implied camera and horizon. Do not repair intrinsic dents, breaks, bent fenders or missing parts just because this finish is clean. Do not invent an exact historical identity, unit or readable lettering.

BUILD STATE — CLEAN PAINTED MODEL:
Render the selected vehicle as a precisely assembled physical scale model with completed base colors and detail painting, without operational wear. Apply thin, even layers of clean muted olive-green hobby paint over the hull, turret, cannon and fenders, preserving rivets, fine panel lines and neat part boundaries. The monochrome source does not establish historical color: use this olive as a conservative artistic demonstration palette, not a claim of historical accuracy. No camouflage. Permit only gentle paint modulation and restrained panel definition for legibility; no stains, fading, edge wear or exaggerated dark wash.

Use matte-to-soft-satin paint with restrained reflections and crisp details, without toy-like gloss. Keep the track links a clean dark iron-gray finish with subtly distinct metal sheen; do not add polished wear, rusty edges, dust or mud. Existing gun-opening darkness and appropriate small metal fitting reflections may remain. Preserve every existing bent and torn fender shape but cover all exposed vehicle surfaces, including broken edge thickness, in clean appropriate paint. Retain the existing no-text appearance of the shared fixture rather than inventing prominent markings, numbers or emblems from ambiguous pixels.

Do not add paint chips, rust, dust, mud, oil, soot, pigment buildup, fading, environmental stains or colored debris onto any vehicle surface, including track runs and fender edges. Clean painted means a cleanly finished hobby model of a structurally damaged original; do not make the vehicle intact. This rule applies only to the vehicle. Keep all brick, timber, plaster, stone and earthy coloration of the scenic base intact and independent.

PRESENTATION — STUDIO PHOTOGRAPHED SCENIC-BASE DIORAMA:
Retain the compact near-ground environment of Image 2: scale-appropriate fragmented brick rubble, fine plaster, small broken timbers, bounded ruined walls and right-hand architectural opening. Keep it as an exhibition-scale diorama, not a full-sized outdoor ruin. Preserve the vehicle's source-relative spatial relationship with the rubble and ruin opening. Do not add decorative props or dramatic events.

Keep all terrain contained on the same thin charcoal or dark-wood plinth. The entire outer base silhouette, visible corners and bottom edge must stay inside the frame with neutral studio breathing room on all sides. Preserve at least the complete framing of Image 2; do not crop or let the base touch the edge. Natural occlusion of the rear edge is allowed; do not raise the camera to expose the whole top. Keep source-relative ground foreshortening, object contact and base perspective under one consistent camera. Do not tilt the base independently.

Retain the seamless warm-light-gray studio backdrop, subtle tonal gradient, broad diffused key light, gentle fill and grounded contact shadows. No outdoor sky, real horizon, infinite landscape or studio equipment. Keep vehicle identity-defining detail and immediate terrain clear, with only gentle focus falloff. Show physical miniature character through crisp molded detail, realistic thin material, fine rubble grain, bounded plinth, edge detail and contact shadows, not excessive tilt-shift blur or CGI viewport shading.

Output only one cleanly photographed physical model, preserving the shared specimen's composition and landscape ratio. No interface, captions, watermarks, typography, printed logos, before/after panels or visible production tools.
```

## 目视检查

- 仍为一辆履带装甲车辆，无新增人物或车辆。
- 车体、炮塔与挡泥板为低饱和橄榄绿干净漆面，细节保持清晰；履带为干净深灰铁色。
- 没有明显锈蚀、泥土、掉漆、烟熏、粉尘或新增文字标识。
- 倾斜车体、开盖与撕裂弯折的挡泥板等结构损坏保持可见。
- 完整低矮地台四周都有摄影棚留白，前角和底边未裁切。
- 有边界地景、细小砖石颗粒、薄壁部件与接触阴影共同呈现微缩尺度。
- 地景保留砖、木、灰泥和碎石色，不受车体“干净上色”约束。
- 与素组版构图相近，原图的正面斜向关系可辨；未做精确相机标定，也无法验证被遮挡结构或逐个零件的一致性。该图仅为艺术化模型风转换示例。

