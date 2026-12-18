# Git 与同步

项目已是独立 Git 仓库，远端为 [everglowwwww/Photo2model](https://github.com/everglowwwww/Photo2model)。个人作品集独立保存展示文案和媒体，不复制工作台运行代码。

## 当前公开版本

2026-12-18 已上线「用照片，玩模型。」。源码 `249c8b4`，静态分支 `8a952f5`。[产品介绍页](https://everglowwwww.github.io/Photo2model/showcase/)可观看 16 秒宣传片、42 秒字幕演示、打开完整七图，并进入[工作台](https://everglowwwww.github.io/Photo2model/)。

[GitHub Pages 部署](https://github.com/everglowwwww/Photo2model/actions/runs/50250603105)成功后，逐字节核对公开站点的 23 个变更文件。在 Chrome 桌面和手机模拟中实测两段影片、试印下载、七图浏览与工作台跳转。详见[验收报告](../qa/reports/pages-release-2026-12-18.json)。

## 首次发布

已发布 [Showcase](https://everglowwwww.github.io/Photo2model/showcase/) 和 [工作台](https://everglowwwww.github.io/Photo2model/)。首发源码 `09c56c8`，静态分支提交 `17d8d5c`。线上开通 HTTPS，访客无须登录。详见 [GitHub Pages 部署](https://github.com/everglowwwww/Photo2model/actions/runs/50012768107)和[验收报告](../qa/reports/pages-release-2026-12-17.json)。

## 工作台历史检查点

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

## GitHub Pages 发布

开发分支 `codex/project-foundation` 保存完整项目。静态分支 `codex/pages` 的根目录同时提供工作台和独立的 `showcase/`。Pages 只从静态分支构建，`.nojekyll` 保留文件路径。历史快照、制作清单、工具和 QA 记录不随站点部署，仍在公开的源码仓库内。

同步已确认的源码提交后，在项目根目录运行下列命令生成静态文件树。工具通过临时 Git 索引读取已提交文件，不读取工作区未提交的改动。先核对变动范围。

```sh
git fetch origin codex/pages
tree=$(python3 tools/build-pages-tree.py HEAD)
git diff --stat origin/codex/pages "$tree"
```

需要发布且文件树有变化时，基于远端静态分支的当前提交追加一版。下列命令会更新远端并触发 Pages 构建。若远端已有新版本，重新获取并核对差异，保留分支历史。

```sh
release=$(git commit-tree "$tree" -p origin/codex/pages -m "Publish Photo2Model $(git rev-parse --short HEAD)")
git push origin "${release}:refs/heads/codex/pages"
```

构建完成后检查两个 HTTPS 入口，使用无登录状态的浏览器验证翻片、试印、下载及跳转到工作台。静态站点和本地预览是不同来源，两边的收藏与制作单各自保存在浏览器里。

## 历史记录

- 首次结构提交 `ee0f24a`，初始 205 文件回读：[报告](../qa/reports/github-initial-sync.json)。
- 四原照／64 成片提交 `64d246c`：[素材库验收](../qa/reports/library-64.json)。
- 早期文档原文：[整理前 Git 说明](../../archive/snapshots/pre-standardization-2026-12-17/docs/development/GIT.md)。
