# Photo2Model 演示素材库

2026-12-16完成首版：**4张原照 × 4种制作状态 × 4种呈现形式＝64张独立成片**。现场按组合直接调用，不进行实时生成或滤镜换色。

| 编号 | 原照 | 来源 | 成片 |
| --- | --- | --- | --- |
| ruins | 街角遗迹 | 用户既有Skill开发素材 | 16 |
| crossroads | 旧日路口 | 用户既有Skill开发素材 | 16 |
| hotdog | 街头餐车，纽约，1936 | Berenice Abbott，Wikimedia Commons标注公共领域 | 16 |
| restaurant | 餐馆／理发店门面，纽约，1935 | Berenice Abbott，Wikimedia Commons标注公共领域 | 16 |

## 文件约定

每个照片编号下：`original/`保留原照字节；`source.json`记录来源、许可元数据、主体与相机蓝图、裁切决定和不确定性；`outputs/`保存每个组合的版本化PNG；`generation/`保存配置、精确Prompt、参考角色及修订指令。当前采用版本以各组合JSON中的`output`为准，不按文件名猜测。

[完整索引](manifest.json) · [64项完成清单](generation/queue.json) · [实际验收报告](../docs/qa/reports/library-64.json)

57张当前采用结果由本轮内置`image_gen`按Photo2Model规则独立生成，7张复用本项目历史生成结果。4张早期结果经一次针对性修订，全部旧版保留；共68份输出版本文件。旧日路口早期室外无完整底座的图片不计入本库64项，原文件仍保留在旧素材中。另1张缺关联原照的独立档案样张不计入64项。

## 来源与解释

- 新增两张历史原照的页面、作者、日期、下载URL、公共领域元数据及SHA256随各自`source.json`保存。原有两张的外部权属未独立核实，保留既有本地来源说明。
- 原照裁切部分按可见片段／建筑切面保留，不把不可见部分作为历史事实补造；店面人物的遮挡关系保留。
- 本库经过艺术Demo范围视觉复核；色彩、小字、人物细节、不同结果间的几何仍有近似，不承诺历史或工程复原准确。

## 后续维护

新增或替换结果时保留旧版，更新对应组合JSON的`output`、摘要、精确指令和复核记录，再执行：

```sh
npm run build:library
npm run check
npm test
```

`tools/build-library.py`只将`accepted_for_demo`的选定版本编入`src/scripts/library-catalog.js`；正式构建要求4×16全部覆盖。`tools/prepare-library.cjs`用于新一轮系列的初始指令准备，不调用生成工具；不要用它覆盖已经记录好的实际生成指令。
