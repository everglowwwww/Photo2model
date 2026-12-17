# Git 与同步

项目已是独立 Git 仓库，远端为 [everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。个人主页仓库只更新 P2M-001 台账，不复制运行代码。

## 当前检查点

2026-12-17用户授权将当前认可版本保存到GitHub。主体提交`43aa5ea8dd3597d8abaf6dc9903793b4e23fb32d`已推送默认分支`codex/project-foundation`，包含58份变更：最新UI、选片、桌面物件、成片拖动、喷头／运行灯及标准化文档与QA。

GitHub API回读主体提交一致，532份文件路径／模式／blob全匹配；6份关键文本另作逐字回读。四原照、64张采用成片与68份输出版本均在远端。报告与本页状态说明另存后续文档提交，最终HEAD查看Git日志；后续实际修改另行判断是否已同步。

[本次同步验证](../qa/reports/github-checkpoint-2026-12-17.json) · [整理时的历史待同步清单](../qa/reports/standardization-2026-12-17.json)。本轮仅版本存储，未部署。

## 保存范围

| 包含 | 排除 |
| --- | --- |
| 入口、src、assets、library、Skill 源与生成快照 | 浏览器 IndexedDB、localStorage 和后来上传的私人资料 |
| 工具、测试、当前文档、QA 和历史归档 | `.env`、系统／Python 缓存、node_modules、日志与 `.local/` |

历史媒体和精确提示词保留原字节，不对 archive 或 library 批量格式化。既有 Git 媒体不迁移 LFS、不重写历史；图片版本及来源随项目保存。

## 后续同步方式

1. 检查实际 diff，运行 `npm run check` 和 `npm test`，核对未跟踪文件，尤其 `desk.js`／`refinements.css`。
2. 用户决定同步后，按审阅后的范围提交；新分支使用 `codex/` 前缀。仓库存档可沿用当前分支，独立功能按基线创建分支，PR 默认草稿。
3. 推送后重新读取远端提交及文件树，核对代码、素材和新增文件均已到达。推送成功与部署分别报告。

仓库没有 GitHub Pages 或其他部署流程。同步到 GitHub 只是版本存储，不等于网页上线。

## 历史记录

- 首次结构提交 `ee0f24a`，初始 205 文件回读：[报告](../qa/reports/github-initial-sync.json)。
- 四原照／64 成片提交 `64d246c`：[素材库验收](../qa/reports/library-64.json)。
- 早期文档原文：[整理前 Git 说明](../../archive/snapshots/pre-standardization-2026-12-17/docs/development/GIT.md)。
