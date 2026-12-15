# Collection envelope v2

- Date: 2026-12-15 (Asia/Shanghai).
- Deliverable: `assets/objects/collection-envelope-v2.png`.
- Mode: built-in image_gen, single raster product-mockup with genuine transparent alpha. No CLI fallback.
- New version only; no old assets, app code, browser state or Git changed.
- Original retained: `/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-6e93a98f-1c62-4d6f-b04c-2df9915c6e75.png`.
- Reference inspected before generation: `docs/qa/desktop-final.jpg`. It supplied warm material/lighting context only, not content or layout.
- One generation accepted; no repair pass.

## Exact resolved prompt

```text
Use case: product-mockup
Asset type: a single isolated transparent raster object for a retro Photo2Model workbench HTML interface, displayed about 320 px wide.
Primary request: photograph one completely CLOSED vintage archival photo envelope, warm natural ivory-beige thick cotton-fiber paper, tied shut with circular paper buttons and thin cotton string.
Input image 1 is a style and lighting reference ONLY: match the warm tactile paper and restrained realism of the workbench interface. Do not reproduce its layout, text, photos, printer, cutting mat, desk or background.
Composition and camera: portrait canvas exactly 4:5 (width:height 1:1.25). The entire envelope is centered and occupies about 90% of the canvas with clear transparent margins. STRICTLY 90-degree overhead orthographic flat lay: all four envelope edges parallel to image edges, no rotation, no perspective convergence. Only the top paper surface is seen. No visible upright side wall, front vertical face, side face, tray depth, open gusset or exposed interior.
Envelope construction: one broad softly folded sealing flap lies flat over the upper portion and fully closes the envelope. Subtle overlapped paper seams and compressed fold lines. Two small round beige paper closure disks in the upper-middle region, joined and securely wound with a fine ecru cotton string in a believable figure-eight closure. All contents hidden; envelope is truly closed. Clean rectangular main silhouette with softly worn corners, slight edge dents, visible cotton fibers and modest handling creases. Thick tactile paper, carefully kept and only lightly aged.
Blank UI surfaces: in the lower quarter of the envelope, one horizontal muted deep forest-green paper label, entirely blank, roughly 51% of the envelope width and 8% of its height. Beside it on the right, one small warm ivory blank paper count plaque, roughly 24% of envelope width and the same height. Keep both surfaces unobstructed, flat, sufficiently uniform for HTML text overlays. No printed text anywhere, no letters, numbers, symbols, stamps or logos.
Lighting and realism: true physical object product photography, soft natural window light from upper left, delicate bright paper-edge highlights, authentic local contact shadows between flap, disks, string, labels and envelope; a small soft cast shadow to lower right carried in transparent alpha. Fine photographic material detail remains legible at 320 px width. Warm balanced color suited to a medium muted green cutting mat.
Background: genuine alpha transparency, not a white or checkerboard background. Isolate the complete single object and its subtle shadow. Do not paint a desk or mat.
Avoid: vector artwork, illustration, icon, cartoon, 3D-render plastic appearance, flat graphic shading, excessive dirt, stains, torn paper, grunge, yellow sepia wash, glossy laminate, photos, protruding contents, open envelope, unfolded backing board, extra objects, dramatic perspective, visible side walls, text, watermarks.
```

## File and alpha measurements

Read-only PNG decoding with Python standard library; no raster postprocessing.

- Dimensions: **1122 × 1402** (width/height 0.8003, approximately 4:5).
- PNG color type: RGBA, 8 bits per channel.
- Alpha range: **0–255**.
- Fully transparent pixels: 266,390.
- All pixel rectangles below use right/bottom exclusive coordinates.
- Alpha > 0 bbox: `[0,26,1094,1386]`. Very faint edge/shadow/noise pixels extend beyond the visually significant object.
- Alpha > 10 bbox: `[56,95,1077,1352]`, normalized `[0.049911,0.067760,0.959893,0.964337]`.
- Alpha > 128 bbox: `[57,96,1063,1337]`, normalized `[0.050802,0.068474,0.947415,0.953638]`.
- Alpha > 250 bbox: `[59,97,1061,1335]`, normalized `[0.052585,0.069187,0.945633,0.952211]`.
- Strong object silhouette occupies about 89.7% of canvas width and 88.5% of canvas height. Thin soft cast shadow extends down/right.

## HTML text anchors

Coordinates are measured in the original image canvas, before any CSS transform. Green label boundary was estimated by a green-color pixel test; count plaque and safe rectangles were visually measured and are conservative estimates. Use the image's full 1122 × 1402 box for normalization.

| Surface | Visible bounds px | Center px | Center normalized | Safe text rectangle px | Safe text rectangle normalized |
| --- | --- | --- | --- | --- | --- |
| Green label | `[122,1149,675,1260]` | `[398.5,1204.5]` | `[0.355169,0.859130]` | `[145,1170,651,1239]` | `[0.129234,0.834522,0.580214,0.883738]` |
| Ivory count plaque | `[700,1151,998,1258]` | `[849,1204.5]` | `[0.756684,0.859130]` | `[722,1172,974,1237]` | `[0.643494,0.835949,0.868093,0.882311]` |

At 320 px image width (about 400 px high), the label center is approximately (113.7,343.5) px and count center (242.1,343.5) px. The green safe text area is approximately 144 × 20 px; count safe area approximately 72 × 18.5 px. Suggested overlay intent is MODEL PRINTS and a count; neither is baked into the raster.

## Visual inspection

Accepted as one closed top-down archival envelope. Rectangular edges remain parallel to the image, with no open backing board, photos, exposed contents, tray interior or standing side walls. The closed broad flap, two round paper disks with small metal eyelets, and wound cotton string are readable. Thin paper edge/contact shadow appears at the right and bottom. It is not an upright storage pocket.

Warm ivory-beige fiber paper shows subtle creases and moderate corner wear; no heavy stains or torn holes. Left/top edge highlights and flap/label/string contact shadows match upper-left light. The green label and ivory count plaque are blank and unobstructed. The entire object is present with transparent margins. Photographic texture is visible; no vector-style outlines, text, watermark or illustrations observed.

Limits: generative photography, so material microdetail and tiny closure construction are interpreted. Texture contrast is stronger than the earlier flatter collection pocket and should be judged at the intended 320 px display width. Very faint alpha pixels outside the significant silhouette are retained from the generated original; no manual matte removal was performed.

