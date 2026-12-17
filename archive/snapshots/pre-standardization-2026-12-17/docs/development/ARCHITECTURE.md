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

## 2026-12-17 界面细化与显式选片

`refinements.css`在原场景／流程样式后加载，保留既有贴图与俯视布局，统一纸面、档案标签、表单和按键反馈。机身红色键、移动端冲印键与机身纸签均打开`printDialog`；四份内置源在主组，自定义源在折叠组。`printSelection`只保存面板内草选，确认后才更新`state.loaded`并进入原有`runPrint`；不再从纸签误入内置照片的Codex制作单。未收录上传仍创建制作单。风格弹层按当前候选原照展示四种实际结果。

进纸／出纸共用printer上的`--print-width`与`--print-left`和1.38相纸比例；拖起原照后ghost也采用feeder实际视窗尺寸，鼠标抓取点按比例保持。相片内容使用contain，保留横竖幅。拖入时仅轻微提亮机身，已去除旧的虚线outline；不删除键盘focus-visible。

照片鼠标高光仅作用于局部相纸，按钮使用短按压反馈，无新增依赖。prefers-reduced-motion沿用原motion短路径，并关闭新增位移动画。主地址资料保留，自动交互测试在localhost隔离执行。

## 单张翻阅、字车与桌面物件

`app.js`的sourceIndex为当前翻阅位置；原照夹只渲染一张，点击循环翻页，Load photo才选为打印输入。printSelection仍是打印弹层草选，与翻阅互不代替。英文标题／中文副标使用独立节点，实际素材标题保持原数据。

字车窗口复用本项目机身图片：carriage-bed从原图右侧空闲导轨截取固定底图，覆盖原静止喷头；nozzle-head按喷头装配轮廓裁切，仅该节点横向往返，外窗和机身均不移动。仅打印时显示，WAAPI由finally取消，停止时隐藏。成片使用成对停顿关键帧推进。参考主页2.0的scripts/intro.js和scripts/contact.js，无媒体文件复用。

最后加载`desk.js`，在各物件根元素用独立translate叠加场景原变换；纸片与控件不触发物件拖动。直尺／笔刀是同一原始透明PNG的两个CSS裁切窗口，没有更改原图。物件位移以场景坐标保存到localStorage的p2m.desk.layout.v1，wide／stacked分别记录。拖动开始后捕获指针，释放／取消清理；键盘可微调。Reset只清零当前布局位移和叠放层级，不清照片、收藏、任务或风格。打印期间禁用归位与物件拖动。引入第7个普通运行脚本，无额外依赖。

原照夹前袋`::after`必须保留在相片前面，clip-path沿原PNG中62.8%至67.7%的袋口曲线描摹。相片可见影像下缘需高于袋口、相纸下缘需低于袋口，防止图片裁切与漂浮；工具栏在前袋之上，闭合封面在打开时隐藏。不要再次用display:none去掉前袋遮挡。标题锚点来自原标签24.1%至64%的水平范围。

直尺／笔刀的hover用transform抬起，持久化拖动仍用独立translate，两者不覆盖；prefers-reduced-motion移除抬起。页头增加About／Sound中文副标并统一22px主行、16px副行，Sound的内联b不应撑高行盒。

## 文案精简与承载物

2026-12-17后续决定覆盖早期双语副标：主场景不再显示独立说明。页头是品牌纸签与三图标开关座；袋签仅Originals／Prints，计数与重复标题保留为sr-only；主动作Load，上传为袋内图标。机身实体键用SVG，aria-label保留中文动作名。Finish／Scene纸卡只附图片及短名称；纸张上的DEMO章保留来源边界，高级制作单文案保留。

`#printActions`与手机按钮托板移入`.printer`。成片操作容器共用printOutlet的left／width／top及1.38相纸比例，按钮停靠相纸底边；手机托板附着机身底部，has-paper时隐藏。不要恢复机身旁悬空的操作文字。

`#toast`移入`.machine-readout`，仅主场景异常时覆盖纸签；打开弹窗时toast函数改把状态追加在当前纸表单中。正常loadPhoto、runPrint不弹出说明，desk reset仅图标反馈。隐藏页脚使用hidden，避免留下不可见的重复Tab入口。图标均有aria-label，辅助语义与制作单数据未删。

## 照片拖动与归档生命周期修复

2026-12-17后续修复：顶部操作与机身键恢复简短中文，覆写此前只用图标的决定；其余精简与承载物保持。

根因是出片自动归档计时器与photo pointer capture并发。旧版拖动副本仅在原节点pointerup／cancel处理，原节点被自动归档移除后副本会滞留。新`cancelPhotoDrag`统一清理副本、opacity、捕获与落点反馈；节点lostpointercapture／document pointerup与cancel／Escape／blur／pagehide／visibilitychange兜底。按住输出照片先暂停自动归档，弹层期间也暂停，空闲并停在出纸口时才重新计时。

桌面上的纸片用`#deskPrints .loose-print`承载原始photo-card及原`#printActions`，不把clone变成真实数据节点。`paperOnDesk`标记手动控制，`fitLoosePrint`维持与进纸相同尺寸并按场景坐标限位，resize重新匹配。`activeOutputCard`统一读取出纸口／桌面照片。`collect`先取消该照片的拖动；动画ghost在finally删除，renderOutput恢复控制键到机身并清空临时桌面槽。归位dock回出纸口；下一次打印仍先归档当前照片。自由照片的临时位置不写入持久库，显式收藏沿用IndexedDB原流程。

`showPrint`查看当前纸片只暂停收片，不再边查看边移除它；关闭对比后，出纸口照片恢复空闲收片，桌面照片继续手动控制。
