# 2. Primed work in progress — `primed_wip`

Scope: this module controls only the selected model subjects' surface finish. The presentation module controls terrain, support, background and props. Preserve source-supported structural damage even when removing painted weathering.

Visual reference: supplied Magirus ARW work-in-progress screenshot. Gray, red-brown and brass-colored regions are visible; their exact real materials cannot be verified from the screenshot. Their use as primer, putty or replacement parts here is intentional art direction, not a factual identification.

### Prompt block

```text
Build state — primed work in progress:

Render the identified subject as a carefully assembled physical scale model during preparation for final painting. Preserve its component layout, poses and source-supported structural damage.

Cover most body surfaces with a thin, even light-gray hobby-primer film: finely matte, diffusely reflecting light, with crisp panel lines and fasteners still visible beneath it. This is a sprayed surface treatment distinct from the gentle sheen of exposed molded plastic.

Where structurally appropriate, leave a few existing components or local preparation areas in bare plastic, warm filler tones, muted red-brown undercoat or unpainted metal. Select only relevant material contrasts; red-brown wheels, brass grilles and masking tape are not mandatory. Use fine brass only for a source-supported component. Consider masking only where an existing clear part requires it; do not create new windows, grilles or accessories. Keep any sanding or assembly traces subtle and localized.

Keep the model surfaces clean and ready for painting, without final colors, camouflage, decals, painted wear, rust, mud, pigment dust or oil stains. Local red-brown areas should read as preparation materials rather than corrosion. Preserve existing broken or missing structures under this finish instead of filling them back into intact parts. Terrain and printed box artwork retain the treatment specified by the presentation module.
```

### Hard failures

- Final camouflage, decals, dirt, rust, or completed weathering appears on the selected model surfaces.
- The subject lacks physical part boundaries and coating cues and reads as generic digital gray; a coherent all-gray primer coat alone is not a failure.
- Red-brown areas look like natural rust rather than primer or filler.
- Brass, masking or colored subassemblies are added at the expense of source-supported structure.

### Repair block

```text
Change only the selected model subjects' surface finish. Preserve geometry, structural damage, component count, poses, camera and composition. Keep the scenic base, terrain pigments, vegetation, water, packaging artwork, background and lighting unchanged. Restore a thin matte light-gray primer coat with crisp underlying details. Include local bare material, filler, red-brown undercoat or exposed metal only where justified by existing parts; add no mandatory brass or masking. Remove final paint schemes, decals and applied weathering only from the model surfaces.
```
