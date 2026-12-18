# Photo2Model 产品介绍页与作品集素材

[产品展示 SOP · V2.0](PRODUCT_SHOWCASE_SOP.md) · [制作与验收模板](PRODUCT_SHOWCASE_TEMPLATE.md)

2026-12-17 · [十页选片册](../output/pdf/Photo2Model-作品集素材提案与选片册.pdf)与初版分镜保存在本地提交 `f601b8b`。第 3 页两排照片可分别跳至第 7、8 页。

## 素材去向

- [正式交付目录](../展示素材/素材说明.md)只放模型涂装版和仍在使用的界面、实录。分享包在该目录本地生成，详见[打包与复刻](../tools/portfolio/README.md)。
- [初版双相纸](../archive/showcase/初版-双相纸/)保留首版主视觉、机身样机、12 秒短片、旧网站预览。迁移前快照可查提交 `0059635`。
- [方向 A 初剪与早期选片](../archive/showcase/README.md)保留复刻依赖。制作记录、底图与候选渲染在 `output/` 按版本存放。新版在用的三个底图来自第一版，勿在清理初稿时移除。
- [线上发布](development/GIT.md)兼容此前分享的图集、演示步骤与视频地址。源码分支保存整理后的五类素材与制作规范，静态分支独立维护。

## 当前版本 · 用照片，玩模型。 · 2026-12-18

[七张图集](https://everglowwwww.github.io/Photo2model/output/静态图集/模型涂装-v2/看图.html) · [总览](../展示素材/01-作品图集/图集总览.jpg) · [制作记录](../output/静态图集/模型涂装-v2/制作记录.md) · [16 秒宣传片](../展示素材/02-宣传片/用照片玩模型-16秒.mp4) · [42 秒操作实录](../展示素材/03-操作实录/完整演示-中文字幕.mp4)

**AI 模型涂装工作台**　没有喷笔和喷漆台，也能用照片玩模型。用「AI 撸胶」向模型玩家介绍玩法。用同一辆车的塑料、底漆、漆面和旧化效果表现选择带来的差别，再看四种摆放场景。老照片和复古打印机只承担示例和交互作用。

**使用方式**　内置 64 张预制样片，用户可直接对比和试印。自己的照片需要导出制作单，交给 Codex 里的 Photo2Model Skill 生成，再导回工作台。输出为二维模型照。详细口径见[中英文说明](../展示素材/素材说明.md)。

**当前状态**　本地 [桌面](qa/screenshots/showcase-model-desktop-2026-12-18.jpg)和[手机模拟](qa/screenshots/showcase-model-mobile-2026-12-18.jpg)均已验收。个人站已在本地接入七图和两段影片。[公开展示页](https://everglowwwww.github.io/Photo2model/showcase/)与工作台已由独立的 Pages 分支发布。[线上验收报告](qa/reports/pages-release-2026-12-18.json)。

## 第一版制作与选片记录

## 《一张相纸》· 七张静态展示图 · 2026-12-18

[图集总览](../output/静态图集/方向A-v1/图集总览.jpg) · [制作记录、来源与提示词](../output/静态图集/方向A-v1/制作记录.md)

按宣传片的视觉顺序编排主视觉、纽约原照、冲印工作台、车轮微距、四种涂装、出片和手持成片。三张沿用已认可关键画面，四张新构图。两套均为 1920 × 1200，PNG 用于高清审阅，WebP 用于网页试排。工作台为参考界面重新布光的宣传图，保留实际截图与操作实录。已在本地以 1440 和 390 像素宽度验证个人站模版，临时截图在 `.local/gallery-a/`。仅供审阅。

## 《一张相纸》· 方向 A 有声样片 · 2026-12-18

首版影片仅保留本地导出，可用[原版工程](../tools/portfolio/README.md)重建。

两版均为 16 秒、60 帧/秒、H.264、48 kHz AAC 立体声。用项目中的餐车原照、四张预制场景图和已认可的三张关键画面编排。机械动作与冲印过程为宣传动画。真实工作台的操作仍见原有实录，网页按选择调取预制二维结果。

| 秒 | 画面与剪辑 | 声音 |
| --- | --- | --- |
| 0–3.42 | 从车轮拉开，看见 1936 年纽约的相纸和切割垫，镜头跟进纸口 | 远处的车声、铃声和纸张滑动 |
| 3.42–5 | 红键沉下，灯亮后切到喷头沿导轨加速 | 按键回弹、马达起转 |
| 5–8.42 | 从木轮过渡到素组，沿同一轮轴拉开，四张涂装样片横移 | 扫过声和三次机械定位声 |
| 8.42–10.5 | 镜头沿着伞面、摊主、围裙和餐车移动焦点 | 电钢琴和拨弦低音 |
| 10.5–13.62 | 喷头左右换向，相纸卷曲后落下 | 马达随喷头左右移动，滚轮声落到纸边触桌 |
| 13.62–16 | 沿餐车招牌切回主视觉，保留片名与文案 | 开场旋律再现，尾音淡出 |

本地个人站模板只在浏览器内将短片临时设为 00:16 和 `sound: true`。桌面和手机模拟的截图在 `.local/film-a/`。未替换正式媒体。

## 方向 A · 首轮审阅 · 2026-12-18

[一张相纸](../output/关键画面/方向A-v1/01-一张相纸.png) · [车轮转场](../output/关键画面/方向A-v1/02-车轮转场.png) · [打印机出片](../output/关键画面/方向A-v1/03-打印机出片.png) · [制作记录与提示词](../output/关键画面/方向A-v1/制作记录.md)

以上是基于项目素材生成的视觉草案。主视觉从轮轴附近划分原照与旧化效果，转场突出木纹到素组的变化，出片用暖光表现相纸和机械材质。三张画面的视觉方向已经认可，原生宽 1585 或 1586 像素。个人站预览仅在本地浏览器中临时换图，未替换线上素材。

## 初版选片依据

以下保留第一轮评审时的设想。当前采用上方「用照片，玩模型。」版本。

- **建议主线**　固定同一辆街头餐车，沿着伞缘或车轮从原照切到涂装细节，最后让相纸从打印机里送出。用桌面材质、纸张摩擦和马达声串起镜头。
- **第一轮只看三张图**　以原照与成片的对照做封面，选一个能认出同一主体的微距镜头，再看相纸落在绿垫上的结果。同步检查作品集看样机里的缩略图与手机裁切。
- **已有材料**　优先复查餐车原照、四种状态、四种场景和带字幕的 42 秒操作实录。原有 12 秒实录留作流程参考。选片前确认对外使用来源，尚待核实的照片先不选。
- **说明边界**　网页按组合调取预制二维成片。自定义照片通过制作单交给 Skill，结果需要导回和人工复核。宣传镜头要避免让人误解为可实时生成三维模型。

## 可交互介绍页

[线上介绍页](https://everglowwwww.github.io/Photo2model/showcase/) · [在线体验](https://everglowwwww.github.io/Photo2model/) · [源码](https://github.com/everglowwwww/Photo2model)

启动 `npm start`，打开[本地介绍页](http://127.0.0.1:8124/showcase/)。[整页](qa/screenshots/showcase-full-2026-12-17.jpg) · [桌面首屏](qa/screenshots/showcase-desktop-2026-12-17.jpg) · [手机首屏](qa/screenshots/showcase-mobile-2026-12-17.jpg)

1. 拖动首屏相纸或按左右键翻片。点开后选[滑动对比](qa/screenshots/showcase-slider-2026-12-17.jpg)，拖动分界线或用左右键查看。单幅模式的放大镜在切换原照和成片时保留相对位置。构图有艺术调整，对比线展示各自画面，不做几何配准。
2. [旧版看样机](qa/screenshots/showcase-viewer-2026-12-17.jpg) 展示 12 秒拖入直印实录。当前本地看样机静音循环 16 秒宣传片，首屏可点播有声版。鼠标移入或暂停后可拖动进度条。左右键翻阅四个步骤，红键回到短片。另可打开 42 秒中文字幕影片。
3. 「试印一张」带入首屏原照。[试印](qa/screenshots/showcase-print-2026-12-17.jpg) 读取 64 种组合对应的 Skill 预制成片。选好涂装和场景，按打印键或用鼠标[拖入原照](qa/screenshots/showcase-drop-2026-12-17.jpg)。松手冲印，Esc 取消拖动。出纸后可对照、下载。收藏和自定义照片在完整工作台操作。
4. [成片展览](qa/screenshots/showcase-gallery-2026-12-17.jpg) 固定餐车地台比较涂装，再固定小店旧化状态比较场景。鼠标移入图片出现放大镜，触屏点开后可用放大镜按钮。

页头可暂停动效，也会读取系统减少动态效果选项。已发布至 GitHub Pages。下方两张车辆原照的外部来源仍待核对。

## 第一轮成果

[主视觉](../archive/showcase/初版-双相纸/图片/项目主视觉.jpg) · [样机演示](../archive/showcase/初版-双相纸/视频/样机演示-12秒.mp4) · [带字幕实录](../展示素材/03-操作实录/完整演示-中文字幕.mp4) · [V2 详情预览](../archive/showcase/初版-双相纸/排版预览/02-作品详情.jpg) · [全部素材说明](../展示素材/素材说明.md)

本轮将餐车双相纸作为列表封面，工作台实景放在第二张。看样机由内置 image_gen 生成[透明机身](../展示素材/05-作品集接入/photo2model/viewer.png)，[提示词](design/prompts/portfolio-viewer.md)和[适配样式](../展示素材/05-作品集接入/photo2model.css)分开保存。图集来自演示数据，浏览器录制和排版工具见[制作说明](../tools/portfolio/README.md)。

原版以老照片冲印为主题。发布文案请使用本页顶部的模型涂装版。

参考 [PulseRadar](https://everglowwwww.github.io/Pulse-Radar/showcase/) 的样机演示和可操作片段，让访客试印一张。沿用 [Design Collector](https://everglowwwww.github.io/Design-Collector/showcase/) 对短预览和完整操作片的分工，把成片展览留给有兴趣细看的访客。

## 可取用的原图

| 用途 | 原图与采用版本 | 画面重点 |
| --- | --- | --- |
| 作品卡片 | 街头餐车 · [原照](../library/hotdog/original/hotdog-original.jpg) / [旧化地台](../library/hotdog/outputs/weathered-diorama-v1.png) | 并排保留大伞、车轮、摊主和成片底座。横版错开两张相纸，窄版上下叠放。 |
| 状态四连图 | 同一餐车 · [素组](../library/hotdog/outputs/bare-diorama-v1.png) / [底漆](../library/hotdog/outputs/primed-diorama-v1.png) / [上色](../library/hotdog/outputs/painted-diorama-v1.png) / [旧化](../library/hotdog/outputs/weathered-diorama-v1.png) | 固定摄影棚地台，用伞面和车轮讲涂装。 |
| 场景四连图 | 街边小店 · [地台](../library/restaurant/outputs/weathered-diorama-v1.png) / [单体](../library/restaurant/outputs/weathered-studio-v1.png) / [工作台](../library/restaurant/outputs/weathered-workbench-v1.png) / [模型盒](../library/restaurant/outputs/weathered-box-v1.png) | 固定旧化状态，观察底座、背景与包装。 |
| 局部对照 | 小店 · [原照](../library/restaurant/original/restaurant-original.jpg) / [成片](../library/restaurant/outputs/weathered-diorama-v1.png) | 看柱后露出的第二个人。使用两张独立相纸对照，分别定位放大区域。 |
| 制作过程 | 旧日路口 · [初稿](../library/crossroads/outputs/weathered-studio-v1.png) / [修订稿](../library/crossroads/outputs/weathered-studio-v2.png) / [修订说明](../library/crossroads/generation/weathered-studio.repair1.txt) | 选择单体时，泥地会干扰主体。保留两车与路标，把泥路换成平整黑色展台。 |

两个纽约街景的原照由 Berenice Abbott 拍摄。署名和来源见[餐车记录](../library/hotdog/source.json)与[小店记录](../library/restaurant/source.json)。旧日路口、街角遗迹的原照外部来源待核对，先用于内部选片。64 张采用成片按[素材库](../library/README.md)的组合记录选取，另存的旧版只做过程对照。

## 制作进度

1. **先看缩略图。** 做一张 16∶10 餐车双相纸封面和一张工作台全景。在作品列表大小看能否认出前后变化。详情样机用象牙白机壳、琥珀灯与红键，分别保留无框画面和带机身的分享图。
2. **已录制两条路径。** 短版 12 秒拍拖入、出片、对比和收纳，保留 1.8 秒进纸与 2.4 秒出纸。长版 42 秒从原照夹开始，经选项、预览、打印到再次打开收藏，配独立中文字幕与固定字幕分享版。从打印片段另剪 4 秒循环 GIF。
3. **已拍摄界面。** 桌面有出片全景、翻照、选状态、选场景、打印预览、对照、归档和双夹全景。手机浏览器仿真有翻照、出片、对照。统一从[本轮图片](../展示素材/04-界面截图/)取用。
4. **给介绍页留出可以操作的素材。** 保留完整原照与成片、独立相纸、档案夹、机身和局部特写。悬停时只抬起当前相纸，拖开后露出原照。鼠标扫过四连图切换样片，移到灯柱显示放大镜。直接试印时，打印灯、喷头和纸张按工作台原有节奏运动。手机点按选择，减少动态效果时直接展示对照图。
5. **整理交付。** 为个人作品集准备 WebP 图集、两段 MP4、中文字幕、分享文案和角色说明。已在[接入资料](../展示素材/05-作品集接入/photo2model.json)填写介绍页和体验页的公开网址。

内置演示从 64 张预生成影像中取片。自定义照片另走[制作单、Skill 处理和人工复核](product/WORKFLOW.md)流程。作品集应将成片描述为微缩模型风格的图像，避免让观众误以为能实时生成可旋转的三维模型。
