# 废墟照片：旧化成品 × 摄影棚地台

- 日期：2026-12-14（Asia/Shanghai）。
- 生成方式：内置 Image Gen；未使用 CLI/API；未做像素后处理。
- 项目文件：`assets/photos/ruins-weathered-diorama.png`。
- 生成源文件：`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-efa205eb-2831-41e1-a659-1f38aa3907de.png`。
- 用途：HTML Demo 默认旧化成品示例，与素组、干净上色版本共享完整地台布局。
- 本次首版采用，无修复；旧文件 `ruins-weathered.png` 保持原样。

## 输入角色

1. `assets/photos/ruins-original.png`：主体数量、姿态、固有损坏及原图相对视点的依据。
2. `assets/photos/ruins-painted-diorama.png`：本次编辑目标和完整布局参考，保留一辆车、建筑碎片、地台与影棚背景。
3. `assets/photos/ruins-weathered.png`：仅参考低饱和橄榄绿旧化表面，禁止复制其裁切底座与可能的几何偏移。
4. 原始资料为黑白照片，配色和细微旧化分布均有艺术推测成分，不表示历史考证结论。

## 完整解析提示词

```text
Use case: style-transfer. Asset type: default weathered miniature photograph for a local Photo2Model HTML portfolio demo. Output one landscape photograph, approximately 1.81:1, preserving the shared demo fixture framing.

INPUT IMAGE ROLES:
Image 1 ruins-original.png is the original historical photograph: authority for retained subjects, supported geometry, intrinsic structural damage, source-relative camera height, pitch and viewing direction.
Image 2 ruins-painted-diorama.png is the edit target and accepted shared layout reference. Preserve its exactly one vehicle, compact architectural scene, entire thin dark rectangular plinth, complete base framing, studio background, camera, lighting and object arrangement. Change the vehicle's clean-painted build state to a weathered finished miniature.
Image 3 ruins-weathered.png is the surface-finish reference only: muted olive paint, fine model-making dust, pin washes and localized chips. Do not copy its cropped plinth, close framing, introduced markings or any camera/geometry deviations.

SUBJECT AND COMPOSITION:
Create a convincingly photographed handcrafted physical miniature of exactly one damaged tracked armored vehicle among compact brick-and-plaster building ruins. No people, no second vehicle. Preserve the original and accepted shared specimen's box-like turret and hull, cannon projecting toward viewer-left, open hatch, linked tracks and visible roadwheel structure, tilted posture on uneven rubble, torn and bent front-left fender and irregular existing broken components. Retain compact ruined walls behind the vehicle and the dark damaged building opening at right. Keep source-relative mildly elevated oblique front three-quarter direction and qualitative pitch. All physical objects, terrain and plinth share one camera and implied horizon. Do not introduce an invented reverse view, independently tilted base, new damage or repaired missing pieces.

BUILD STATE — WEATHERED FINISHED MODEL:
Render the vehicle as a completed, skillfully painted physical scale model whose weathering translates the original photograph's visible worn condition. Retain the current conservative muted olive paint palette, without camouflage, and preserve source-supported structural damage. Monochrome evidence does not establish historical color; this is an artistic model-making interpretation, not a verified scheme or exact unit.

Use restrained, carefully located dry dust and fine grime concentrated around the lower hull, track cavities, roadwheels and horizontal fender surfaces. Add small localized paint chips at plausible worn corners and around already bent/torn edges; apply restrained dark-brown exposed-edge color and tiny localized oxidation to existing damaged edges only where visually plausible. Keep most olive panel surfaces readable. Use delicate selective pin washes, fine painted mottling, thin layered colors, softly varied dust and scale-appropriate pigment grain. Preserve rivets, welds, seams, mechanical contours and neat miniature part definition.

The result should be visibly more used than the clean-painted reference but not a uniformly orange or severely corroded wreck. Do not coat every edge with chips. No giant grime particles, universal rust, indiscriminate stains, melted features or obscuring mud. Keep muted matte-to-soft-satin paint and slight separate metal reflections on dark tracks. Do not add wet oil sheen, fire, smoke, new missing parts, new dents, dramatic action or visible casualties. Do not invent readable text, emblems, unit numbers or prominent markings; retain the shared specimen's understated no-text finish.

PRESENTATION — STUDIO PHOTOGRAPHED SCENIC-BASE DIORAMA:
Preserve Image 2's bounded, colored scenic base: fine brick rubble, fragments of plaster, small broken timbers, compact ruined walls and right-hand damaged opening. Terrain grain and architectural material thickness must read as handcrafted miniature. Do not expand the ruins into an unbounded real city or add scenery that changes the story. Terrain may keep its existing pigments independently of vehicle weathering.

Preserve the low thin dark charcoal rectangular plinth. Its complete outer silhouette, all visible corners, lower front edge and side boundaries must remain fully inside the image. Maintain neutral studio surface breathing room on every side, at least the margin in Image 2. Do not crop, extend terrain beyond the plinth, or let an edge touch the frame. Naturally hidden rear edges are allowed; do not raise the camera to expose the entire top. Preserve source-relative ground foreshortening, object contacts and coherent base perspective. Widen framing slightly if absolutely necessary, rather than elevating the camera or tilting the base.

Retain the seamless warm-light-gray studio backdrop, subtle tonal gradient, broad diffused key light, gentle fill and grounded contact shadows. No outdoor sky, real horizon or infinite landscape; no visible tools or studio equipment. Keep the subject and immediate ground sharp enough for craft detail, with only gentle focus falloff. Clearly show physical miniature scale through neat kit construction, fine terrain particles, thin wall edges, bounded plinth and soft studio contact shadows rather than extreme blur.

Output only one model photograph, no interface, captions, watermarks, typography, logos, split panels or before-and-after layout. Preserve the shared layout and source-supported subjects while changing only the intended weathered finish.
```

## 目视检查与限制

- 一辆履带装甲车辆，无新增人物或第二辆车。
- 仍为原有低矮宽阔车体、箱型炮塔、开盖、向画面左前方伸出的炮管与倾斜车身。
- 撕裂弯折的挡泥板等固有损坏保留，没有将受损车辆修回完整状态。
- 低饱和橄榄色表面具细小掉漆、灰尘与深色接缝；履带和轮系有克制积尘，未变成整体橙锈或大块泥浆覆盖。
- 车体上有很淡的框线状旧化/标记痕迹，与原图可辨识的浅色几何轮廓相近；没有可读文字或明确单位编号，不用于证明历史归属。提示词希望保持无文字共享样例，生成结果并非严格的纯净无图形车体。
- 低矮矩形地台外轮廓完整，前角与底边清晰，四周有中性摄影棚留白；没有底座触边或裁切。
- 有边界地景、细小砖石、薄壁零件、精细表面技法和接触阴影共同体现实体微缩模型。
- 三个版本采用相似构图与地景，可用于展示制作状态变化；不能宣称逐像素、逐零件或精确机位完全一致。
- 原图相对正面斜向关系可辨，但单张照片无法验证相机标定、隐蔽结构或精确历史配色。

