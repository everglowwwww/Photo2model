# Ruins · 旧化成品 / 摄影棚单体展示

- 日期：2026-12-14。
- 输出：`assets/photos/ruins-weathered-studio.png`。
- 方法：内置图像生成工具，非 CLI；一次生成，未做修复。
- 模块：Photo2Model 的 `weathered_finished` 与 `studio_display`，按正式 Skill 的主体分析、提示词编译和质量检查流程执行。
- 目的：HTML 演示中一张真实预生成的呈现形式变体；不代表浏览器实时生成能力。

## 参考图角色

1. `assets/photos/ruins-original.png`：黑白原照；主体、受损结构及相对机位的依据。
2. `assets/photos/ruins-weathered.png`：已有微缩模型结果；仅供旧化表面、材料及微缩工艺参考，不作为相机权威。

## 主体与取舍

- 保留原照中的一辆受损履带装甲车；没有可确认的人物，未加入人物或第二辆车。
- 保留宽方形炮塔、短粗炮管、前部备用履带、牵引钩、可见轮组，以及原照可见的弯折／破损前翼板。
- 单体展示由演示变体任务指定；倒塌建筑、废墟地景、松散砖石作为环境从展示中移除，而非另行删去主体。
- 源车不平整的站姿通过低黑色展示台上的小型支撑表达，未用地景重新讲述事件。
- 仍残留与车体接触的少量木条状细节；没有形成外部废墟场景。其具体材料、被遮挡部分与细小标记不作历史精确复原结论。
- 颜色为对黑白证据的艺术重建；不宣称真实涂装、型号归属、部队、战役或精确比例。

## 结果检查与边界

- 观察到：一辆车、无新增人物；完整低黑色底座在画面内；中性无缝摄影棚背景；没有建筑或室外地平线。
- 观察到：精细旧化、薄边／接缝、微缩机械细节、实体底座与受控接触阴影，模型摄影特征明确。
- 相对原照保留前左三分之四观察方向与倾斜姿态；未做相机标定，不能将观感相近等同于几何精确验证。
- 存在生成式细节重构及被遮挡结构的不确定性。此样张用于界面演示，不是文物复原或量测依据。

## 完整实际发送提示词

```text
Use the supplied historical photograph as visual evidence and edit target. Create one convincingly photographed handcrafted physical scale miniature of the SINGLE damaged armored tracked vehicle in that photograph. Image 1 (black-and-white source) is the authority for subject geometry, intrinsic structural damage, supported part counts and source-relative camera view. Image 2 (previous miniature scene) is a supporting reference for the fine weathered olive-gray painted model finish and physical miniature craftsmanship only; do not copy its ruined landscape or adopt a new camera from it.

Resolved subject blueprint:
- Retain exactly one turreted tracked armored vehicle, with its broad rectangular turret and short thick cannon pointing toward the viewer slightly left of center, frontal armor plates, visible round hull fitting, two front towing hooks, spare track links across the front, the exposed left-side running gear, broken/bent front fender edges and remaining source-visible hatches and fittings.
- No people are supported by the source, so include no crew, operators or figures.
- Preserve the intrinsic wreck-like condition: bent and torn left front fender / thin metal plate, uneven damaged exterior edges, remaining track run and source-visible mechanical contours. Do not restore bent metal, repair missing structures, straighten track components or invent additional damage.
- Preserve the front-left three-quarter viewing direction of image 1, with front armor and the left side running gear visible. Keep the source-relative moderate camera height, pitch and visible upper surfaces; do not rotate to a side-on view, raise the camera into a top view or lower it to an invented dramatic angle. Do not claim exact lens calibration.
- Preserve the vehicle's source-supported uneven stance / slight lean. Where the original rubble was holding it unevenly, use a discreet compact support under the appropriate track, integrated unobtrusively with the plain display support, rather than rebuilding the subject level or including scenic rubble.
- Exclude the ruined buildings, walls, debris field, loose bricks and unrelated leaning timber because these are historical environment fragments, not additional principal vehicles or people. This is explicitly the delegated MINIMAL STUDIO DISPLAY variant of the focal model. Keep the vehicle itself and its intrinsic damage; no story-critical human or other vehicle is omitted.
- Preserve only supported understated markings as abstract small worn marks. Do not invent legible unit text, historical identity, battle events or political messaging. Olive-gray paint and rust colors are artistic reconstruction from monochrome evidence, using image 2 for an already accepted miniature aesthetic.

Use miniature construction, appropriate thin styrene/resin and mechanical edge thickness, physical contact and controlled photography to make the model's scale immediately legible. Model, plinth and studio surface must share one camera and implied horizon. The selected finish controls only the model surface; presentation controls its surroundings. Output one model photograph in the original wide landscape aspect ratio, approximately 1104:610. No paper border, no photo-on-desk mockup, no UI, no captions, no watermark, no before/after layout. Fit the entire subject and dedicated low plinth outer silhouette within the frame with comfortable breathing room, including the full cannon and visible tracks. Widen framing rather than increasing camera height. Natural occlusion of the rear base edge is acceptable.

Build state — weathered finished model:
Render the identified subject as a completed physical scale model whose painted weathering translates the source photograph's visible condition. Preserve its geometry, poses, component count and source-supported structural damage.
Use source-supported dust, worn paint, restrained corrosion and fine dry dirt. Match their location and relative intensity to the source and the supplied finish reference; avoid indiscriminate bright orange rust or invented wet oil. Colors inferred from monochrome evidence are artistic choices, not verified historical paint schemes.
Express wear through fine painted mottling, thin layered colors, selective pin washes, localized chips and appropriately small pigment grains. Keep fasteners, seams and mechanical contours readable. Maintain the original wreck character while making the weathering visibly miniature-scale, not a full-size vehicle outdoors. No new breaks, fire, smoke or dramatic destruction.

Presentation — minimal studio display:
Present the physical scale model as a carefully photographed display piece on a LOW SIMPLE MATTE BLACK PLINTH with a clean, plain top and a modest border. The base supports the subject without retelling the historical environment. A discreet minimal compact support under one track may preserve the source's uneven stance. Do not include dirt, brick rubble, broken architecture, scenic ground, weeds or landscape on the plinth. The support must not conceal the wheels, tracks or damaged lower parts.
Keep all essential parts inside frame with comfortable margins, the complete low plinth outer silhouette visible. Preserve the source-supported viewing direction. Retain restrained surface texture, thin edges and joints as physical miniature construction.
Use a neutral seamless light warm-gray studio backdrop and surface, broad diffused key light, gentle fill and soft plausible contact shadows. Keep all lighting equipment outside frame. Keep enough depth of field to read defining parts, with only gentle backdrop softness. Do not add showroom gloss.
Do not include outdoor sky, horizon, remote landscape, ruined architecture, unrelated props, exhibition hall, retail shelf, glass case or dramatic cinematic environment. This is a neutral archival model-making product photograph.
```

