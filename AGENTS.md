# Photo2Model 项目协作

- 开始前阅读根目录 `PROJECT_STATUS.md`、`README.md` 和 `docs/development/ARCHITECTURE.md`。
- 页面入口为 `index.html`；运行代码只在 `src/`，开发工具在 `tools/`，测试在 `tests/`。
- Skill 的项目内源文件在 `skills/photo2model/`。修改源文件后运行 `npm run sync:skill`，再验证；不要手动编辑生成快照 `src/scripts/skill-modules.js`。
- 保留用户已确认的胡桃木、绿色切割垫、左侧双档案夹／右侧打印机，以及干净的工作台。功能提示放在实际操作与打开的表单内。
- 本地 HTML 通过制作单交给 Skill 生成，再导入成片；不得把样张标为实时生成，或把人工勾选标为自动图像验收。
- 修改后执行 `npm run check`、`npm test`；涉及交互再用本地 HTTP 做代表流程的浏览器验证。
- `archive/` 是历史证据。保持旧源码和原始媒体，不用批量替换修改历史快照；追溯原位置看迁移清单。
- 实质进展更新项目台账与对应说明，保留其他记录。用户照片和任务数据保存在浏览器，不从浏览器资料库提取进仓库。
- Git 分支使用 `codex/` 前缀。远端写入需要现有账号拥有该仓库的 push 权限；项目本身不包含上线配置。
