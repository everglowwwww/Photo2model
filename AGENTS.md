# Photo2Model 项目协作

- 开始前阅读根目录 `PROJECT_STATUS.md`、`README.md` 和 `docs/development/ARCHITECTURE.md`。
- 页面入口为 `index.html`；运行代码只在 `src/`，开发工具在 `tools/`，测试在 `tests/`。
- Skill 的项目内源文件在 `skills/photo2model/`。修改源文件后运行 `npm run sync:skill`，再验证；不要手动编辑生成快照 `src/scripts/skill-modules.js`。
- 保留用户已确认的胡桃木、绿色切割垫、左侧双档案夹／右侧打印机，以及干净的工作台。功能提示放在实际操作与打开的表单内。
- 最新文案约束：主工作台只留物件上的短标签与当前选项；不放独立说明、双语重复或悬空文字。顶部操作及打印机按键采用简短中文并放在原按钮内；上传／关闭等使用图标，保留aria-label；成片操作绑定相纸，错误反馈绑定纸签或打开的表单。详细Skill说明只在信息页／高级制作单。
- 主演示使用library/中4张原照与64张Skill预生成成片；展示时按组合直接出片，不把预生成结果标为实时生成。自定义照片仍通过制作单交给Skill生成后导入；不把人工勾选标为自动图像验收。
- 素材源、主体蓝图、实际指令、参考角色和版本保存在library/。修改采用版本后执行npm run build:library；不要手改生成的src/scripts/library-catalog.js。
- 修改后执行 `npm run check`、`npm test`；涉及交互再用本地 HTTP 做代表流程的浏览器验证。
- `archive/` 是历史证据。保持旧源码和原始媒体，不用批量替换修改历史快照；追溯原位置看迁移清单。
- 实质进展更新项目台账与对应说明，保留其他记录。用户照片和任务数据保存在浏览器，不从浏览器资料库提取进仓库。
- 当前说明维护README与docs对应专题，源码／工具／测试各有README入口。历史过程进入台账或archive，不在当前架构末尾不断追加互相覆盖的说明。QA原始证据路径保持稳定，通过docs/qa/HISTORY.md区分旧轮次；新证据使用主题加日期命名。
- Git 分支使用 `codex/` 前缀。远端写入需要现有账号拥有该仓库的 push 权限；项目本身不包含上线配置。
