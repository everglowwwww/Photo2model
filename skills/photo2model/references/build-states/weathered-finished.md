# 4. Weathered finished model — `weathered_finished`

Scope: this module controls only the selected model subjects' surface finish. The presentation module controls terrain, support, background and props. Preserve source-supported structural damage even when removing painted weathering.

### Prompt block

```text
Build state — weathered finished model:

Render the identified subject as a completed physical scale model whose painted weathering translates the source photograph's visible condition. Preserve its geometry, poses, component count and source-supported structural damage.

Choose effects from visible evidence: dust, mud, worn paint, corrosion, fading or water stains. Match their location, distribution and relative intensity to the source; do not apply the whole list to every model. When evidence is unclear, use restrained wear rather than inventing severe degradation. Colors inferred from monochrome evidence are artistic choices, not verified historical paint schemes.

Express wear through fine painted mottling, thin layered colors, selective pin washes, localized chips and appropriately sized pigment grains. Use the underlying subject's appropriate paint sheen and material reflections. Keep fasteners, seams and mechanical contours readable. Lightly used equipment should remain lightly weathered; a severely corroded wreck may have extensive, strongly layered rust where the source supports it. Preserve the character of a rust-covered subject instead of automatically cleaning it up.

Maintain miniature-scale application even at high weathering intensity. Avoid uniformly chipped edges, oversized grime or indiscriminate orange rust where the source does not support them. Local wet sheen is appropriate only where water, damp mud or oil is supported. Do not add new breaks, missing parts, fire, smoke or dramatic destruction. Weathering strength must not turn the model into a full-size location photograph.
```

### Hard failures

- Texture size, surface treatment and photography make the subject read as full-size instead of a painted physical miniature.
- New damage or missing parts appear without source evidence.
- Generic effects replace the source condition, or a heavily rusted source is arbitrarily reduced to light dust.
- Oversized weathering conceals important geometry; extensive fine rust is acceptable when source-supported.

### Repair block

```text
Change only the selected model subjects' painted weathering. Preserve geometry, structural damage, poses, supported paint scheme, camera and composition. Keep the scenic base, terrain pigments, vegetation, water, packaging artwork, background and lighting unchanged. Correct the specific mismatch in effect type, location, intensity or particle size to match the source evidence. Keep extensive corrosion if the source requires it, expressing it with fine layered model-making techniques. Remove unsupported effects without automatically reducing all wear to a light finish. Do not add or repair physical damage.
```
