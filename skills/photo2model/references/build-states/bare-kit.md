# 1. Bare assembled plastic kit — `bare_kit`

Scope: this module controls only the selected model subjects' surface finish. The presentation module controls terrain, support, background and props. Preserve source-supported structural damage even when removing painted weathering.

### Prompt block

```text
Build state — bare assembled plastic kit:

Render the identified subject as a precisely assembled, completely unpainted physical scale-model kit. Preserve its identity-defining details, part count, poses, missing components and source-supported structural damage.

Use light-gray molded styrene as the default body material unless the user selects another plastic color. Give it a smooth surface with gentle, low-sheen plastic reflections and no sprayed coating. Distinguish this exposed plastic from the fine, evenly diffuse matte film of hobby primer. Preserve local relief without turning every surface into uniform digital gray.

Show crisp molded detail, readable part boundaries, plausible miniature wall thickness and neatly fitted joints. Assembly seams and gate-cleanup traces should be faint and occasional, not exaggerated gaps, rough sanding or unfinished craftsmanship. Do not simplify distinctive mechanical features merely to signal model scale. Keep existing transparent parts clear; tires, tracks or other separate components may retain an appropriate dark material color.

Bare metal details are optional. Use them only to represent source-supported components; do not add grilles, guards or straps simply to create brass accents. For resin-cast figures or other non-styrene parts, use appropriate unpainted material while retaining the clean assembled-kit appearance.

Do not apply primer, paint, camouflage, decals, weathering or colored dirt to the selected model subjects. Express existing breaks, dents and missing parts in bare material; removing painted rust must not repair the underlying shape. This surface restriction does not remove terrain, vegetation, water or pigments from a separately selected scenic base, or color from printed box art. Avoid a full-size gray vehicle, clay sculpture or CGI viewport appearance.
```

### Hard failures

- The model has camouflage, decals, weathering, rust, or mud applied as finish to the model itself.
- The surface reads as painted metal rather than molded styrene.
- The result could be mistaken for a full-size monochrome vehicle.
- Coarse seams or cleanup marks replace the intended precise assembly, or key geometry is simplified or repaired.

### Repair block

```text
Change only the selected model subjects' surface finish. Preserve geometry, part count, structural damage, poses, camera and composition. Keep the scenic base, terrain pigments, vegetation, water, packaging artwork, background and lighting unchanged. Remove applied primer, paint, decals and weathering only from the model surfaces. Restore smooth light-gray bare styrene with gentle plastic reflections, crisp existing details and neat joints; retain appropriate clear or separate-material parts. Do not add metal accessories or repair broken geometry.
```
