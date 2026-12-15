# 废墟照片：塑料素组 × 摄影棚地台

- 日期：2026-12-14（Asia/Shanghai）
- 生成方式：内置 Image Gen；未使用 CLI/API；未做像素后处理。
- 最终文件：`assets/photos/ruins-bare-diorama.png`
- 首版保留：`assets/photos/ruins-bare-diorama-v1.png`
- 制作状态：浅灰色塑料素组，深灰独立履带材料。
- 呈现形式：摄影棚地台场景，完整低矮深色底座。
- 用户授权范围：HTML 作品集 Demo 的真实模型风样例；具体样例状态由主任务委派。

## 输入角色

1. `assets/photos/ruins-original.png`：原始黑白照片。主体数量、损坏、姿态和原图相对观察方向的依据。
2. `assets/photos/ruins-weathered.png`：已有模型样例，仅参考微缩工艺和地景材料；其车体涂装、旧化与底座裁切不作为目标。
3. 修复时的第二输入为首版生成图；原图仍作为几何和视点依据。

## 第一版完整解析提示词

```text
Use case: style-transfer. Asset type: one landscape demonstration photograph for a Photo2Model HTML portfolio demo. Output aspect ratio approximately 1.81:1, matching the original source photograph.

Input image roles:
Image 1, ruins-original.png, is the historical photograph and the sole authority for retained subjects, source-supported geometry, structural damage, source-relative camera height, pitch and viewing direction.
Image 2, ruins-weathered.png, is a miniature craftsmanship and scenic-material reference only. Do not copy its applied vehicle paint, dirt, rust, markings, close crop, or any geometry or camera changes relative to Image 1. Its bottom-cropped base is specifically not the requested framing.

Use the supplied original historical photograph as visual evidence and edit target. Create a convincingly photographed handcrafted physical miniature of exactly one damaged tracked armored vehicle among compact architectural rubble. No people and no second vehicle. Preserve the original's box-like turret and hull silhouette, prominent gun projecting toward the viewer-left, raised open hatch, broad linked tracks and visible roadwheel structure, tilted posture on uneven rubble, the visibly bent and torn front-left fender, and irregular source-supported broken components. Keep the nearest broken brick/plaster walls behind the vehicle and the dark damaged building opening on the right as compact story anchors. Retain the qualitative original three-quarter front viewing direction, visible front and left-side running gear, slight view of the upper surfaces, and the original relationship of vehicle, rubble and building opening. Preserve actual structural damage; changing surface finish must not repair its shape. Do not invent a unit identity or legible historical markings.

Preserve retained subject count, identity-defining silhouettes, poses, directions, structural damage and relationships. Match the source-relative camera height, viewing direction, pitch and visible top surfaces. All physical subjects, ground, support and background surface must share one camera and implied horizon. Do not introduce a reverse view or an independently tilted base. Use miniature construction, appropriate wall thickness, physical contact and controlled studio photography to make the scale immediately legible. The selected finish controls the vehicle surface; the presentation controls its surroundings. Fit the dedicated scenic base's complete outer silhouette inside the frame, including its visible corners and bottom edge, with comfortable margins. It is acceptable for the vehicle and ruins to naturally occlude a rear edge. Achieve this through wider framing and a compact scenic footprint, never by raising the camera or tilting the terrain. Output one model photograph with no interface, captions, typography, watermarks or before/after layout.

Build state — bare assembled plastic kit:
Render the identified vehicle as a precisely assembled, completely unpainted physical scale-model kit. Preserve identity-defining details, part count, pose, missing components and structural damage. Use light-gray molded styrene for the body, turret, gun and fenders, with smooth surfaces and gentle low-sheen plastic reflections, no sprayed coating. Distinguish this exposed plastic from an evenly diffuse primer film. Preserve molded relief, neat part boundaries, plausible miniature wall thickness and fitted joints. Occasional faint assembly seams may show, but no exaggerated gaps or rough sanding. Do not simplify mechanical details merely to signal model scale. Separately molded tracks may be a clean dark-gray unpainted material. Any source-supported loose or bent component belonging to the vehicle is also bare plastic. Do not add brass accessories or new fittings. Do not apply primer, paint, camouflage, decals, weathering, rust, dust or colored dirt anywhere on the vehicle, including the track surfaces. Express existing breaks, dents and missing parts in bare material; removing painted rust must not restore the underlying geometry. The vehicle should read as an assembled hobby kit, not a full-size gray tank, clay sculpture, or CGI viewport.

Presentation — studio photographed scenic-base diorama:
Present the miniature as a tabletop exhibition object. Translate the original's immediate brick rubble, fragmented plaster, small broken timber pieces, compact ruined wall sections and right-hand damaged opening into near-ground elements on a bounded scenic base. Use scale-appropriate fine rubble grain and thin, carefully crafted wall edges. Do not expand the ruins into a whole city or add people, vegetation or dramatic action. The scenic terrain may have restrained natural brick, plaster, stone and wood colors, but those pigments must remain on the scenery and must not weather or paint the light-gray vehicle.

Contain all scenery within a compact footprint on a low thin charcoal or dark-wood plinth. Photograph the complete freestanding display, with the entire bounded plinth silhouette in view and surrounding neutral studio surface on every side, including under the bottom edge. Use a generous margin of roughly 5–8 percent of the frame around the complete object. A modest neutral backdrop area above the compact ruins is desirable. Keep the vehicle large enough to read its molded details, but do not crop the base. Rear edges may be naturally hidden by the model.

Use the source-relative viewing height, direction and pitch for the whole arrangement, including ground and plinth. Match ground foreshortening and visible top surfaces to that camera. Do not place a low-view subject on a high-view tray. The base can be rotated relative to the vehicle but must share the same implied horizon. Retain the vehicle's tilt on rubble without tilting the base independently.

Use a seamless warm-light-gray studio backdrop with a subtle tonal gradient, broad diffused key light, gentle fill and grounded contact shadows. No outdoor sky, horizon or infinite landscape outside the base. No visible studio equipment. Keep the identity-defining vehicle and immediate terrain readable, with only gentle focus falloff behind them. Convey small scale through crisp molded detail, fine scenic grain, thin plinth thickness, cut scenery edges and physical contact rather than extreme tilt-shift blur. The studio plinth is matte with restrained edge highlights. Do not infer exact historical color or claim geometric reconstruction; make a neutral archival model-making demonstration.
```

生成源文件：
`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-246331a0-bf48-4643-9fc9-0d0dffab6182.png`

## 唯一一次定点修复完整提示词

首版撕裂挡泥板边缘残留一小条棕橙色旧化，故进行一次仅针对车体材质的修复。

```text
Use case: precise-object-edit. Make one narrowly targeted material-finish repair to Image 2.

Input roles:
Image 1 ruins-original.png is the original-photo geometry and source-relative viewpoint authority.
Image 2 exec-246331a0-bf48-4643-9fc9-0d0dffab6182.png is the edit target. Preserve its exactly one retained vehicle, all geometry, pose, intrinsic structural damage, current complete-base framing, neutral studio background, lighting, scenic materials and object arrangement. Do not change the camera or crop.

Repair only the vehicle finish. The torn and bent fender near the lower-left front of the turret/hull currently has a rust-brown/orange edge and small colored patches. Remove all that rust-brown/orange finish from this damaged vehicle component. Its entire thickness, edge, broken face and exterior must instead be the same clean light-gray unpainted molded styrene as the surrounding hull. Keep the exact bent/torn shape and missing portions. Keep the nearby dangling vehicle component clean unpainted light-gray plastic too. Inspect all other vehicle surfaces and remove any colored weathering, rust, paint, decal or dirt while preserving existing molded detail, neat joins and gentle low-sheen plastic reflections. Clean dark-gray separately molded track material is allowed, with no dust or rust applied.

Do not remove or recolor the brick, plaster, wood or stone scenery: the brown and orange bricks, wooden architectural strips and rubble remain colored exactly as they are. Do not paint, smooth, repair or reconstruct the damaged geometry. Do not add new subjects, people, markings, text or props. The entire existing dark thin plinth silhouette and neutral breathing room must remain visible. Output one landscape model photograph with the same approximately 1.81:1 aspect ratio.
```

最终生成源文件：
`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-318a425e-9446-4382-89ad-5d297b10f034.png`

## 目视检查与限制

- 一辆装甲履带车辆，无新增人物或第二辆车。
- 浅灰车体与深灰履带呈现干净未上漆的模型状态，修复后挡泥板棕橙色残留已去除。
- 弯折和撕裂挡泥板、倾斜车体、开盖炮塔等显著结构仍可见。
- 地景允许砖、木和灰泥色，未将其涂到车辆上。
- 底座完整外轮廓、可见前角和底边均位于画面内，四周有摄影棚背景留白；最窄横向留白约为画面宽度的 3%，小于提示词期望的 5–8%，但未触边或裁切。
- 独立地台边缘、细小砖石颗粒、塑料零件和影棚接触阴影共同提示微缩尺度。
- 视线方向和正面三分之四关系与原图相近；单幅照片无法验证精确相机或隐蔽结构。该输出只作艺术化转换示例，不构成历史颜色、型号或几何复原的验证。
- 原图远处建筑被压缩成有边界地景；不可见细节为生成推测。没有主动省略原图可辨识人物或车辆。

