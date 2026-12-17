# 自动验证

在项目根目录执行 `npm test`，使用 Node 内置 test runner，无额外依赖。

| 文件 | 覆盖 |
| --- | --- |
| [skill-core.test.cjs](skill-core.test.cjs) | 16 组合模块选择、确认／裁切约束、盒面字段、两次修订上限、ZIP 结构与 CRC |
| [library.test.cjs](library.test.cjs) | 四原照／64 组合覆盖、独立真实图片、摘要与生成追溯 |

当前共 7 项测试。`npm run check` 另负责资源引用、语法、生成快照和历史保护基线。

鼠标拖动、喷头动画、照片可交互性与视窗表现需实际浏览器验证；自动测试不证明艺术图像的几何／历史准确度。当前及历史证据见 [QA](../docs/qa/README.md)。
