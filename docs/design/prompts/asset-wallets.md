# 照片夹素材生产记录

日期：2026-12-14（Asia/Shanghai）

两张均由内置图像生成工具制作，`transparent_background: true`，每张一次生成，无修图或二次生成。HTML 负责真实文字、照片、按钮和交互；图像只负责无字的纸质物件。尺寸及透明边界来自 PNG 像素检查；坐标为相对于整张图像的归一化坐标，定位时需结合页面中的实际显示尺寸复核。

## 原照夹

- 网页素材：`assets/objects/source-wallet.png`
- 生成原图：`/Users/lipeilin/.codex/generated_images/01a27456-c207-7392-a3b3-83c17a76b5c5/exec-41d47323-f488-46cd-aaa9-9c857ac396b8.png`
- 参考图：`/Users/lipeilin/.codex/generated_images/01a27426-2b4e-7873-9e1d-f758a40aaaef/exec-799ace99-b5a6-431c-b825-b4623678a170.png`，即项目中的 `docs/approved-concept.png`。仅参考已确认概念中的左侧牛皮纸夹造型、颜色和材质。
- PNG：1216 × 1293，RGBA，具有真实透明通道。
- 非零透明边界：`[57, 14, 1154, 1293]`；alpha > 127 的边界：`[66, 18, 1150, 1276]`。
- 上方空白标签：x `0.234–0.624`，y `0.045–0.121`。
- 前袋上缘：两侧约 y `0.635`，中间水平段约 y `0.680`。
- 分层方式：完整图像置于照片下方作为后背；同一图像副本按前袋轮廓裁切后置于照片上方，文字最后叠加。前袋拐角并非一条绝对水平线，需要按图像轮廓避开露缝。

实际生成提示词：

```text
Use case: product-mockup / isolated UI raster asset. From the supplied concept, recreate ONLY the empty warm kraft photo wallet on the LEFT as a brand new isolated transparent-background object. Do not reproduce any other part of the UI. It will be layered into HTML. The wallet should nearly fill canvas, tight alpha bounds, front orthographic view with parallel sides and no perspective. Total object width-to-height about 0.94, 900 x 960 target. Smooth oat-tan kraft paper, subtly fibrous realistic surface, muted clean retro materials with refined seams and edge highlight, no distressed grunge. Shape: tall flat rear backing panel with small stepped raised index tab near upper left; blank cream rounded rectangular label on the index tab; shorter front pocket / lip across the lower 32 percent of total height with subtle curved upper seam and a small antique brass round snap near front center. Keep full rear backing behind the pocket solid warm kraft and blank. NO PHOTOS, no papers inserted, no letters, NO TEXT, no words, no printed icons. Dynamic HTML photographs will be inserted between its back and front lip. The pocket geometry must provide a clearly separable horizontal lip area at approximately y=68% of height. Keep top edge of lower pocket relatively horizontal with slightly shallow curved corners. Very thin natural contact-shading within object only, no ground plane or shadow outside alpha silhouette. Do not include table, green mat, printer, ruler, knife, hands, or any UI labels. Actual transparent alpha background. Planar skeuomorphic art direction preserving the exact craft, softness and paper-color spirit of supplied concept.
```

## 成品收纳夹

- 网页素材：`assets/objects/collection-wallet.png`
- 生成原图：`/Users/lipeilin/.codex/generated_images/01a27456-c207-7392-a3b3-83c17a76b5c5/exec-4536a89a-228b-4b64-b9e3-76902190e73a.png`
- 第一张参考图：上述已确认概念图，仅参考右侧收纳区域的角色与整体视觉。
- 第二张参考图：项目中的 `assets/objects/source-wallet.png`，用于统一纸质、边缘、光照和精细程度，不复用其索引页签与黄铜扣。
- PNG：1243 × 1266，RGBA，具有真实透明通道。
- 非零透明边界：`[0, 33, 1197, 1239]`；alpha > 127 的边界：`[55, 42, 1187, 1229]`。最左侧存在极低 alpha 的微小像素，使非零边界延伸至 x=0；实物主体以不透明边界为准。
- 前袋上缘：两侧约 y `0.641`，中间水平段约 y `0.697`。
- 深绿色空白标签：x `0.105–0.557`，y `0.776–0.866`。
- 奶油色计数标签：x `0.587–0.900`，y `0.776–0.866`。
- 分层方式：完整后背、HTML 成片、按前袋轮廓裁切的图像副本、HTML 标签及计数。纸袋保持空白，照片与文案可独立更新。

实际生成提示词：

```text
Use case: product-mockup / isolated UI raster asset. Create ONLY ONE empty archive sleeve for finished photographic prints, isolated with actual transparent alpha background, tight bounds, width-to-height approximately 0.98. Output target about 1000x1024. It is the right-side completed-print collection sleeve from the first supplied reference, with clean paper surface craftsmanship matching the source wallet in second reference. Make a new individual image, not a complete app screenshot.
Shape: a tall simple rectangular rear backing panel, gently rounded top corners, clean thin paper edge; short front pocket lip across lower 28 percent of height, top seam almost horizontal with small shallow inward corner curves. All planes front-on orthographic, screen-plane rectangles, no perspective, no visible top/side boxwalls, no deep extrusion. This is a flat paper folio / sleeve, NOT a tray or open box. Warm light cream archival cardstock, a little lighter and less ochre than the kraft source-wallet reference, refined tiny paper fibers and slight clean edge highlights. No dramatic wrinkles, grunge or aged orange stains. Include one EMPTY muted dark forest-green horizontal rectangle label on lower-left of FRONT pocket, and one smaller EMPTY warm cream rectangular count label on lower-right front pocket. Subtle inset edges on labels. No lettering or text on either label, NO NUMBERS, no symbols, no icon, no graphics. No brass snap, no index tab needed, no zipper. No inserted photos, no loose pages: full rear backing visible as blank warm cream cardstock where dynamic HTML photographs will be layered. No cutout window. No table, mat, printer, other folder, plants, hands, random props or external drop shadow. Front lip begins at approximately y=72% and covers bottom28% so duplicate image can be clipped into front/back layers. Planar skeuomorphic refined retro art, soft clean neutral daylight, transparent background outside the exact silhouette.
```

## 已检查与边界

- 两个物件均为空照片夹，没有烘焙照片或文字，适合叠加动态内容。
- 两张均采用正面平面构图，纸面边缘保留少量拟物高光和内部接缝阴影。
- 网页的阴影、裁切和文字需以浏览器效果为准；本记录中的坐标只描述素材，不代表页面已经通过验收。
- 生产方式沿用“材质图像、可编辑文字、交互热区分层”的思路；没有修改个人主页 2.0 的原始素材。
