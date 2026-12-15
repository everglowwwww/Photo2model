# printer-v2：严格正俯视照片冲印机

- 日期：2026-12-15（Asia/Shanghai）。
- 项目文件：`assets/objects/printer-v2.png`。
- 生成方式：内置 Image Gen，`transparent_background: true`；无 CLI/API、无像素后处理。
- 最终尺寸：1604 × 980，比例 1.636735:1，RGBA8，2,134,165 字节。
- 最终源文件：`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-ea8c2698-47d5-47ec-b54e-f9f35cfbd85b.png`。
- 首版源文件保留：`/Users/lipeilin/.codex/generated_images/01a27456-4313-7380-be2d-20a3e31399be/exec-66919567-b12c-478d-ab68-cab6ba60382d.png`。
- 不更改原图 `assets/objects/printer.png`。

## 输入角色

1. `assets/objects/printer.png`：仅参考奶油灰 ABS 材质、1980年代机械质感、控制键和琥珀灯颜色；不沿用其前视角。
2. `docs/qa/desktop-final.jpg`：仅参考页面的克制材质与色调；不生成桌面、照片、文件夹或页面文字。
3. 修复输入为第一版机身，保留其机身和控件排布，只修正检修盖内机构方向并尝试收净透明外缘。

## 初次生成完整提示词

```text
Use case: product-mockup. Asset type: isolated photorealistic raster printer object for a flat-lay retro HTML workbench, with a real transparent alpha background.

REFERENCE ROLES:
Image 1 is the current cream-gray printer asset: use only its 1980s ABS color, understated amber and oxblood controls, refined tactile plastic and mechanical craftsmanship as design cues. Completely replace its front elevation and large front roller window with the strict overhead design below.
Image 2 is the current application screenshot: use only the warm muted material palette and restrained photographic realism. Do not include its desk, mat, folders, photos, paper, lettering, scene layout or lighting artifacts in the output.

Generate exactly ONE compact 1980s cream-gray desktop photograph printing machine, entirely isolated on actual transparency. Target canvas approximately 1800 by 1100 pixels, wide landscape 1.64:1. Whole object centered, occupying about 90% of the canvas with clear transparent breathing room on all four sides. Show no other object.

CAMERA IS NON-NEGOTIABLE: exact 90-degree overhead orthographic flat lay, camera sensor perfectly parallel to the TOP surface. The machine is a horizontally wide rounded rectangle, aligned exactly with canvas axes. Show ONLY its top surface and very narrow symmetric rounded-edge bevels; no visible front fascia, side wall, receding plane, isometric view, three-quarter angle, top-front view or perspective convergence. All long edges horizontal and all short edges vertical. The top is a real three-dimensional solid object with subtle bevel highlights and seam occlusion, not a flat icon. Thickness is suggested only by narrow perimeter bevel shading and a very low restrained contact shadow to lower right.

TOP-SURFACE FUNCTIONAL LAYOUT:
- Along the UPPER edge, centered at x50%, a clearly visible long NARROW BLACK INPUT PAPER SLIT running horizontally. It is a slim opening cut in the top shell, immediately near the top edge, about 38% of machine width. This is where a photograph will slide DOWN into the object from above the page. Empty black slot, no paper.
- Along the LOWER edge, centered at x50%, a matching NARROW BLACK OUTPUT PAPER SLIT running horizontally, about 48% of machine width, immediately near the bottom edge. It is on the top surface, not on a visible front wall. Empty slot, no paper.
- UPPER LEFT: one softly aged pale beige blank rectangular adhesive nameplate, roughly 30% of machine width and 19% of its height, around x10%..40%, y17%..36% of the machine. Empty uniform paper surface with no text, symbols, numbers, borders or ruled lines, suitable for two lines of dynamic HTML labels.
- UPPER RIGHT: exactly three small, realistically raised square pushbuttons aligned horizontally, warm-gray, warm-gray, muted dark terracotta red. Narrow dark gaps, believable bevels and a subtle shadow immediately lower-right of each key. One small amber indicator lamp directly to the LEFT of the three keys. Controls occupy a compact area around x66%..90%, y20%..32%, clearly separated and easy to overlay with hit areas. No glyphs or writing on the controls.
- MIDDLE/LOWER CENTRAL AREA: one restrained small dark-smoke transparent maintenance hatch embedded flush in the top shell, about 43% of machine width and 25% of height, centered around x50%, y59%. Through its tinted glass-like plastic, see a few real horizontal metal shafts and dark rubber rollers from directly above. It must read as a small top access hatch, not a large front-facing display window or giant transparent lower half. Use neat hinges or fitted seams sparingly.
- Most remaining top area is calm, uninterrupted plastic. A few discreet short ventilation grooves near upper right are acceptable only if they do not crowd the controls. No side knobs projecting from invisible side walls.

MATERIALS AND LIGHT:
Authentic fine-grained injection-molded warm cream-gray ABS, microscopic texture visible at close view but smooth at app scale; precise molded radii, controlled top-left bevel highlights, dark inset seams, very slight contact wear at plausible touch edges. No coarse scratches, yellow stains, heavy distress, speckles or noisy grunge. Deep smoke transparent hatch with restrained realistic reflections and subdued mechanics. Product photography with large soft natural window light from upper left; delicate low shadows cast toward lower right, coherent across buttons, seams and perimeter. Rich small-scale material depth, high fidelity, quiet sophisticated 1980s industrial product.

TRANSPARENCY AND EXCLUSIONS:
Outside the complete object silhouette must be genuinely transparent alpha, not white, beige, gray, black, checkerboard printed into the image, studio backdrop or desk. Preserve only a very faint narrow edge contact shadow if needed; no large shadow cloud or floor rectangle. No photograph, paper sheet, output print or source photo anywhere, including inside or behind either slit. No cables, hands, tools, props, labels with text, logos, numbers, writing, screen UI, illustrations, outlines, vector styling or promotional composition. No visible front or side fascia. Exactly one new top-down machine.
```

## 唯一一次修复完整提示词

首版检修盖内仍有朝前的打印头格栅，透明外缘有碎点，因此修复顶视机构和透明外缘。

```text
Use case: precise-object-edit. Edit the supplied isolated printer asset to correct only its top-view mechanical hatch and cutout quality. Preserve its cream-gray ABS material, wide rounded rectangular body, overhead alignment, upper input slit, lower output slit, blank beige upper-left label, amber indicator and exactly three raised upper-right gray/gray/terracotta buttons. Preserve the warm upper-left photographic light, refined material grain, bevels, seams and overall object placement.

CORRECTION 1 — STRICT OVERHEAD MECHANICS:
This must be an exact 90-degree bird's-eye orthographic photograph of the machine TOP ONLY, not a front elevation re-used as the top. Keep all body edges parallel to canvas axes, no front fascia, side walls or perspective. Inside the central smoked-plastic access hatch, REMOVE the front-facing grille/printhead with vertical face, the front view of a roller assembly, and all front-facing mechanical planes. Replace the hatch interior with the visible TOP surfaces of two horizontal dark rubber rollers, their cylindrical crowns and parallel metal drive shafts seen directly downward, small flat top surfaces of mounts at the ends, and a small flat horizontal carriage cover seen only from above. The apparatus must read like looking down into the top of a compact 1980s photo printer. No front-facing vented square block. Reduce the maintenance hatch slightly to about 43% of body width and 25% of body height, centered in the same lower-middle area, with a dark-smoke transparent flush lid. Preserve broad calm ABS area around it. Only a narrow perimeter bevel may suggest body thickness, with no visible vertical front or side panel.

CORRECTION 2 — CLEAN TRUE ALPHA:
Remove absolutely EVERY detached speck, white fleck, fiber, patch, halo and colored pixel outside the continuous printer silhouette, especially above the top edge and along the right/left edges. Outside the complete machine must be perfectly clean actual transparent alpha, no background, no fake checkerboard, no white rectangle, no large shadow cloud. The silhouette should be a single clean rounded rectangle with delicate anti-aliasing and at most an extremely narrow natural edge shadow. Retain 4–6% clear transparent breathing room on all four sides. Do not crop or clip the body. No digital pixel erasing marks or roughness.

No paper, no photographs, no text, no letters, no numbers, no logos, no icons, no desk, no other props. Keep the control positions and label proportions usable for HTML overlay. Photorealistic product cutout, not a vector illustration. Output one wide landscape transparent PNG around 1800×1100.
```

## 定位锚点

坐标相对于**整个 PNG 画布**，不是相对 alpha bbox；`rect` 格式为 `[left, top, width, height]`，`center` 为 `[x,y]`，均已归一化。`label_safe` 是铭牌内部可放两行文字的安全区。以下为基于成品目视校准的 UI 锚点，误差约数像素。

```json
{
  "label_safe": {
    "rect": [
      0.120324,
      0.232653,
      0.321072,
      0.184694
    ],
    "center": [
      0.28086,
      0.325
    ]
  },
  "key_state": {
    "rect": [
      0.695761,
      0.340816,
      0.052369,
      0.086735
    ],
    "center": [
      0.721945,
      0.384184
    ]
  },
  "key_scene": {
    "rect": [
      0.765586,
      0.340816,
      0.052369,
      0.086735
    ],
    "center": [
      0.791771,
      0.384184
    ]
  },
  "key_print": {
    "rect": [
      0.835411,
      0.340816,
      0.052993,
      0.086735
    ],
    "center": [
      0.861908,
      0.384184
    ]
  },
  "indicator": {
    "rect": [
      0.625312,
      0.352041,
      0.048005,
      0.061224
    ],
    "center": [
      0.649314,
      0.382653
    ]
  },
  "input_slot": {
    "rect": [
      0.280549,
      0.119388,
      0.439526,
      0.023469
    ],
    "center": [
      0.500312,
      0.131122
    ]
  },
  "output_slot": {
    "rect": [
      0.239401,
      0.867347,
      0.523067,
      0.022449
    ],
    "center": [
      0.500935,
      0.878571
    ]
  }
}
```

## Alpha 测量

用只读 PNG 解码检查，无图像修改。alpha 范围为0–255：

| 范围 | 像素 bbox [x,y,w,h] | 归一化 bbox |
| --- | --- | --- |
| alpha > 0（含极淡边缘） | [0,25,1582,955] | [0,0.025510,0.986284,0.974490] |
| alpha > 16 | [51,74,1502,844] | [0.031796,0.075510,0.936409,0.861224] |
| alpha > 128 | [52,75,1500,842] | [0.032419,0.076531,0.935162,0.859184] |
| alpha > 250 | [53,76,1498,840] | [0.033042,0.077551,0.933915,0.857143] |

alpha >128 仅有一个连通区域，即机身。外侧仍有 alpha ≤16/255 的极淡生成残留，修复未完全去除；未声称透明外缘完全无残留。建议集成时用实际页面背景检查，必要时只做展示遮罩，不把 alpha>0 bbox 当作物体的可见尺寸。

## 检查结论

- 机身与画布轴对齐，顶面正俯视；没有可见前立面或侧立面，厚度由周边窄倒角与阴影表达。
- 检修盖内部已从前向打印头改为两根滚轮冠面、金属轴和水平平盖，顶视方向更清楚。
- 上缘中央入纸槽、下缘中央出纸槽均为空；无任何照片或纸张。
- 左上空白米色铭牌，右上恰好三枚凸起按钮（灰、灰、暗陶红）与左侧琥珀灯；无额外文字或标志。
- ABS细颗粒、接缝暗部和左上光照可见，未生成桌面、背景色块或道具。
- 真透明 PNG，但极淡外缘残留仍有，上表记录其量化范围。

