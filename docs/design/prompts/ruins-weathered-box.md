# Ruins · 旧化成品 / 原创模型盒同框

- 日期：2026-12-14（Asia/Shanghai）。
- 输出：`assets/photos/ruins-weathered-box.png`，1687 × 932。
- 生成原图：`/Users/lipeilin/.codex/generated_images/01a27456-c207-7392-a3b3-83c17a76b5c5/exec-a53c32ea-8441-4f01-b143-42549d86c7f6.png`。
- 方法：内置图像生成工具，`transparent_background: false`；一次生成，未做修复，原图保留。
- 模块：Photo2Model 的 `weathered-finished.md` 与 `presentations/generated-box.md`，包括 Generated title rules；依据主体分析、提示词编译和质量检查流程执行。
- 用途：HTML Demo 的预制呈现形式样张；包装为虚构艺术概念，不证明有真实商业产品或已核实的历史身份。

## 参考图角色与标题

1. `assets/photos/ruins-original.png`：黑白原照，负责单辆受损车辆、可见结构和破损、相对观察方向与可见上表面。
2. `assets/photos/ruins-weathered-studio.png`：已生成模型棚拍，仅参考主体选择与旧化橄榄灰模型表面、薄边和工艺，不将它作为替代原照的机位依据。

标题按本次任务指定，解析为唯一可读主标题 **RUINS / STUDY 01**。该标题是虚构艺术研究名称，不当作型号、厂商、产品编号或战役。未指定比例，因此没有比例标签。盒面没有厂商、品牌、条码、奖章或历史说明。

## 主体与环境取舍

保留一辆损坏的履带装甲车、宽方形炮塔、短粗炮管、前甲板与两牵引钩、备用履带、可见轮组、弯折前翼板和原有不平整站姿。没有可确认人物，未加入乘员、人物或第二辆实体车。与主体接触的少量木条状细节保留，但具体材质和遮挡后的结构不作历史断言。

本呈现采用简单低黑展示台及一个原创封闭纸盒；车体倾斜以小型支撑保留。历史建筑只在包装的平面印刷图中出现，实物摄影棚没有建筑、碎砖地景或室外远景。盒面描绘的是同一损坏主体的图像，不是第二辆实体模型。

## 结果检查与边界

- 观察到一辆实体车辆、一个完整低黑色底座和一个纸盒，均完整位于画幅内；无人物、手、新增实体车辆或散落套件。
- 黑底座完整外轮廓可读；纸盒位于主体后右侧，露出纸面正面、窄侧面与折叠边，具有桌面接触阴影，没有悬浮。
- 唯一主标题为准确的 `RUINS / STUDY 01`；无比例、厂商或填充伪文字，盒面绿色细线和色块承担次级层次。
- 盒面图的宽炮塔、短炮管、履带和前翼板破损与实体主体对应；印刷平面、白色留边及实体模型的前后叠置可区分。盒面画法接近精细写实插画，纸面仍清楚。
- 旧化模型表面、薄边与接缝、完整低底座、盒与模型的尺度关系和真实接触阴影共同表达微缩摄影，不仅依靠虚化。
- 相对原照保留前甲板＋画面左侧长轮组的斜向观察与适量上表面；相机未精确标定，不能称为几何验证。部分细小构件、符号、遮挡结构为生成式重构。
- 橄榄灰、尘土与锈色为黑白证据的艺术重建，不证明原始涂装、型号归属、比例或历史事件。

## 完整实际发送提示词

```text
Use case: style-transfer.
Asset type: one pre-rendered Photo2Model miniature-and-concept-kit-box presentation photograph.
Input image roles: Image 1 is the historical black-and-white source and sole authority for retained subject, intrinsic structural damage, source-relative camera height, pitch and viewing direction. Image 2 is the prior completed miniature studio photograph; use it for subject selection and fine weathered olive-gray miniature surface only, not as a substitute camera authority. Create original fictional packaging; no actual commercial kit identity is being reproduced or asserted.

Use the supplied historical photograph as visual evidence and edit target. Create a convincingly photographed handcrafted physical miniature of exactly ONE damaged turreted tracked armored vehicle. Retain its broad rectangular turret, short thick cannon aimed toward the viewer slightly left of frame center, frontal armor plates, visible round hull fitting, two front towing hooks, spare track links across the front, source-visible side running gear, source-visible hatches and remaining fittings, and thin bent/torn front fender plate with irregular edges. Preserve intrinsic damaged outlines and source-supported uneven stance / slight lean; do not restore damaged metal, invent dramatic further damage or complete an uncertain historical identity. Include no people, crew or second physical vehicle. Preserve source-attached small timber-like details where visible; do not add unrelated sticks or assemblies.

CAMERA: preserve the original image's elevated oblique front-left three-quarter direction, seeing the front armor and the long visible side running gear at screen left, with a moderate amount of turret roof and hull-deck visible. Not bird's-eye, not a frontal symmetrical view, not an invented low dramatic angle. The physical vehicle, low base and cardboard box must share one camera and implied horizon with plausible contact and compatible projection; printed box art is flat printed artwork and may have its own depicted viewpoint. Do not independently tilt the base to show it. No exact lens calibration or historical reconstruction accuracy is claimed.

Use miniature construction, thin styrene/resin edges, plausible mechanical joints, physical contact and controlled photography to make the object's small scale legible. Keep the original wide landscape aspect ratio approximately 1104:610. One photograph. Fit the ENTIRE physical vehicle, full cannon and tracks, complete outer silhouette of its low rectangular plinth, AND complete closed box silhouette inside the picture with comfortable margins on all sides. Show clear warm-gray tabletop surface around the base. Widen the framing or compact nonessential space rather than raising the camera. Natural occlusion of the rear base edge by the model is acceptable. Physical model has the clearest detail and emphasis.

Build state — weathered finished model:
Render the foreground vehicle as a fully completed painted physical scale model whose weathering translates the original photograph's visible damaged condition, preserving component count, poses and structural damage. Apply the second reference's restrained olive-gray paint, fine dry dust and pigment grains, localized worn paint, small chips, selective pin washes and subdued brown corrosion. Keep fasteners, seams, mechanical contours, wheel and track details readable. These colors are artistic reconstruction from monochrome evidence, not verified historical colors.
Maintain precise miniature-scale application, layered paint, controlled fine texture and appropriate matte/metallic material reflections. No uniform orange rust, oversized dirt, invented wet oil or exaggerated grime. No new breaks, fire, smoke, dramatic destruction, primer patches, masking or unfinished disassembly.

Presentation — generated model-kit box display:
Create ONE plausible ORIGINAL FICTIONAL unbranded scale-model kit package specifically for the same damaged tracked armored vehicle. Use a classic Japanese model-kit-box composition only as a layout cue: a rectangular white paper-wrapped cardboard box, generous clean white margins, a large beautiful hand-painted hero illustration of the same damaged vehicle, a compact bold title near the top and sparse restrained technical graphic rules. This is original concept packaging, not a real manufacturer's product.
The ONLY prominent readable text, printed ONCE on the main front face, must be exactly:
"RUINS / STUDY 01"
Use crisp dark muted charcoal sans-serif lettering with generous surrounding white space. This title is a fictional art-study title, not a product number or historical identity. No scale was selected, so OMIT any scale line entirely. Leave all other areas clean white or understated simple muted graphic rules/color blocks. No manufacturer, trademark, logo, barcode, award, product number, unit history, slogan, certification, pseudo-writing, small filler text, extra letters or digits.

The box's printed hero illustration must depict the SAME broad rectangular turret, short thick cannon, frontal armor, tracked running gear and distinctive bent/torn front fender damage as the foreground model. Do not replace the subject with an intact variant, another tank type or a different view showing invented unseen structures. The artwork may include a simplified painted suggestion of the source rubble, wholly contained within the flat printed picture. Keep it visually recognizably a printed painted illustration, with paper surface, no protruding parts. Avoid making the illustrated vehicle look like a second physical model.

Place the ONE closed solid cardboard box upright behind and slightly to the right of the foreground vehicle, with its front illustrated panel and a narrow side face visible only as permitted by the same source-relative camera. Give it realistic folded edges, modest lid depth and grounded tabletop contact. It can be larger than the miniature, as real kit packaging is, but secondary in attention. Keep the title and a substantial area of hero art visible ABOVE or to the side of the foreground model; the miniature may overlap the box's lower front, while the box NEVER hides the physical vehicle. Separate printed and physical silhouettes clearly with white-space margins and depth.

Support the physical foreground model on ONE low SIMPLE matte dark-black rectangular display plinth with a clean plain top and modest border, echoing image 2's support material. Use a small discreet black support under the appropriate track to retain its source-supported uneven stance, instead of making it level. Do not add scenery, large rubble, buildings, vegetation, a cutting mat or workbench tools to this studio variant. Source-attached tiny timber-like details may stay with the vehicle; no loose scenic debris outside its body. Keep the COMPLETE plinth outer silhouette in frame with breathing room, unobstructed by the picture edge.

Photograph the arrangement as a real miniature model-and-kit tabletop presentation: seamless light warm-gray studio backdrop and surface, broad diffused key light, gentle fill, plausible soft contact shadows, no glare washing out printed art. Keep lighting gear outside frame. Foreground model and plinth sharp and readable; box can be very slightly softer but its exact title and same-subject illustration remain legible. No outdoor sky, real horizon or landscape outside printed artwork. No retail shelf, floating box, multiple boxes, opened package, extra kit parts, second physical model or packaging-only mockup.
No UI, photo border, caption outside packaging, watermark, hand, person, brand, before/after collage or unrelated prop.
```

