# 开发架构

更新：2026-12-17。原生 HTML、CSS 与普通延迟脚本，没有模块加载器、服务端生成 API 或前端构建依赖。根目录 `index.html` 仍是完整工作台。

## 独立产品介绍页

[showcase/index.html](../../showcase/index.html) 共用下表前两份数据脚本，再加载 [showcase.js](../../src/scripts/showcase.js)，单独使用 [showcase.css](../../src/styles/showcase.css)。选片、预览和试印状态只保留在页面内，不访问工作台的浏览器数据库。相对路径允许整个仓库挂在站点子目录。

缩略图与机壳在 `assets/showcase/`，影片与界面静帧在 `展示素材/`，完整图和下载按生成目录的映射从 `library/` 载入。素材替换步骤见[工具说明](../../tools/portfolio/README.md)。本地预览服务支持 MP4 单段字节范围请求，方便拖动进度条。

## 静态发布

工作台和介绍页共用一份静态发布目录，在仓库名对应的子路径下运行。用 [build-pages-tree.py](../../tools/build-pages-tree.py) 从指定 Git 提交选出两个 HTML 入口、脚本与样式、贴图与字体、采用版本的原照与成片、看样机静帧、七张图集及其独立看图页、16 秒宣传片与 42 秒实录，同时保留旧版直链。发布目录还保留字体许可和原照来源记录。新增运行资源时同步检查脚本的文件选择，详见[发布说明](GIT.md)。

## 工作台运行模块与加载顺序

| 顺序 | 文件（均在 src/scripts） | 职责 |
| --- | --- | --- |
| 1 | [catalog.js](../../src/scripts/catalog.js) | 制作状态／呈现选项和兼容历史样张 |
| 2 | [library-catalog.js](../../src/scripts/library-catalog.js) | 生成文件；四原照与 64 组合映射 |
| 3 | [skill-modules.js](../../src/scripts/skill-modules.js) | 生成文件；项目 Skill 的 Prompt／Repair 块和源指纹 |
| 4 | [skill-core.js](../../src/scripts/skill-core.js) | 组合编译、裁切约束、修订次数及 ZIP |
| 5 | [store.js](../../src/scripts/store.js) | IndexedDB 读写与内存回退 |
| 6 | [app.js](../../src/scripts/app.js) | 选片、表单、打印、照片拖放、版本与归档 |
| 7 | [desk.js](../../src/scripts/desk.js) | 五物件拖动、边界、键盘移动、保存与归位 |

样式按 `app.css → workflow.css → refinements.css` 加载。前者负责场景基底、缩放和定位，中间层负责功能表单，最后一层负责当前纸面、控件、袋口遮挡及细节覆盖。保留此顺序；本轮整理未合并覆盖规则，避免改变已认可的视觉。

HTML／catalog 路径相对于根入口；CSS 图片路径相对于样式文件，使用 `../../assets/`。本地服务发送 no-cache；修改运行资源时也维护入口版本参数，防止旧服务缓存。

## 演示库与 Skill 的边界

`library/manifest.json` 索引四张原照；每个照片目录保存 `original/`、`source.json`、`generation/` 和 `outputs/`。组合 JSON 指定采用版本、摘要、实际指令、参考角色和复核状态，不能按文件名猜测采用版本。

`npm run build:library` 校验完整覆盖、已复核状态和图片摘要，再生成 `library-catalog.js`。运行时直接用静态映射出片，不读取生成工具、不调用模型。成片库是只读内置集合，收藏与制作单为浏览器本地数据。

Skill 规范源在 `skills/photo2model/`。`npm run sync:skill` 提取项目源并生成 `skill-modules.js`；不会自动跟随本机已安装 Skill 变化。自定义照片由网页组装制作单，用户将 ZIP 交给 Codex 执行，再导入成片人工复核。详见[功能流程](../product/WORKFLOW.md)与[工具说明](../../tools/README.md)。

## 状态与存储

| 位置 | 内容 |
| --- | --- |
| IndexedDB `Photo2ModelWorkbench`，schema 1 | `photos`／`prints`／`tasks`；原始 Blob、导入版本、检查与收藏 |
| localStorage `p2m.workbench.v1` | 当前选片、状态／场景、声音偏好 |
| localStorage `p2m.desk.layout.v1` | 五物件的 `wide`／`stacked` 分别摆放 |
| 页面内存／Blob URL | 当前拖动、弹层草选、桌面临时成片和显示 URL |

`sourceIndex` 只控制原照翻阅；`printSelection` 是打印弹层草选，确认后才更新 `state.loaded`。弹层操作、照片拖放和整物件拖动分别处理，避免点击控件时带动物件。

不同地址隔离存储；不改变数据库名、schema 和来源地址来做目录整理。仓库不包含用户浏览器数据库。归位只重置当前布局并将临时成片送回出纸口，不清除上传、收藏、任务或风格。

## 视觉与动画约束

- 胡桃木铺满 `.viewport`，切割垫和物件在 `.scene` 内等比缩放。`fitScene` 使用可用 clientWidth，ResizeObserver 跟随尺寸变化。窄屏与竖屏平板采用纵向，矮横屏可滚动。
- 主场景文字绑定实物：顶部「归位／声音／关于」、机身及手机托板「状态／场景／打印」、袋签 Originals／Prints。详细说明在信息页和高级制作单；错误附纸签／当前表单，不恢复悬空说明。
- 原照夹 `::after` 是真实前袋遮挡；clip-path 沿原 PNG 袋口曲线，相纸下缘入袋、可见影像完整。打开时隐藏闭合封面，不去掉前袋层。
- 进纸、出纸与拖起照片共用 `--print-width`／`--print-left` 和 1.38 相纸比例，图片 contain。拖入仅轻微提亮，保留键盘 focus-visible。
- `.carriage-bed` 是固定导轨底图，`#nozzleHead` 仅裁切喷头装配轮廓并横向移动；机身、导轨和滚轮不移动。打印有分段走纸和工作灯，结束在 finally 中取消 WAAPI 并隐藏喷头。
- 工作灯覆盖层按1750×899原图的灯罩内沿x1143／y288／67×45换算百分比，保留透明留边坐标。光效只以透明度脉冲调亮灯罩纹理；装片短闪选择器排除is-printing，运行时持续闪烁，减少动态效果时稳定常亮，结束恢复透明。
- 物件拖动用独立 translate；尺刀 hover 用 transform，避免相互覆盖。打印期间锁定五物件拖动与归位。支持 prefers-reduced-motion。

## 照片的拖动与归档生命周期

输出照片按下即暂停自动收片，查看弹层也暂停。`cancelPhotoDrag` 统一清理拖动副本、opacity、pointer capture 与落点反馈；lostpointercapture、document 释放／取消、Escape、blur、pagehide、visibilitychange 均有兜底，避免原节点移除后留下不可交互影子。

`#deskPrints .loose-print` 保存真实照片节点和 `#printActions`，不能用 clone 代替真实节点。`paperOnDesk` 标记手动控制，`activeOutputCard` 统一读取桌面／出纸口照片，`fitLoosePrint` 处理等尺寸与边界。临时桌面位置不持久化；显式收藏仍使用原 IndexedDB 流程。

归位经 `dockOutput` 将纸片送回出纸口；下次打印先归档当前照片。归档动画副本在 finally 删除；`renderOutput` 还原按键位置并清空临时槽。只有空闲且停靠出纸口的照片恢复自动收片计时。

## 维护与验证

先查[源码导航](../../src/README.md)和[工具说明](../../tools/README.md)。修改后执行 `npm run check`、`npm test`；交互改动补本地 HTTP 代表流程验证。生成目录过期时先查差异，再从源生成。

本轮整理的逐字保护基线及复查命令见[整理记录](STANDARDIZATION.md)。2026-12-15 的旧 `--organization` 参数只比较当日整理前 JS，后续交互已更新，不作为当前通用检查。

旧架构与历次决定原文保存在[整理前快照](../../archive/snapshots/pre-standardization-2026-12-17/docs/development/ARCHITECTURE.md)。文本／代码检查不证明图像几何或材质质量，浏览器仿真也不等于真机和 Safari 验证。
