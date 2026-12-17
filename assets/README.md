# 界面素材与兼容样张

- `backgrounds/`：原切割垫／浅木背景与独立胡桃木桌面。
- `objects/`：打印机、闭合双夹、原照夹展开形态、相纸、尺刀及当前锚点。
- `photos/`：catalog兼容历史样张、旧收藏与默认回退；当前四原照／64成片以library目录为准。
- `fonts/`：Special Elite及其Apache许可证。

旧v2物件、旧纸夹和两张旧样张已移入 `archive/assets/`，按摘要保留。这里与library中的少量历史图片重复是兼容需要，不作为可直接去重删除的副本。

新增界面素材放对应子目录；新增原照、风格成片及生成溯源放[素材库](../library/README.md)。截图放docs/qa，避免混进运行素材。原始图不因目录整理而压缩、裁切或重命名。

用户上传的照片与导入成片位于浏览器IndexedDB，不会自动写入此目录。素材来源与生成过程见 [credits](../docs/design/credits.md) 和 [SOP](../docs/design/ASSET_SOP.md)。
