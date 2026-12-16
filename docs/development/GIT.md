# Git与同步

远端目标为 https://github.com/everglowwwww/Photo2model 。项目目录本身将作为独立Git根目录，个人主页仓库只同步台账。

- 功能分支使用 `codex/` 前缀。
- 本地仓库包含运行源码、当前素材、项目内Skill、工具／测试、当前文档和历史归档。
- `.gitignore` 排除系统缓存、Python缓存、node_modules、日志和本地环境变量；无依赖安装产物。
- 仓库不带GitHub Pages或其他部署流程。
- 首次同步前，须确保当前Git身份对该仓库拥有push权限。不要把用户名、Token或密钥写入仓库。

本轮远端原为空仓库；当前认证账号权限检查、具体提交和同步结果记录在项目台账。未写入成功时不能把本地提交当作GitHub备份。

## 首次存储结果

2026-12-15已接受该仓库现有的write邀请，并推送初始结构提交 `ee0f24a`。首个分支 `codex/project-foundation` 自动成为空仓库的默认分支，未建立无意义的空差异PR。初始205文件的GitHub树与本地路径／模式／blob一致，关键文件另经内容回读验证；证据在 `docs/qa/reports/github-initial-sync.json`。

当前分支可直接拉取后运行，后续新功能继续使用codex分支并按实际基线创建草稿PR。本次没有开启Pages或部署。

## 64组合演示库增量

2026-12-16完成的library、生成记录、运行目录、测试与验收资料随本轮存入既有默认分支codex/project-foundation；此前本地视窗适配修复一并保留。没有部署配置或用户浏览器数据库，具体提交以Git日志为准。
