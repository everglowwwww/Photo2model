# 作品集素材导出

运行 Demo 本身没有新增依赖。以下是可选的离线制作工具，从仓库根目录执行。需要 Node.js、可解析的 Playwright 及 sharp、本机 Chrome、带 libx264 和 libass 的 FFmpeg。固定字幕默认用 PingFang SC，可通过 CAPTION_FONT 指定其他已安装的中文字体。候选渲染写在 output，验收后再选入[正式目录](../../展示素材/素材说明.md)。历史选片见[归档索引](../../archive/showcase/README.md)。

1. 用 `npm start` 启动工作台，默认地址为 `http://127.0.0.1:8124/`。其他端口用 P2M_URL 指定，保留末尾斜杠。
2. `node tools/portfolio/capture.cjs` 在隔离的桌面、手机浏览器会话中拍摄餐车实图和 WebP，写入 output/界面拍摄。
3. `node tools/portfolio/render.cjs` 使用 artboard.html 排版现有照片、样机和图集。需先执行上一步。该模板仅供导出。机身按 1536 × 1149 布局，上下保留原始按键比例。
4. `node tools/portfolio/record.cjs` 以实际速度录制两段无声影片和 GIF。FFMPEG 可指定可执行文件路径。可单独传入 `--short` 或 `--long`。保持样机工作台静帧的 2000 × 1250 构图，修改机身位置后同步调整视频屏幕区域。
5. 核对独立 VTT 时间轴，再执行 `node tools/portfolio/record.cjs --caption` 给正式实录加固定字幕，结果写到 output/界面拍摄/视频。追加 `--draft` 可改用新录制的素材。字幕使用项目内 .local 作为临时目录。
6. `node tools/portfolio/preview.cjs ../个人网站V2.0 "../pulse radar"` 在浏览器内存中临时组合两个项目与 V2 模板。第二个目录参数可省略。只读两处参考仓库，预览写在本项目“output/排版预览”。
7. `python3 tools/portfolio/package.py` 按接入清单打包当前图集、短片、实录、动图、界面截图和说明，排除历史预览。生成 `展示素材/Photo2Model-展示素材.zip`。仅本地保留，脚本核对编号 WebP 后打包并校验 CRC。

机壳原始图片使用内置 image_gen 生成。复用时从“展示素材/05-作品集接入/photo2model/viewer.png”读取。原始提示词和机身说明见 [portfolio-viewer.md](../../docs/design/prompts/portfolio-viewer.md)。

## 模型涂装版

使用下方两节列出的本机依赖。已有模型照和美术底图，无需重新调用图像生成。

1. 在项目根目录执行 `node tools/portfolio/model-gallery.cjs`，由餐车素材库、封面底图及第一版图集的车轮、四种涂装、手持照片生成 `output/静态图集/模型涂装-v2/`。审定后将 PNG、WebP 和图集总览复制到 `展示素材/01-作品图集/`，七张 WebP 另按序复制到 `展示素材/05-作品集接入/photo2model/model/1.webp` 至 `7.webp`，总览对应 `展示素材/01-作品图集/图集总览.jpg`。
2. 执行 `P2M_CUT=model bash tools/portfolio/film-a/render.sh`，在 `output/宣传片/模型涂装-v2/` 生成高清及网页两版。渲染优先读取刚导出的候选封面，无候选时使用正式封面。高清版对应 `展示素材/02-宣传片/用照片玩模型-16秒-高清.mp4`，网页副本对应 `展示素材/02-宣传片/用照片玩模型-16秒.mp4`。未设置 P2M_CUT 时仍可复刻第一版。
3. 浏览器直接打开 [正式看图页](../../展示素材/01-作品图集/看图.html)，按左右键浏览。更新字幕、打包或检查介绍页分别见上方命令。

## 方向 A 静态图集

从项目根目录执行 `node tools/portfolio/gallery-a.cjs`。使用 Node.js、Playwright、本机 Chrome、sharp 和 macOS 字体，无需启动网站。读取方向 A 关键画面、[制作底图](../../output/静态图集/方向A-v1/制作底图/)、餐车原照和四份预制模型图。脚本仅覆盖 `output/静态图集/方向A-v1/` 下的 PNG、WebP 与图集总览，预览缩图写到 `.local/gallery-a/`。更名或换序时同步更新同目录的看图页。

## 方向 A 有声宣传片

独立的离线流程。需要支持 Metal 的 Mac、Swift 编译器、安装 NumPy 的 Python 3，以及支持 libx264 和 AAC 的 FFmpeg。先确认 `output/关键画面/方向A-v1/` 下的三张 PNG、`library/hotdog/` 的原照和四张场景图、`assets/objects/` 的工作台贴图齐全。无需启动网站。

```bash
bash tools/portfolio/film-a/render.sh
```

可用 `FFMPEG=/path/to/ffmpeg` 指定程序。脚本从项目根目录运行，覆盖 `output/宣传片/方向A-v1/` 的两份同名审阅视频。参数 `visual` 仅重绘无声画面到 `.local/film-a/picture.mp4`，参数 `audio` 复用该画面重新合成配乐、拟音及两个成片。

`render.swift` 读入原始图像并生成字版，`shots.metal` 控制运镜、快门、光照和出片动作，`score.py` 用固定随机种子合成音乐和音效。修改镜头时同步核对声音时间点。

## 介绍页图片

从项目根目录执行 `node tools/portfolio/showcase-media.cjs`。仅此导出需要 Node.js 和 sharp。程序读取贴图、看样机和采用版本记录，覆盖 `assets/showcase/` 里的 WebP 副本。保留同目录独立绘制的相机标志、纸张纹理 SVG 和全部源图。更新采用版本后先运行 `npm run build:library`，再重新导出。日常打开介绍页直接使用已有文件。
