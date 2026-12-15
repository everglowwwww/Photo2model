# 3. Clean painted model — `clean_painted`

Scope: this module controls only the selected model subjects' surface finish. The presentation module controls terrain, support, background and props. Preserve source-supported structural damage even when removing painted weathering.

### Prompt block

```text
Build state — clean painted model:

Render the identified subject as a physical scale model with completed base colors and detail painting, without deliberately added operational wear. Preserve its original structure, including any broken or missing components.

Apply thin, even hobby-paint layers that preserve fine panel lines, rivets and part boundaries. Use source-supported colors; when a monochrome image leaves color unknown, choose a conservative artistic palette without claiming historical certainty. Add camouflage only when supported by the source or requested scheme. Permit gentle paint modulation and restrained panel definition for legibility, not stains, wear or fading.

Keep the main painted surfaces matte or softly satin as appropriate to the chosen subject. Existing glass, lenses and metal fittings may retain their distinct reflection and gloss. Avoid toy-like overall shine without flattening all materials to the same matte surface.

Use markings only when user-supplied or supported by the source. Preserve the approximate shapes of an existing illegible marking without inventing its wording; if no marking is present, leave that area unmarked.

Do not actively add paint chips, rust, dust, mud, oil, soot, pigment buildup, fading or environmental stains to the selected model surfaces. Depict source-supported dents and broken shapes in the clean painted finish; do not rebuild a damaged subject into an intact vehicle. These restrictions do not clean or repaint the scenic base or box illustration.
```

### Hard failures

- Applied operational wear appears on the model, including chips, dirt, rust or fading; subtle panel definition alone is not wear.
- Prominent invented markings or lettering appear.
- Uniform toy-like gloss or uniform matte treatment erases the distinction between paint, glass and metal.
- The finish change repairs structural damage or introduces unsupported camouflage or markings.

### Repair block

```text
Change only the selected model subjects' surface finish. Preserve geometry, existing structural damage, poses, supported colors and markings, camera and composition. Keep the scenic base, terrain pigments, vegetation, water, packaging artwork, background and lighting unchanged. Restore clean thin hobby paint and restrained panel definition; retain appropriate reflections on existing glass and metal. Remove applied wear and unsupported markings only from the model surfaces. Do not repair physical breaks or erase colors from the surrounding presentation.
```
