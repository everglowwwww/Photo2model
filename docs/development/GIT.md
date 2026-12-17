# Git 与同步

项目已是独立 Git 仓库，远端为 [everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。个人主页仓库只更新 P2M-001 台账，不复制运行代码。

## 当前检查点

2026-12-17 通过 `git ls-remote --symref origin HEAD` 回读：远端默认分支为 `codex/project-foundation`，HEAD 为 `64d246c5ae74e47134e331bc4e39358956209b1b`。本地 HEAD 相同，但工作区包含后续未提交的 UI、交互、QA 和本轮标准化文档。

因此 GitHub 已保存四原照／64 成片素材库，尚未保存当前用户认可的最新交互与文档。本轮仅整理与只读核对，未提交、推送或部署。待同步清单见[同步检查报告](../qa/reports/standardization-2026-12-17.json)；以后以实际 Git 状态为准。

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
