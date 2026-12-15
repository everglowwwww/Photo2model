# Ruins fixture — primed WIP / studio diorama

- Date: 2026-12-14 (Asia/Shanghai).
- Mode: built-in image_gen, style-transfer with three inspected local references.
- Deliverable: `assets/photos/ruins-primed-diorama.png`.
- Original generated output retained: `/Users/lipeilin/.codex/generated_images/01a27457-7ee7-7432-a5fa-c60cfd121823/exec-2a8d5840-e070-4a16-9006-1cb6497749cf.png`.
- Parent asset task limits: one initial generation, at most one targeted repair. Accepted initial result; no repair used.

## Input roles

1. `assets/photos/ruins-original.png` — source subject and camera authority. Observed one tracked vehicle, leaning on rubble, open hatch, damaged front fender area, brick/plaster ruins behind and timber structure at image right. Historical vehicle identity, exact damage cause and unseen geometry were not inferred.
2. `assets/photos/ruins-bare-diorama.png` — shared compact display layout, terrain and full dark rectangular plinth.
3. `assets/photos/ruins-weathered.png` — miniature craftsmanship/style only. Final paint, weathering, markings and tight crop were excluded.

Relevant Photo2Model references read: scene-analysis, build-states/primed-wip, presentations/studio-diorama, prompt-template, quality-check. Image-generation skill: built-in mode; project asset copied into workspace while original retained.

## Exact resolved prompt

```text
Use case: style-transfer
Asset type: landscape photo fixture for a local Photo2Model HTML demo, primed-work-in-progress state, studio-diorama presentation.
Primary request: transform the single damaged tracked vehicle in reference 1 into a convincing physical hobby-scale miniature, uniformly coated in thin matte neutral gray primer, displayed in the SAME compact ruin diorama layout as reference 2.
Input image roles: image 1 (ruins-original.png) is the authority for observed subject count, vehicle proportions and silhouette, broken/missing parts, tilt, gun direction, rubble/building relationships, and low oblique camera direction. Image 2 (ruins-bare-diorama.png) supplies the shared display layout, complete low dark rectangular plinth, compact brick/plaster/timber ruin arrangement, terrain extent and landscape framing. Image 3 (ruins-weathered.png) supplies physical miniature scale and fine material craftsmanship only; do NOT transfer its final paint, dust, rust, chipping, markings or tight cropping.
Build state: all visible vehicle surfaces, including turret, barrel, hull, wheels, tracks and spare track links, have one thin even cool neutral light-to-medium gray hobby-primer coating. It must read as sprayed dry ultra-matte primer with subtle fine surface tooth, clearly different from pale slightly satin bare molded plastic. Keep panel lines, fasteners, hinges, open hatch, damaged fenders and part boundaries crisp. No finished camouflage, decals, insignia, numbers, rust, dirt, mud or oil on the vehicle. Do not repair the depicted damage. No exaggerated filler or masking tape.
Scene and materials: retain the colored miniature terrain from image 2, reddish small bricks, off-white broken plaster, weathered brown timbers, rubble and the right-hand ruined structure. Vehicle primer state does not turn terrain gray. One vehicle only, no people or added props. Compact terrain meets the low dark display plinth.
Camera and framing: retain original source-relative low front oblique direction, pitch and vehicle lean. Do not elevate the camera to expose more terrain. Preserve a landscape aspect ratio close to 1.81:1. Pull back only enough to include the entire scenic base, all visible plinth corners and bottom edge with a calm clear margin on every side; do not crop base, ruins, gun or model. No infinite outdoor landscape or sky.
Style and lighting: highly convincing photographed handmade scale-model diorama with controlled soft studio illumination, gentle contact shadows, seamless neutral gray studio background and desk surface. Moderate depth of field keeps the vehicle and important ruin structures readable; do not rely on extreme blur to imply miniature scale. Realistic miniature terrain grain, visible base thickness and crisp assembly boundaries.
Avoid: illustration, full-size battlefield, cinematic smoke, fire, extra vehicles, invented accessories, combat events, reconstruction of missing structures, perspective change, added text, watermark, logos, digital UI.
```

## Inspection

Visually compared source and the two generated references with the returned generation. Output is 1688 × 932 pixels, landscape (~1.81:1). One vehicle remains in the same front-oblique direction with a similar lean, forward barrel and damaged fender. The full scenic base, visible plinth corners and bottom edge are inside the frame with margin. Soft neutral studio surroundings and no outdoor sky.

The vehicle, wheels, tracks and spare track links share a neutral medium-light gray dry matte coating. Fine surface texture and darker value distinguish it from the paler, smoother bare reference. No final vehicle colors, decals, rust, mud, people, added vehicles, UI or text were observed. Terrain retains colored brick/plaster/timber treatment independently of primer. Panels and fasteners remain readable.

Limits: generative interpretation, not exact geometry validation or historical reconstruction. Some small parts and textures can differ from the low-resolution source, and the shared diorama itself already contains interpreted unseen detail. Accepted for a clearly identified local demo fixture, not an engineering model or factual reconstruction.

