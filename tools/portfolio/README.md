# 作品集素材导出

运行 Demo 本身没有新增依赖。以下是可选的离线制作工具，从仓库根目录执行。需要 Node.js、可解析的 Playwright 及 sharp、本机 Chrome、带 libx264 和 libass 的 FFmpeg。固定字幕默认用 PingFang SC，可通过 CAPTION_FONT 指定其他已安装的中文字体。导出会覆盖展示素材中的同名文件。

1. 用 `npm start` 启动工作台，默认地址为 `http://127.0.0.1:8124/`。其他端口用 P2M_URL 指定，保留末尾斜杠。
2. `node tools/portfolio/capture.cjs` 在隔离的桌面、手机浏览器会话中拍摄餐车实图和 WebP。
3. `node tools/portfolio/render.cjs` 使用 artboard.html 排版现有照片、样机和图集。该模板仅供导出。机身按 1536 × 1149 布局，上下保留原始按键比例。
4. `node tools/portfolio/record.cjs` 以实际速度录制两段无声影片和 GIF。FFMPEG 可指定可执行文件路径。可单独传入 `--short` 或 `--long`。保持样机工作台静帧的 2000 × 1250 构图，修改机身位置后同步调整视频屏幕区域。
5. 核对独立 VTT 时间轴，再执行 `node tools/portfolio/record.cjs --caption` 生成带固定字幕的分享片。字幕使用项目内 .local 作为临时目录。
6. `node tools/portfolio/preview.cjs ../个人网站V2.0 "../pulse radar"` 在浏览器内存中临时组合两个项目与 V2 模板。第二个目录参数可省略。只读两处参考仓库，预览写在本项目“展示素材/排版预览”。
7. `python3 tools/portfolio/package.py` 打包图片、动图、视频、接入资料和内部预览。ZIP 由已保存素材重建，Git 仅保存源文件和导出结果。

机壳原始图片使用内置 image_gen 生成。复用时从“展示素材/作品集接入/photo2model/viewer.png”读取。原始提示词和机身说明见 [portfolio-viewer.md](../../docs/design/prompts/portfolio-viewer.md)。

## 介绍页图片

从项目根目录执行 `node tools/portfolio/showcase-media.cjs`。仅此导出需要 Node.js 和 sharp。程序读取贴图、看样机和采用版本记录，覆盖 `assets/showcase/` 里的 WebP 副本。保留同目录独立绘制的相机标志、纸张纹理 SVG 和全部源图。更新采用版本后先运行 `npm run build:library`，再重新导出。日常打开介绍页直接使用已有文件。
