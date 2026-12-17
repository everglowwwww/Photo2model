# 自动验证

在项目根目录执行 `npm test`，使用 Node 内置 test runner，无额外依赖。

| 文件 | 覆盖 |
| --- | --- |
| [skill-core.test.cjs](skill-core.test.cjs) | 16 组合模块选择、确认／裁切约束、盒面字段、两次修订上限、ZIP 结构与 CRC |
| [library.test.cjs](library.test.cjs) | 四原照／64 组合覆盖、独立真实图片、摘要与生成追溯 |

当前共 7 项测试。`npm run check` 另负责资源引用、语法、生成快照和历史保护基线。

## 介绍页浏览器回归

本地开启 `npm start`，在能解析 Playwright 且已安装 Chrome 的环境中执行 `node tests/showcase.browser.cjs`。可用 P2M_URL 指向其他本地根地址。脚本使用独立会话，检查翻片与取消、滑动对比、预览拖动续播、拖放试印与冲印期间切换减少动效。另逐一核对 64 张成片与下载地址，抽查 PNG 字节，检查影片跳转、展览放大镜、触屏出纸和进入工作台。此项单独运行，不影响无依赖的 `npm test`。

鼠标拖动、喷头动画、照片可交互性与视窗表现需实际浏览器验证；自动测试不证明艺术图像的几何／历史准确度。当前及历史证据见 [QA](../docs/qa/README.md)。
