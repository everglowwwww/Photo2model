# Photo2Model 可视化功能验收

日期：2026-12-15（Asia/Shanghai）。本地HTML，未部署、未接生成API。

当前：已按用户要求清除工作台说明文字，并实现Skill本地可视化工作流。功能已验证；新版功能界面的审美反馈仍待用户体验。此前布局QA在 `archive/snapshots/layout-only/design-qa.md`。

## 真实界面

- `docs/qa/screenshots/desktop-workflow-final.jpg`：1440×900，桌面分区标题／提示／流程文字不可见，品牌导航和页脚保留。DOM检查可见说明数0，步骤行节点0。
- `docs/qa/screenshots/job-workflow-final.jpg`：当前制作单表单与原照预览。
- `docs/qa/screenshots/review-workflow-final.jpg`：原照／导入成片及版本检查（带明确“非质量验收”的流程测试）。
- `docs/qa/screenshots/mobile-workflow-final.jpg`：390px全页，工作台高度1125px。
- `docs/qa/screenshots/mobile-job-final.jpg`、`mobile-imported-output.jpg`：窄屏制作单与实际导入出片。

桌面1440×900／810、手机390×844／320×760仿真；手机全页截图可能不含15px滚动条。最终主图在viewport与scene均1440×900、scale=1后保存。最终主预览无缺图、无横向溢出、error／warn为空。未把AX树中为读屏保留的隐藏标题误认为仍可见。

## 实际流程

1. 状态与呈现独立选取，塑料素组仍能选择模型盒；所有4×4组合通过核心组装测试。
2. 使用原照文件上传到localhost测试来源，形成第3张原照；打开制作单。
3. 未确认主体不能导出；选择省略而未填对象时原生字段校验拦截。填明对象与1:35盒面比例后真实ZIP下载成功。
4. ZIP包含任务JSON、制作单、已组装prompt和原照，Python zipfile CRC检查通过，原照与项目源文件逐字节相同；没有模板占位符。
5. 导入已有图片作为流程夹具，7项检查初始未勾、出片按钮禁用。留待复核后刷新，原照、制作单及导入图恢复。
6. 真实导出两次指定表面问题的修订单；ZIP带原照、当前结果、选中Repair块；CRC和图片原始字节通过。第三次导出禁用。
7. 导入第2版本，可切回第1版本；保留2项检查后刷新，版本数2、勾选数2恢复。
8. 在隔离测试中模拟勾完7项，按钮启用，导入图经过实际进出纸动画后归档；刷新后收藏03→04仍存在。此为交互测试，不是图像质量通过。测试任务名称明确“非质量验收”。
9. 归档后的“查看版本”仍可看到两版。未完成草稿再次按打印键恢复原名，没有新建重复任务。
10. 手机文字操作入口能执行原有样张打印，查看窗口明确“演示样张／不代表本次实时生成”。

导出文件副本及SHA见 `docs/qa/reports/workflow-results.json`、`workflow-exports/`。测试来源为localhost，主预览127.0.0.1的档案仍是2张内置原照、3张初始样张，未混入测试资料。

## 程序验证

`node --test tests/skill-core.test.cjs`：5项通过。覆盖16组合只选择一个状态及一个呈现模块、无占位符、确认／省略／近似补全约束、盒面标题／可选比例、两次修订上限与ZIP UTF-8／偏移／内容／CRC。

所有运行脚本语法与HTML／CSS／catalog本地引用检查。机械检测仅执行一次，`docs/qa/reports/workflow-detector.json`仍报告14项静态对比度提示和7项拟物纸面弹窗阴影提示；未声称检测全绿或WCAG合规。标题／状态保留读屏语义，实体按钮有无障碍名称；设置方向键和档案tab键盘机制保留。

## 边界

页面不做主体识别、真实图像生成、自动视点／几何验收；不声称16组合图像质量可靠。原照分析和实际生成仍由Photo2Model Skill执行。

数据保存在当前浏览器和来源地址，清除网站数据会丢失，非云同步。存储失败时显示明确消息。file直开、Safari、真实手机、减少动态效果及拖动在本轮未重测，继承历史边界；ZIP在本地HTTP下完成真实验证。没有修改Skill源文件、素材原图、主页运行代码，功能验收当时未涉及Git；后续目录整理和同步见下方记录，未部署。

## 目录整理验证 · 2026-12-15

- 157份原文件全部保留。29份原媒体、20份既有历史快照与5份运行JS的SHA-256与整理前一致；活动文本改路径的原版另存。清单`archive/manifests/reorganization-2026-12-15.json`。
- `npm run check` 与整理专用 `python3 tools/check-project.py --organization` 均通过：77处运行／文档引用、5份JS语法、Skill源快照、49份原媒体／历史源文件；整理专用检查额外覆盖5份运行JS。`npm test` 仍5项通过。
- 新启动工具在8133独立端口实际启动，页面加载新src路径，原照选择、制作单、选项按钮通过；图片齐全、字体就绪。1440×900与390×844代表检查，无横向溢出、最终日志为空。证据`docs/qa/reports/organization-browser.json`；截图`docs/qa/screenshots/organization-desktop.jpg`、`organization-mobile.jpg`。旧8124服务不改，浏览器数据库名与页面入口未变。
- 此轮是结构整理，没有重跑上一轮全部上传／版本／修订单链路；运行JS字节一致与核心测试作为补充证据，真实硬件／file等边界继续保留。
- 独立Git已初始化；接受现有write邀请后，首提交ee0f24a已推送到默认分支codex/project-foundation。初始205份文件的远端路径／模式／blob全匹配，6份关键文本逐字回读一致，报告`docs/qa/reports/github-initial-sync.json`。
- 初次Git空仓库检查提示历史提示词原有EOF空行，原文按摘要保留；去除仅本轮新建配置文件的多余EOF空行后，其余空行仅作为历史原文例外，不作格式清洗。
