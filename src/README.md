# 运行代码导航

完整工作台从根目录 [index.html](../index.html) 打开，作品集介绍从 [showcase/index.html](../showcase/index.html) 打开。两者均用原生延迟脚本。修改前阅读[开发架构](../docs/development/ARCHITECTURE.md)。

| 目录／文件 | 维护职责 |
| --- | --- |
| scripts/catalog.js | 选项定义、旧样张与兼容映射 |
| scripts/library-catalog.js | **生成文件**；源在 library，执行 npm run build:library |
| scripts/skill-modules.js | **生成文件**；源在 skills/photo2model，执行 npm run sync:skill |
| scripts/skill-core.js | Prompt 编译、裁切约束、修订单与 ZIP |
| scripts/store.js | photos／prints／tasks 本机持久化 |
| scripts/app.js | 照片／表单／打印与归档工作流 |
| scripts/desk.js | 档案夹、打印机、尺刀拖动与归位 |
| styles/app.css | 场景基底、缩放、物件布局 |
| styles/workflow.css | 功能表单与辅助语义 |
| styles/refinements.css | 当前纸面／控件／袋口／细节覆盖，最后加载 |
| scripts/showcase.js、styles/showcase.css | 仅介绍页加载，负责翻片、看样机、试印与放大镜 |

不改变脚本和样式的加载顺序；不为整理而改控件 ID、存储键或本地地址。运行代码里不放生成源图、截图或历史备份，分别存 assets／library、docs/qa、archive。

修改后执行 `npm run check` 和 `npm test`；交互修改补本地 HTTP 代表流程。当前打印机只移动喷头、照片使用真实节点落桌、归位保留用户资料，这些约束见架构文档。
