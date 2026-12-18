# Photo2Model · AI 模型涂装工作台

**[浏览产品介绍 ↗](https://everglowwwww.github.io/Photo2model/showcase/)** · **[打开在线工作台 ↗](https://everglowwwww.github.io/Photo2model/)** · [观看 42 秒操作演示](https://everglowwwww.github.io/Photo2model/展示素材/视频/完整演示-中文字幕.mp4)

**用照片，玩模型。** 没有喷笔、漆料或合适的喷涂空间，也能体验「AI 撸胶」。Photo2Model 用 AI 把照片里的车、人物或建筑做成模型照。你可以保留素组的塑料本色，试试底漆，给车身上色，或让车轮和招牌带上磨损的痕迹。

- **试试涂装**　用四张内置照片切换四种涂装和四种场景，直接对比 64 张预制模型照。
- **用自己的照片**　在工作台上传照片，导出制作单交给 Codex 里的 Photo2Model Skill 生成，再导回图片。成片是 PNG 模型照。

[观看 16 秒宣传片](https://everglowwwww.github.io/Photo2model/展示素材/视频/用照片玩模型-16秒.mp4) · [浏览七张展示图](https://everglowwwww.github.io/Photo2model/output/静态图集/模型涂装-v2/看图.html) · [查看图集总览](展示素材/01-作品图集/图集总览.jpg)

[![Photo2Model 用照片玩模型，同一辆餐车的素组、上色和旧化效果](展示素材/05-作品集接入/photo2model/model/1.webp)](https://everglowwwww.github.io/Photo2model/showcase/)

## 同一辆餐车，换种涂装

[翻开第一张相纸](https://everglowwwww.github.io/Photo2model/showcase/)，看看 Berenice Abbott 在 1936 年拍下的纽约街头。点开相纸，选择「滑动对比」，左右拖动分界线，对照伞面和车轮的变化。切回单张照片，再用放大镜看看轮辐和摊主的围裙。

| 滑动对比原照与成片 | 拖入原照直接冲印 |
| --- | --- |
| [<img src="docs/qa/screenshots/showcase-slider-2026-12-17.jpg" width="410" alt="原照与微缩成片之间的对比滑杆">](https://everglowwwww.github.io/Photo2model/showcase/) | [<img src="展示素材/03-操作实录/冲印预览.gif" width="363" alt="打印机送入原照，喷头往返，底部送出微缩成片">](https://everglowwwww.github.io/Photo2model/showcase/#lab) |

1. **[试试涂装](https://everglowwwww.github.io/Photo2model/showcase/#lab)**　选「街头餐车」「旧化」「地台」，点击「开始冲印」。用鼠标时，也可以把原照缩略图直接拖到绿色切割垫上。
2. **[比较四种涂装](https://everglowwwww.github.io/Photo2model/showcase/#gallery)**　从素组看到旧化，留意伞面的字迹和车轮上的磨痕。切换到「看场景」，再看看街边小店摆上工作台、放到模型盒旁的样子。
3. **[收藏模型照](https://everglowwwww.github.io/Photo2model/)**　在完整工作台翻开 `Originals`，按 `Load` 装片，再按红色打印键。拿起成片可以对比、下载，或拖进 `Prints` 收藏。

[看样机上的 16 秒宣传片](https://everglowwwww.github.io/Photo2model/showcase/#tour) · [31 秒鼠标交互实录](docs/qa/exports/showcase-motion-2026-12-17.mp4) · [手机预览](docs/qa/screenshots/showcase-model-mobile-2026-12-18.jpg)

## 一张原照，十六种组合

[![同一辆餐车在摄影棚地台上的四种制作状态，从左到右是塑料素组、底漆制作中、干净上色和旧化成品](展示素材/05-作品集接入/photo2model/model/4.webp)](https://everglowwwww.github.io/Photo2model/showcase/#gallery)

- **4 张原照**　街头餐车、街边小店、旧日路口、街角遗迹
- **4 种制作状态**　塑料素组、底漆制作中、干净上色、旧化成品
- **4 种场景**　摄影棚地台、摄影棚单体、模型工作台、模型盒同框

**64 张成片**均由 Photo2Model Skill 预先制作并经人工复核。网页按选择调取对应的 PNG 图片，支持下载。成片是二维影像，色彩与细节含艺术处理，无法导出可旋转或用于 3D 打印的模型。

## 工作台与自定义照片

工作台上的档案夹、打印机、尺子和笔刀都可以拖动，也可聚焦后用方向键微调。按「归位」恢复布局。介绍页和工作台都支持系统的减少动态效果设置。

想用自己的照片，可以在[完整工作台](https://everglowwwww.github.io/Photo2model/)上传原照，确认主体与裁切范围，导出制作单 ZIP。将压缩包交给 Codex 中的 [Photo2Model Skill](skills/photo2model/SKILL.md) 制作，再把结果导回工作台，手动复核后收藏。网页不会自动把上传的照片发给生成服务。

照片、收藏和制作单保存在当前浏览器。线上网站与本地预览各自保存数据，换设备或清理浏览器数据前请先下载成片。

[完整操作流程](docs/product/WORKFLOW.md) · [原照来源与成片版本](library/README.md) · [作品集图集与视频](docs/PORTFOLIO.md) · [产品展示 SOP V2.0](docs/PRODUCT_SHOWCASE_SOP.md)

## 本地开发

<details>
<summary>启动预览与运行测试</summary>

使用 Python 3.10 或更新版本，无需安装前端依赖或执行构建。

```sh
python3 tools/serve.py --port 8124
```

也可运行 `npm start`。本地入口为 [产品介绍页](http://127.0.0.1:8124/showcase/) 和 [完整工作台](http://127.0.0.1:8124/)。

开发检查和测试需要 Node.js 18 或更新版本。

```sh
npm run check
npm test
```

浏览器回归另需 Playwright 和 Chrome，详见[测试说明](tests/README.md)。线上版本由 GitHub Pages 的 `codex/pages` 分支提供，见[发布流程](docs/development/GIT.md)与[线上验收](docs/qa/README.md)。

</details>

<details>
<summary>项目目录与维护入口</summary>

```text
Photo2model/
├── index.html              完整工作台
├── showcase/index.html     产品介绍页
├── 展示素材/               正式图集、宣传片、实录、截图和作品集接入
├── src/                    运行脚本与样式
├── assets/                 桌面贴图、物件、字体和网页缩略图
├── library/                原照、成片、来源、制作指令和版本
├── skills/photo2model/     项目内 Skill 源文件
├── tools/                  预览、校验、发布与素材制作工具
├── tests/                  Skill、素材库和介绍页浏览器测试
├── docs/                   功能、开发、设计与验收说明
├── archive/                历史源码、旧素材、文档快照与整理清单
├── PROJECT_STATUS.md       项目台账
└── AGENTS.md               协作约定
```

- 修改页面和交互前，阅读[开发架构](docs/development/ARCHITECTURE.md)与[源码导航](src/README.md)。
- 更新[素材库](library/README.md)后执行 `npm run build:library`，修改 Skill 后执行 `npm run sync:skill`。保留已有图片版本，不手动修改生成文件 `library-catalog.js` 和 `skill-modules.js`。
- [工具说明](tools/README.md) · [素材制作](docs/design/ASSET_SOP.md) · [来源与许可](docs/design/credits.md) · [项目台账](PROJECT_STATUS.md) · [历史归档](archive/README.md)

</details>

[完整文档导航](docs/README.md)
