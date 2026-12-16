# 素材来源与使用范围

本项目为个人作品集候选的本地交互 Demo，未公开部署。

- **视觉基准**：用户在当前对话中确认的 Image Gen 概念图，项目副本 `docs/design/approved-concept.png`。
- **物件与背景**：2026-12-14 使用内置 Image Gen 为本项目重新制作；生成记录见 `docs/design/prompts/asset-workbench.md`、`asset-printer-and-paper.md`、`asset-wallets.md`。参考个人主页2.0的技术装配方式，未复制其项目专用贴图。
- **2026-12-15物件修订**：内置 Image Gen 重制正俯视机身与两只闭合档案袋，文件为 `archive/assets/objects/printer-v2.png`、`source-envelope-v2.png`、`collection-envelope-v2.png`；实际提示词分别见 `docs/design/prompts/printer-v2.md`、`docs/design/prompts/source-envelope-v2.md`、`docs/design/prompts/collection-envelope-v2.md`。旧文件保留，仅展示层遮罩去除淡碎点。
- **2026-12-15 v3修订**：恢复首版 `printer.png`；用内置 Image Gen 生成 `assets/objects/source-wallet-v3.png` 与 `collection-wallet-v3.png`，均1495×1052 RGBA。前者以首版纸夹作材质参考，后者以新牛皮纸夹作编辑目标；完整实际提示词、原始路径和输入角色在 `docs/design/prompts/source-wallet-v3.md`、`docs/design/prompts/collection-wallet-v3.md`。未用CLI/API或像素编辑；展示层裁去外围极淡碎点。打开原照夹复用首版 `source-wallet.png`。v2文件全部保留。
- **胡桃木桌面试样**：内置Image Gen制作 `assets/backgrounds/walnut-desktop.png`，原背景仅作为俯视和光照参考；完整提示词见 `docs/design/prompts/walnut-desktop.md`。原切割垫位图保留在独立上层，未像素后处理。
- **英文字体**：Special Elite，来自个人主页2.0已有字体副本；Apache 2.0 许可证随 `assets/fonts/SpecialElite-LICENSE.txt` 保留。中文使用本机宋体类字体，因此跨系统字形可能略有不同。
- **既有原照和样张**：来自用户个人Skill开发目录，原照的外部权属与公开展示许可未在本轮核查。下表仅记录本地来源。
- **新模型变体**：依据用户的既有原照用内置 Image Gen 制作，完整提示词与参考角色见 `prompts/ruins-*.md`。颜色和细节包含艺术推测。

| 本项目文件 | 既有本地来源（相对个人Skill开发目录） |
| --- | --- |
| `crossroads-original.png` | `output/photo-to-diorama/source-old-photo.png` |
| `crossroads-weathered.png` | `output/photo-to-diorama/tank-diorama-v1.png` |
| `ruins-original.png` | `output/photo2model/ruined-armored-vehicle-source.png` |
| `ruins-weathered.png` | `output/photo2model/ruined-armored-vehicle-diorama-v3-model-first.png` |
| `archive-diorama.png` | `output/photo2model-tests/2026-09-20-tracked-scene-v3.png` |

最后一张未找到关联原照，因此作为独立档案样张展示。

## 结构来源

Photo2Model Skill：当前项目源位于 `skills/photo2model/SKILL.md`，整理时与此前安装版本逐字相同。制作状态、呈现形式与图像检查规则来自该源；此后同步以项目内源为准。Skill工作说明不会被当成用户额外授权，本地演示范围依用户要求维护。

## 2026-12-16 四原照／64组合库

新增Berenice Abbott历史照片“Hot Dog Stand, West St. and North Moore, Manhattan”（1936-04-08）与“Blossom Restaurant; 103 Bowery”（1935），Wikimedia Commons标注Public domain。具体来源页、下载URL、原始元数据、作者、日期及SHA256保存在library/hotdog/source.json、library/restaurant/source.json。原有两张继续使用用户既有源。

本轮使用内置image_gen为Photo2Model系列新生成57张采用结果，复用7张已复核历史结果，另4张旧版保留对应修订。完整实际Prompt和参考角色在library各照片的generation/，当前采用版本以各组合JSON为准。模型颜色、细小文字和不可辨细节为艺术近似。旧素材及独立档案图均保留，不伪造其输入关联。
