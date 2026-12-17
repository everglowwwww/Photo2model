# Photo2Model · 影像微缩工作台

把老照片转译成微缩模型摄影的本地 HTML 工作台。左侧收纳原照与成片，右侧打印机承载制作选项；胡桃木、绿色切割垫和物件材质保持当前版本。

![工作台](docs/qa/screenshots/desktop-workflow-final.jpg)

## 启动与检查

需要 Python 3.10+；开发检查与测试另需 Node.js 18+。没有前端构建或安装依赖。

```sh
python3 tools/serve.py --port 8124
```

访问 <http://127.0.0.1:8124/>。也可使用 `npm start`。如果原服务已经在运行，直接打开原地址即可。

```sh
npm run check
npm test
```

`index.html` 仍是根目录入口。浏览器工具未自动验证 file 协议；使用本地 HTTP 能获得本轮已验证的存储与制作单打包行为。

## 项目目录

```text
index.html               页面入口
src/scripts/             页面交互、数据目录、Skill运行快照、制作单编译和存储
src/styles/              场景布局与功能表单
assets/                  工作台物件、字体与历史示例
library/                 4份原照、64份成片、来源、蓝图、精确指令与版本
skills/photo2model/       项目内的Skill源文件和提示词模块
tools/                  开发工具：启动、检查、同步Skill
tests/                  核心行为测试
docs/product/           功能与Skill的映射
docs/development/       架构、开发入口与Git说明
docs/design/            素材SOP、来源、概念图与16份生成提示词
docs/qa/                当前验收、截图、结果JSON与导出证据
 archive/                历史版本、旧素材、旧截图和迁移清单
PROJECT_STATUS.md        当前进展与历史决定
```

[完整目录导航](docs/README.md) · [开发架构](docs/development/ARCHITECTURE.md) · [当前验收](docs/qa/README.md) · [素材来源](docs/design/credits.md)

## 使用

1. 打开原照夹，一次查看一张原照。点击照片或左右箭头切换，按Load装片，也可拖照片到打印机。
2. 在机身上独立选择制作状态和呈现形式；全部16种组合均有对应的预生成成片。
3. 按红色打印键，在选片面板确认原照、制作状态和呈现形式，查看对应成片预览后开始冲印。也可直接拖原照到打印机出片。自定义照片单独收在「自己的照片」，需走制作单流程。
4. 打开成品夹，默认进入64张成片库；按原照、制作状态和呈现形式筛选。点开可对比原照、再次打印或收藏。“我的收藏”保留历史示例和本机收藏，“制作单”保留待办。

[素材库与来源](library/README.md) · [成片库实拍](docs/qa/screenshots/library-desktop.jpg)

内置结果提前用Photo2Model Skill制作并保存；演示时不实时生成，也不请求生成API。自己的照片可通过机身纸签导出制作单，交给Codex运行Skill，再导入图片复核；这条扩展流程仍保留。详见[功能流程](docs/product/WORKFLOW.md)。

上传照片、制作单、检查进度、版本和收藏保存在当前浏览器的 IndexedDB；同一浏览器、同一地址刷新可恢复。`localhost` 与 `127.0.0.1` 是两个资料空间。清除网站数据会清除本地资料，没有云同步，重要内容请保留原文件和导出包。

## 后续修改

- 制作选项与历史样张：`src/scripts/catalog.js`；交互：`src/scripts/app.js`。
- 当前演示库：`library/`；维护后运行`npm run build:library`，生成`src/scripts/library-catalog.js`。
- 制作单与ZIP：`src/scripts/skill-core.js`；存储：`src/scripts/store.js`。
- 场景样式：`src/styles/app.css`；表单与隐藏说明：`src/styles/workflow.css`；纸张、圆角双语样片卡与控件：`src/styles/refinements.css`；五物件拖动与顶部Reset desk：`src/scripts/desk.js`。
- Skill源：`skills/photo2model/`。修改后执行 `npm run sync:skill`，再检查和测试。运行快照不会自动跟随本机已安装Skill变化。

旧三栏 `?layout=three` 和浅木 `?desk=light` 仍可回看。历史源文件为当时的项目根目录布局，不能直接当新页面运行，见[归档说明](archive/README.md)。

仓库目标：[everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。Git同步进展以 [PROJECT_STATUS.md](PROJECT_STATUS.md) 为准；本项目没有部署配置。

## 桌面互动

可拖动两只档案夹、打印机、直尺和笔刀；顶部Reset desk恢复初始位置。也可聚焦物件后按方向键移动5px，Shift加速。宽屏与竖屏的摆放分别在本机保存。打印时锁定物件拖动与归位，完成后恢复。动画参考个人主页2.0的字车往返与分段走纸；支持减少动态效果。

最近细节修订：页头副标对齐；原照夹恢复前袋遮挡，相片下缘收在袋口后；打印仅活动喷头；尺子与笔刀新增悬停抬起与金属反光。当前截图与验证见docs/qa/README.md，尚未推送本轮修订。

当前界面已精简：文字仅保留在品牌纸签、袋签、相纸、实际按键与选项纸卡上。图标操作均保留可访问名称；详细说明由信息入口打开。正常出片和归位不再显示悬空提示，功能与64张预生成库保持。

当前顶部使用“归位／声音／关于”，打印机按键为“状态／场景／打印”。成片可以从出纸口拖到桌面，松手后仍能点击查看、继续拖动，或收进Prints。拖动时暂停自动收片；落到桌面的照片保持手动控制。点击归位可回到出纸口，收进成品夹后持久收藏。
