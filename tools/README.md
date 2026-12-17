# 开发工具

均从项目根目录运行。常规检查无需安装 Python 或 Node 第三方包。运行环境：Python 3.10+、Node.js 18+。可选的[作品集截图和录制工具](portfolio/README.md)另有浏览器和媒体依赖。

| 命令 | 用途 | 写入位置 |
| --- | --- | --- |
| `npm start` | 在 127.0.0.1:8124 启动本地预览 | 不写项目文件 |
| `python3 tools/serve.py --port 8133` | 指定其他预览端口 | 不写项目文件 |
| `python3 tools/build-pages-tree.py HEAD` | 按提交生成工作台与介绍页的静态文件树，输出树哈希，见[发布说明](../docs/development/GIT.md) | 只写本地 Git 对象，不改索引、分支或远端 |
| `npm run check` | 检查资源／文档链接、DOM ID、JS 语法、生成快照与历史保护文件 | 不改运行文件 |
| `npm test` | 执行 tests 中的核心与素材库测试 | 不改项目文件 |
| `npm run sync:skill` | 从项目内 Skill 源生成运行快照 | src/scripts/skill-modules.js |
| `python3 tools/sync-skill-modules.py --check` | 只检查 Skill 快照是否过期 | 不写 |
| `npm run build:library` | 校验素材库并生成映射 | src/scripts/library-catalog.js |
| `python3 tools/build-library.py --check` | 只检查素材库和映射 | 不写 |

## 生成素材库时才使用的工具

- `prepare-library.cjs`：一次性四原照／64 组合初始指令准备脚本，会写来源、指令及队列。不是日常启动命令；不要对已复核的库重跑。
- `record-library-image.py`：登记图像生成工具产物，拷贝原字节并记录摘要／版本。只登记到待复核状态；不能用它代替视觉复核。参数先执行 `python3 tools/record-library-image.py --help` 查看。
- 修改采用结果必须保留旧版，更新对应组合 JSON、摘要、实际指令及复核，再构建映射。详见[素材库维护](../library/README.md)。

## 整理专用复查

```sh
python3 archive/migrations/verify-standardization-2026-12-17.py
```

这项检查针对 2026-12-17 整理前的逐字保护基线；以后主动修改运行代码后出现差异是预期的，不能替代通用 check。2026-12-15 的旧 `check-project.py --organization` 同样只适用于当日整理。清单和边界见[整理记录](../docs/development/STANDARDIZATION.md)。
