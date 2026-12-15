# 拟物化素材 SOP · v3

参考个人主页2.0的素材／文字／交互分层方式，使用本项目独立素材。用户已授权恢复首版打印机的机械感，缩小两侧闭合收纳并增强叠层。

## 当前视觉基准

v3物件与布局已获认可；桌面新增深胡桃木试样，原中等灰绿切割垫和暖白网格保持。左原照夹／中打印机／右成片夹，1440×900基准。保留平面拟物、俯视闭合照片夹、待机不露照片、打印上进下出；纸层与接触阴影表达厚度，不增加夸张透视。最新说明 `archive/revisions/REVISION_V3.md`。

## 素材

两只新夹由**内置 Image Gen**生成，真实RGBA，无CLI/API、无像素编辑。实际提示词、输入角色、原始生成路径保存在 `prompts/`，累计16份提示词记录。所有消费图片均复制到项目内。

| 当前素材 | 用途／依据 |
| --- | --- |
| `assets/backgrounds/workbench.png` | 保留已确认的背景与网格；`docs/design/prompts/asset-workbench.md` |
| `assets/objects/printer.png` | 恢复1750×899首版机械透窗／滚轴／侧旋钮；`docs/design/prompts/asset-printer-and-paper.md` |
| `assets/objects/source-wallet-v3.png` | 1495×1052，俯视闭合横向牛皮纸暗扣夹；`docs/design/prompts/source-wallet-v3.md` |
| `assets/objects/collection-wallet-v3.png` | 1495×1052，俯视闭合横向棉纸暗扣夹；`docs/design/prompts/collection-wallet-v3.md` |
| `assets/objects/source-wallet.png` | 原照夹展开时的纸夹实体，配照片叠层与前袋遮罩；`docs/design/prompts/asset-wallets.md` |
| `assets/objects/photo-paper.png` | 相纸，图片和落款独立装配 |
| `assets/objects/desk-tools.png` | 保留钢尺和模型刀 |

新夹位图的闭合边、折痕、暗扣与纸纤维均来自生成图。展示层用 `inset(7.6% 3.3% 7.9% 3.1% round 16px)`隐藏外围极淡碎点；源alpha未作清理，不宣称原始文件完全无碎点。影子置于裁切图的外层，避免轮廓裁切连同投影被切掉。

## 装配

1. 素材层：690px主机居中；两侧300px照片夹略低，牛皮纸逆时针4度、棉纸顺时针3度，底层纸夹轻微错位。统一左上光、右下接触与软阴影。
2. 内容层：纸签上动态文字、数量、照片与落款独立；文字不烧进图片。
3. 交互层：实体按钮使用 `printer.coordinates.json` 的首版锚点；原照夹与收藏夹均为语义按钮。手机另提供44px高文字操作。

进纸容器在主机后方，出纸容器在下槽前方；用overflow裁切实际相纸，通过位移动画表达进出。纸张仅在打印／出片阶段存在，归档后销毁。源夹展开时，前袋位图遮住相纸下缘，营造插在夹里的感觉。

## 状态与边界

- 默认两夹闭合、进出纸为空；开夹选片，选后收起。
- 打印期间原照从顶部送入，再从底部吐出预制成片。
- 拿起、手动／拖动／自动归档后恢复空机；收藏可重开。
- 样张组合不变；任意上传仍仅在本机预览。
- v1／v2资源保留；v2源码和报告在 `archive/v2/`。本轮实际验证范围及未重测项见根目录 `docs/qa/README.md`。

## 胡桃木试样

`assets/backgrounds/walnut-desktop.png`由内置Image Gen制作，实际完整提示词在 `docs/design/prompts/walnut-desktop.md`。原背景的切割垫图像以原坐标裁切展示，下面增加独立木纹图层；不重新生成或调色绿垫。桌面使用四边圆角轮廓，手机沿图像裁切后的上下边界显示。当前默认深木，`?desk=light`隐藏木纹层并恢复原整张背景与深色文字；新材质尚待用户选择。

## 左右布局调整 · 2026-12-15

按用户新构想，既有材质不再生成；左侧两夹宽312px上下摆放，右侧主机宽850px。入纸遮罩高度125px，出纸区域宽主机32%、位于34%横向位置，保持纸张与实体槽口居中。打印机标签／按键仍按同一位图百分比锚点定位。原三栏以`?layout=three`保留；最新坐标以CSS的`[data-layout="split"]`规则为准，前文690px三栏记录属于历史。

## 功能可视化 · 2026-12-15

本轮没有生成或编辑位图。保留左右布局与材质，去掉工作台可视分区／操作说明，功能集中到机身按钮、纸签入口与打开的纸面表单。新增交接制作单、导入图对比、人工检查和本地版本，不把预制样张当成实时生成。说明见 `docs/product/WORKFLOW.md`；现行截图 `docs/qa/screenshots/desktop-workflow-final.jpg`。
