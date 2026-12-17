# 当前验收

更新：2026-12-17。本地 HTML Demo；用户已认可当前视觉，进入文件标准化阶段。未部署、未接实时生成 API。

![当前界面](screenshots/drag-fixed-desktop.jpg)

## 当前有效证据

| 范围 | 证据与结果 |
| --- | --- |
| 运行灯对齐 | [lamp-alignment报告](reports/lamp-alignment-2026-12-17.json)：按原图灯罩内沿定位，1440／390等比吻合；打印持续闪烁，结束透明，减少动态效果时稳定亮度 |
| 当前桌面照片拖放／中文控件 | [drag-repair 报告](reports/drag-repair-2026-12-17.json)：按住超 7.5 秒仍有原片，释放无残留影子；桌面照片可点击、再拖和收藏 |
| 喷头与袋口／尺刀 hover | [detail-corrections 报告](reports/detail-corrections-2026-12-17.json)：机身和导轨固定，仅喷头横移；原照完整、纸边入袋；尺刀可悬停和拖动 |
| 四原照／64 成片及原始字节 | [library-64 报告](reports/library-64.json)；后续 UI 轮次没有改动库与原始媒体 |
| GitHub检查点 | [github-checkpoint报告](reports/github-checkpoint-2026-12-17.json)：主体提交43aa5ea的532文件逐blob匹配，6关键文件逐字回读，四原照／68输出版本完整 |
| 本轮文件标准化 | [整理报告](reports/standardization-2026-12-17.json) · [整理说明](../development/STANDARDIZATION.md) |

当前基准图为上方 drag-fixed-desktop.jpg；detail、quiet、workshop、refined、library、workflow 等截图仅证明各自当时的轮次，文案和控件可能已经改变。完整轮次见[历史索引](HISTORY.md)。

## 已有交互回归范围

最近一轮浏览器回归包括：顶部归位／声音／关于，打印机及手机托板状态／场景／打印；原照拖入直印、成片按住超过自动归档期限、点击对比、Escape 取消、二次拖动收藏、空闲自动收片、归位回出纸口。390px 相纸及操作范围、320px 无横向溢出通过，最终 warn／error 为空。

桌面临时纸片位置不持久化，显式收进 Prints 才成为收藏。最近一轮没有重跑完整自定义制作单／两次修订链路；其旧验证及 ZIP 副本保留，不把夹具导入测试视为图像质量通过。

## 常规验证

```sh
npm run check
npm test
```

check 包含运行与文档引用、7 运行脚本、Skill／素材库生成快照以及49份原始媒体／历史保护文件；test 当前为7项。整理专用逐字对比见整理报告，本轮结果单独记载，不覆盖历史 JSON。

## 验证边界

- 浏览器仿真不等于真机；Safari、真实设备和 file 协议未自动验证。
- 静态检测有纹理背景对比度、阴影、裁切等提示，不声明 WCAG 合规。
- 64 成片为预生成艺术 Demo，不是实时生成、历史身份或工程几何验收。
- 浏览器资料依来源地址保存，无云同步。localhost 用于隔离测试，不清空主预览 127.0.0.1 的资料。
