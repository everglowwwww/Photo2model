# 历史归档

| 目录 | 内容 |
| --- | --- |
| `snapshots/v1/` | 首版源码／SOP／QA |
| `snapshots/v2/` | 闭合绕绳袋版本 |
| `snapshots/v3-light/` | 恢复机械打印机后的浅木版 |
| `snapshots/v3-walnut/` | 胡桃木三栏版 |
| `snapshots/layout-only/` | 左侧双夹／右侧打印机，进入功能开发前的源码 |
| `snapshots/pre-organization/` | 本次整理中需要改路径的活动文本，保留整理前字节 |
| `revisions/` | 各轮设计变更说明 |
| `qa/screenshots/` | 旧版／初稿和对比截图 |
| `qa/reports/` | 历史机械检查结果 |
| `qa/comparisons/` | 历史比较页面，资源链接已按新目录校正 |
| `assets/` | 当前页面不再引用的旧物件与旧模型样张 |
| `manifests/` | 整理前后文件路径／摘要映射 |
| `migrations/` | 本次一次性迁移脚本，仅供追溯，不是日常开发命令 |

历史源码快照中的相对路径以当时的项目根目录为基准，不能从嵌套目录直接运行。保留它们用于diff、恢复和判断已接受／被否定的方案；当前功能入口始终是仓库根目录的 `index.html`。

本次保留全部157份原文件。29份原媒体（包括移入archive的旧图）、原有20份历史快照文件和5份运行JS均按SHA-256核对未改变；HTML入口、CSS相对路径、工具、测试及活动文档作必要调整。准确数量以迁移清单与整理验证报告为准。

[路径迁移清单](manifests/reorganization-2026-12-15.json) · [当前入口](../index.html)
