# 开发架构

## 页面与模块

根目录 `index.html` 按顺序加载：

1. `src/scripts/catalog.js`：制作选项与保留的历史样张；随后加载`library-catalog.js`，提供当前4张内置原照与64组合映射。
2. `src/scripts/skill-modules.js`：由项目内Skill源生成的静态Prompt／Repair块。
3. `src/scripts/skill-core.js`：当前组合编译、裁切约束、修订上限、ZIP。
4. `src/scripts/store.js`：IndexedDB三个表：photos、prints、tasks。
5. `src/scripts/app.js`：状态、对话框、上传、打印动画、归档和版本操作。

原生普通脚本，无模块加载器、服务端API或构建运行时。`src/styles/app.css` 负责固定场景、缩放和物件位置；`src/styles/workflow.css` 负责表单、移动端及屏幕阅读器文字。CSS对图片的引用从自身目录解析，因此使用 `../../assets/`。

页面和catalog中的 `assets/` 路径相对于根入口。目录调整未改变HTML内既有控件ID、运行JS逻辑、存储数据库名或浏览器地址，所以现有浏览器资料不因这次整理迁移。

## Skill的源与快照

规范源在 `skills/photo2model/`，与整理前已安装的用户Skill逐字相同。`tools/sync-skill-modules.py` 默认读取项目内源，生成 `src/scripts/skill-modules.js`，同时记录源文件指纹。

```sh
npm run sync:skill
python3 tools/sync-skill-modules.py --check
```

`--skill-dir` 可显式指定另一个源以对比和导入。同步后检查具体diff，再运行核心测试；不要直接修改生成文件。运行时只组装当前选择的一个状态与一个呈现模块，页面不会执行模型生成或主体分析。

## 本地资料

- IndexedDB：`Photo2ModelWorkbench`，当前schema版本1，表为photos／prints／tasks。
- localStorage：`p2m.workbench.v1`，保存当前照片、两项选择与声音偏好。
- Blob URL仅供当前页面显示；原始Blob保存在IndexedDB，刷新时重新创建URL。
- 制作单ZIP中保存配置、原照、编译指令；修订单另包含当前结果与指定修订块。

不同来源地址隔离存储。仓库不含浏览器数据库或用户后来上传的照片。

## 修改入口

| 修改目标 | 文件 |
| --- | --- |
| 样张／选项文案 | [catalog.js](../../src/scripts/catalog.js) |
| 交互与状态流程 | [app.js](../../src/scripts/app.js) |
| Prompt组装与ZIP | [skill-core.js](../../src/scripts/skill-core.js) |
| 本地保存 | [store.js](../../src/scripts/store.js) |
| 物件布局 | [app.css](../../src/styles/app.css) |
| 制作／复核表单 | [workflow.css](../../src/styles/workflow.css) |
| Skill规则 | [SKILL.md](../../skills/photo2model/SKILL.md) |
| 素材来源 | [credits](../design/credits.md) |

## 验证

`npm run check` 检查运行资源、活动文档链接、DOM ID、JS语法、Skill快照以及历史原始媒体是否存在。`npm test` 验证16组合路由、确认约束、盒面规则、修订上限与ZIP结构。整理阶段额外使用 `python3 tools/check-project.py --organization` 比较运行JS与整理前的逐字一致性；未来改功能时不需要这个仅用于整理的标志。

交互变更还应在本地HTTP下执行相关代表流程。文本／代码检查不证明图片的几何和材质质量。

## 视窗与交接维护

木纹背景放在.viewport，切割垫／工具／物件在.scene内等比缩放。fitScene按可用clientWidth计算，ResizeObserver跟随滚动条宽度变化；手机及1024px以内竖屏使用纵向布局，矮横屏允许滚动。修改样式和app.js时更新index.html中资源的版本参数，避免旧预览服务缓存；tools/serve.py新启动的服务另带no-cache响应头。

内部照片拖放同时命中机身和上方feedTarget；loadPhoto提供反馈，拖入后runPrint路由至样张或制作单。Finder文件拖放共用addLocalPhoto校验／存储逻辑。ZIP里的“在Codex中运行.md”仅提供交接说明，不自动调用Codex。

## 当前预生成演示库

library/manifest.json索引四张原照，每个照片目录保存original、source.json、outputs和generation。tools/build-library.py校验已复核记录、实际图片摘要及4×16完整覆盖，输出静态library-catalog.js；运行时不读取生成工具或调用API。app.js优先采用该库的原照和映射，保留自定义照片和既有收藏数据库。成片库是只读内置集合，我的收藏／制作单为原有本机数据。图片在相纸和对比页使用contain，成片库缩略图延迟加载；不做像素滤镜假造状态。
