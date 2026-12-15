# Ruins · 旧化成品 / 模型工作台

- 日期：2026-12-14（Asia/Shanghai）。
- 输出：`assets/photos/ruins-weathered-workbench.png`，1687 × 932。
- 生成原图：`/Users/lipeilin/.codex/generated_images/01a27456-c207-7392-a3b3-83c17a76b5c5/exec-5a341fbf-42a7-47ce-b83a-6695f5ab3e3c.png`。
- 方法：内置图像生成工具，`transparent_background: false`；一次生成，未做修复，原图保留。
- 模块：Photo2Model 的 `weathered-finished.md` 与 `presentations/workbench.md`，依据正式 Skill 的主体分析、提示词编译和质量检查流程。
- 用途：本地 HTML Demo 的预制风格变体，不能作为实时生成能力或历史精确复原的证明。

## 参考图角色与主体

1. `assets/photos/ruins-original.png`：黑白原照，负责单车主体、可见破损、站姿、相对机位。原照宽高比 1104:610。
2. `assets/photos/ruins-weathered-studio.png`：只负责已接受的微缩工艺及橄榄灰旧化表面，不作为相机或地台权威。

保留一辆破损履带装甲车，宽方形炮塔、短粗炮管、正面甲板／牵引钩／备用履带、可见侧面轮组和薄片状弯折前翼板。无可确认人物，因此不新增人物、乘员或第二辆车。保留原照的倾斜站姿，以紧凑碎砖地景支撑。

按本次工作台变体任务，将历史建筑与外围废墟压缩为底座内的少量碎砖、石块和木条；没有重现整栋建筑或室外远景。主体相连的木条状细节保留；其材质与遮挡结构存在不确定性。颜色来自黑白原照的艺术重建，不宣称真实型号、部队、涂装或事件。

## 输出检查

- 主体：观察到一辆车，无人物、手或新增车辆；主要轮廓、前甲板、炮管和弯折翼板可辨识。
- 制作状态：完整上色并细致旧化；没有未完成底漆、遮蔽胶带、零散套件或新造火焰烟雾。细节纹理与部分小零件仍属于生成式重构，不能按像素认定与原照完全一致。
- 底座：低深色矩形地台及其碎砖地景完整置于画幅内，四周可见绿色切割垫；炮管、履带及底座没有被画框截断。后侧边缘的自然遮挡不影响完整外轮廓。
- 工作台：绿色暖白格线切割垫，右后方一支人手尺寸细笔和一个无字颜料／旧化粉容器，均在底座以外且柔化，无户外地平线或大型车库。
- 模型特征：细颗粒旧化、薄边与接缝、尺度可读的碎砖地景、实体底座边界和明确接触阴影共同构成微缩摄影感；不依赖背景虚化单一线索。
- 机位：相对原照保留可见前甲板与画面左侧轮组的斜向观察方向，上表面可见，车体、地台、切割垫网格的投影观感一致。没有精确相机标定，因此不将视觉相近称为几何验证。
- 文字：无新增标题、标志、容器标签或包装；车体少量模糊磨损记号沿用参考的艺术处理，不作历史标记识别。

## 完整实际发送提示词

```text
Use case: style-transfer.
Asset type: one pre-rendered example photograph for a local Photo2Model HTML demo.
Input images: image 1 is the black-and-white original source, the sole authority for retained subject, intrinsic structural damage and source-relative camera height, pitch and viewing direction. Image 2 is a previously generated single-model studio photograph, used only for the fine weathered olive-gray model surface and miniature material craftsmanship. Do not treat its camera or plain black support as authority.

Use the supplied historical photograph as visual evidence and edit target. Create a convincingly photographed handcrafted physical miniature of exactly ONE damaged turreted tracked armored vehicle. Retain the broad rectangular turret, short thick cannon pointing toward the viewer slightly left of image center, frontal armor plates and hull fitting, two front towing hooks, spare track links across the front, the source-visible side running gear, remaining hatches and fittings, and bent/torn front fender plate with irregular thin edges. Preserve the source-supported uneven stance and slight lean. Retain source-attached small timber-like pieces where visible. There are no supported human subjects in the source: no crew, no figures, no hands, no other vehicles. No historical identity or event is being asserted.

CAMERA AND GEOMETRY: preserve the original photo's front-left three-quarter view, viewing the front armor and the long visible side running gear at screen left. The source is an elevated oblique view with some turret roof and hull deck visible, not a bird's-eye top view and not a dramatic ground-level hero angle. Match its qualitative visible top surfaces, pitch and viewing direction. No exact lens calibration is claimed. Keep the subject's intrinsic broken/bent metal and uneven stance, without repairing damaged parts or inventing further destruction. All model components, scenic support, cutting-mat grid and human-sized tools must share ONE camera, compatible projection and one implied horizon; do not independently tilt the base.

Use miniature construction, appropriately thin styrene/resin edges, plausible mechanical joints, physical ground contact and controlled model photography to make the scale immediately legible. The selected finish controls model surfaces only; the presentation controls the surroundings. Keep the original wide landscape aspect ratio, approximately 1104:610. Frame the ENTIRE model and dedicated scenic base outer silhouette inside the photograph with comfortable margins on every side, including the full cannon and all tracks. Keep the mat visible around the whole base. Widen the framing or compact nonessential scenery rather than raising the camera. Natural occlusion of rear base edges by the model is fine; no edge of the actual base is cropped by the picture.

Build state — weathered finished model:
Render the subject as a fully completed painted physical scale model whose painted weathering translates the source photograph's visible condition. Preserve its geometry, poses, component count and source-supported structural damage. Use the second reference only for restrained olive-gray paint, fine dusty pigments, localized worn paint, small chips and subdued brown corrosion. Match distribution and intensity to the visible source and reference. These inferred paint colors are artistic reconstruction from monochrome evidence, not verified historical colors.
Express weathering through fine painted mottling, thin layered colors, selective pin washes, localized chips and small pigment grains. Keep fasteners, seams, thin bent fender edges, wheel and track contours readable. The subject remains a damaged weathered wreck, but all finish and particles read as miniature model craft. No uniformly orange rust, exaggerated grime, added fire, smoke, dripping oil, wet effects or new structural damage. No primer patches, unfinished bare plastic, masking or disassembly.

Presentation — hobby workbench display:
Place the finished physical scale model WITH A COMPACT INTACT SCENIC BASE on a lightly used matte medium muted green gridded cutting mat on a real model-maker's tabletop. The dedicated base is a low, neat dark rectangular support carrying only a small bounded fragment of the original rubble ground: scale gravel, sparse loose bricks, one or two modest irregular masonry fragments and a few broken wood fragments enough to support the original uneven stance. Preserve coherent track contact on this small scenic patch. No ruined building facade, standing walls, large architecture, outdoor skyline, sky, horizon, distant landscape, full-size garage or extra scene extending beyond the base. Terrain is independent of the vehicle finish. Every outer edge of the bounded low base must fit in frame, with green cutting mat around it.

Make the mat's fine warm-off-white grid visible and correctly foreshortened under the same source-relative camera. Do not put text, numbers, logos or labels anywhere in the photo. The mat itself may extend beyond the picture. Establish a small real object on a human-sized hobby surface. Keep the model dominant; optionally include only TWO unobtrusive HUMAN-SIZED hobby items near a far edge in gentle background blur: one fine brush and one small closed weathering-pigment container with a blank unmarked surface. Tools remain clearly outside the miniature base and cannot obscure any vehicle part. No extra assemblies, spare wheels or model-kit pieces.
Use soft indoor task light with broad diffused fill, realistic tabletop and base contact shadows, and close miniature photography. Keep defining model and base details readable, with gentle background softness. Quiet light warm-gray indoor wall or softly blurred bench background. No humans, no hands, no staged active assembly, no dramatic workshop. Finished model stays finished.

One output photograph only. No paper border, photo card, screen, UI, caption, watermark, brand, readable markings, packaging or before/after layout.
```

