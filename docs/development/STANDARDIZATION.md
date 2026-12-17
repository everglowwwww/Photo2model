# 文件标准化 · 2026-12-17

用户已认可当前效果，本轮整理维护入口、当前说明与历史证据，不改变产品视觉或交互。沿用既有轻量结构，不增加框架或构建依赖。

## 目录职责

| 层次 | 位置与规则 |
| --- | --- |
| 产品运行 | index.html + src/scripts + src/styles；保留路径和加载顺序 |
| 界面素材 | assets；含兼容历史样张，不贸然去重 |
| 生成素材库 | library；四原照／64采用结果／68输出版本及完整溯源 |
| 能力规范 | skills/photo2model；生成运行快照不手改 |
| 开发工具与测试 | tools、tests，各有README与命令说明 |
| 当前说明 | README、PROJECT_STATUS及docs的product／development／design／qa |
| 过程与历史 | archive快照／清单；docs/qa/HISTORY.md索引各轮证据 |

## 实际调整

- 重写README，使用最新桌面截图，合并重复的“当前版本”追加说明。
- 重写架构与Git说明，补齐7脚本、3层样式、生成源／产物和照片生命周期约束。
- 增加src／tools／tests导航；明确生成工具与只读检查的区别。
- QA首页只描述当前有效证据，历次报告／截图另列HISTORY索引。原证据路径不改，避免破坏报告、提示词和外部记录的引用。
- 台账突出用户已认可的现状和待同步事项；完整旧台账与旧文档逐字存档，记录不删除。
- 共享个人主页只更新P2M-001，其他任务与主页运行文件保持原状。

## 保留与可复查性

整理前513份文件已登记路径、大小和SHA-256；483份运行／媒体／生成源／历史证据等文件按字节保护，10份需改写的活动说明保留逐字快照。未改控件ID、数据库名、存储schema、素材版本或预览地址。

[整理清单](../../archive/manifests/standardization-2026-12-17.json) · [原文快照](../../archive/snapshots/pre-standardization-2026-12-17/) · [本轮报告](../qa/reports/standardization-2026-12-17.json)

```sh
python3 archive/migrations/verify-standardization-2026-12-17.py
npm run check
npm test
git diff --check
```

整理专用脚本检查原文件无丢失、保护文件字节及快照摘要；未来主动改功能后不要求继续与此基线相同。普通开发仍以check／test为准。

本轮浏览器轻量检查：1280×720主预览原照夹开合、打印选片面板四原照与风格预览、关闭返回均正常；无缺图、横向溢出或warn／error。未重跑完整打印、拖动、上传及修订单链路；其最近回归见QA索引，运行字节未变作为补充证据。

## GitHub建议

建议将当前认可的UI／拖动修复和本轮整理一起保存为检查点。远端当前仍为64d246c，本轮只读核对，尚未提交或推送。保存范围为项目文件，不包含浏览器私人资料，不开启部署。详情见[Git说明](GIT.md)。
