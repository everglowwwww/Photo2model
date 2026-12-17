# Photo2Model · 影像微缩工作台

[浏览产品介绍](https://everglowwwww.github.io/Photo2model/showcase/) · [打开在线工作台](https://everglowwwww.github.io/Photo2model/)

一个把老照片转译成微缩模型摄影的本地 HTML 作品集 Demo。胡桃木桌面、绿色切割垫、左侧双档案夹与右侧打印机，组成可以翻阅、拖放和冲印的复古工作台。

![当前工作台](docs/qa/screenshots/drag-fixed-desktop.jpg)

内置 **4 张原照 × 4 种制作状态 × 4 种呈现形式＝64 张独立成片**，提前使用 Photo2Model Skill 制作。演示时直接调用对应结果，不需要等待生成服务。自定义照片另有 Codex 制作单交接流程。

## 本地运行

需要 Python 3.10+；开发检查与测试另需 Node.js 18+。无需安装前端依赖或构建。

```sh
python3 tools/serve.py --port 8124
```

也可执行 `npm start`。同一服务提供两个独立入口。

- [产品介绍页](http://127.0.0.1:8124/showcase/) 可翻看相纸、播放演示、试印样片和比较涂装与场景。见[整页预览](docs/qa/screenshots/showcase-full-2026-12-17.jpg)与[素材说明](docs/PORTFOLIO.md)。
- [完整工作台](http://127.0.0.1:8124/) 可操作档案夹、打印机、收藏与自定义制作单。

```sh
npm run check
npm test
```

线上通过 GitHub Pages 公开访问。本地使用 HTTP 预览，未验证双击 HTML 的 file 协议。发布记录和更新步骤见[Git 与发布](docs/development/GIT.md)。

## 体验流程

1. 打开 Originals，一次翻阅一张照片；点击照片或左右箭头切换，按 Load 装片。
2. 用打印机的「状态／场景」选择风格，按「打印」选择原照、预览并确认。也可将原照直接拖入打印机冲印。
3. 上方送纸、喷头往返、下方出片。成片可点击对比、下载、拖到桌面，或收进 Prints。
4. Prints 中可筛选 64 张内置成片、再次打印，或查看自己的收藏和制作单。

两只档案夹、打印机、尺子和笔刀均可拖动；聚焦后可用方向键微调，Shift 加速。顶部「归位」恢复当前布局摆放，打印时暂时锁定。声音可切换，支持系统减少动态效果设置。

上传、制作单、版本及收藏保存在当前浏览器；宽屏与竖屏物件摆放分别保存。桌面上暂放的成片需收进 Prints 才成为持久收藏。`localhost` 与 `127.0.0.1` 的资料相互独立；清除网站数据会清除本机资料，没有云同步。

## 目录与维护入口

```text
photo2model-demo/
├── index.html              原工作台入口
├── showcase/index.html     作品集产品介绍页
├── 展示素材/               看样机、操作实录与作品集接入素材
├── src/                    运行代码：scripts / styles
├── assets/                 桌面贴图、物件、字体和兼容历史样张
├── library/                原照、64 成片、来源、提示词和版本
├── skills/photo2model/     项目内 Skill 源文件
├── tools/                  启动、校验、目录生成与素材登记
├── tests/                  Skill 编译／ZIP、素材库测试
├── docs/                   product / development / design / qa
├── archive/                历史源码、旧素材、文档快照与整理清单
├── PROJECT_STATUS.md       当前进展、决定与后续事项
└── AGENTS.md               协作约定
```

| 要做什么 | 从哪里开始 |
| --- | --- |
| 修改页面、交互或样式 | [开发架构](docs/development/ARCHITECTURE.md) · [源码导航](src/README.md) |
| 增补原照与风格成片 | [素材库维护](library/README.md) |
| 修改 Skill 和生成快照 | [工具说明](tools/README.md) |
| 查看当前验收和历史证据 | [QA](docs/qa/README.md) |
| 查设计素材的制作与来源 | [素材 SOP](docs/design/ASSET_SOP.md) · [来源与许可](docs/design/credits.md) |
| 确认 GitHub 同步范围 | [Git 说明](docs/development/GIT.md) |

[完整文档导航](docs/README.md) · [功能流程](docs/product/WORKFLOW.md) · [项目台账](PROJECT_STATUS.md) · [历史归档](archive/README.md)

生成文件 `src/scripts/library-catalog.js` 和 `src/scripts/skill-modules.js` 不手改，分别由 `npm run build:library` 和 `npm run sync:skill` 生成。保留既有素材和输出版本，不从浏览器导出私人资料进仓库。

仓库：[everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。同步状态以台账和实际远端为准；当前 HTML Demo 不自动运行 Codex 或调用图像生成 API。微缩图像属于艺术解释，不承诺历史或工程复原精度。
