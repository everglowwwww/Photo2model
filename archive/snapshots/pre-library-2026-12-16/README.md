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
assets/                  当前界面实际使用的图片、字体与坐标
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

1. 打开原照夹，选择示例或放入自己的照片；夹内照片拖到打印机可直接进入流程。
2. 用机身按钮独立选择四种制作状态与四种呈现形式。默认组合为旧化成品＋摄影棚地台。
3. 已有演示样张的组合可直接体验出片；其他组合打开制作单。点击机身纸签也可进入制作单。
4. 确认画框裁切的处理方式；近似补全或省略须明确对象。导出 ZIP，附加到 Codex 对话并发送“请使用 $photo2model 按制作单生成”。也可复制指令并同时附加原照。
5. 导入成片后对照原照检查，可保留多个版本、导出最多两次针对性修订单，再出片与收藏。

页面负责配置、交接和管理，不直接调用生成服务，也不自动识别或验收图像。演示样张明确标识。详见[功能流程](docs/product/WORKFLOW.md)。

上传照片、制作单、检查进度、版本和收藏保存在当前浏览器的 IndexedDB；同一浏览器、同一地址刷新可恢复。`localhost` 与 `127.0.0.1` 是两个资料空间。清除网站数据会清除本地资料，没有云同步，重要内容请保留原文件和导出包。

## 后续修改

- 选项与样张：`src/scripts/catalog.js`；交互：`src/scripts/app.js`。
- 制作单与ZIP：`src/scripts/skill-core.js`；存储：`src/scripts/store.js`。
- 场景样式：`src/styles/app.css`；表单与隐藏说明：`src/styles/workflow.css`。
- Skill源：`skills/photo2model/`。修改后执行 `npm run sync:skill`，再检查和测试。运行快照不会自动跟随本机已安装Skill变化。

旧三栏 `?layout=three` 和浅木 `?desk=light` 仍可回看。历史源文件为当时的项目根目录布局，不能直接当新页面运行，见[归档说明](archive/README.md)。

仓库目标：[everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。Git同步进展以 [PROJECT_STATUS.md](PROJECT_STATUS.md) 为准；本项目没有部署配置。
