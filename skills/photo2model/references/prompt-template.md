# Prompt compilation and validation

Load this file after choices are known, together with exactly one build-state file and one presentation file. Their Prompt block sections contain reusable generation text; Hard failures and Repair block sections are for post-generation review. Do not send all alternatives or repair instructions in the initial generation request.

## Base prompt

```text
Use the supplied historical photograph as visual evidence and edit target. Create a convincingly photographed handcrafted physical miniature of these subjects: {{subject_blueprint}}.
Preserve the retained subjects' identity-defining silhouettes, supported counts, poses, directions, structural damage and remaining relationships, respecting only user-approved omissions recorded in the blueprint. Match the source-relative camera height, viewing direction, pitch and visible top surfaces. All physical subjects, ground, support and background surface share one camera and implied horizon. Do not introduce an invented reverse view or an independently tilted base.
Use miniature construction, appropriate material thickness, physical contact and controlled photography to make the scale immediately legible. The selected finish controls the model surface; the presentation controls its surroundings. When a dedicated scenic base, plinth or cradle is shown, fit its complete outer silhouette inside the frame with surrounding breathing room, unless the user requests a close-up. Complete framing does not require exposing the entire top surface or naturally occluded rear edges. Widen the field of view or compact nonessential scenery rather than raising the camera or tilting the base.
Output one model photograph. Exclude social-media interface, added captions, watermarks and before/after layouts unless requested. Do not add new historical events or claim uncertain reconstruction as fact.
```

## Assembly

Final generation text = resolved base prompt + selected state Prompt block + selected presentation Prompt block + only applicable local composition rules. Replace all placeholders from the inspected image and user request. Omit unused or unknown fields. Do not pass routing codes or unresolved placeholders as substantive instructions. Resolve the complete retained-subject specification and camera lock into the base prompt; replace earlier count and relationship constraints after approved omissions instead of appending contradictory instructions. Select only relevant material clauses; do not leave a list of irrelevant vegetation, snow or water in a dry scene.

The box title and optional scale are resolved only for box mode. Generate its concept packaging from the same subject specification; never require a real packaging upload. The printed illustration may include sky; the physical background remains a studio. Box typography is a design element and cannot establish real product existence.

Material instructions must remain subject-appropriate: use styrene/resin figures, clear parts or fine brass only where plausible, not mandatory brass on every subject. No new structural damage or repairs merely because the finish changes. Source-supported damage survives a clean or bare finish. Terrain material belongs to the base; mud on terrain does not imply mud on an unpainted model.

For bases use bounded terrain or a simple plinth; use runway boards, ship cradles or compact figure bases where appropriate. Keep major anchors in focus; background blur alone does not demonstrate miniature scale. Replace real source sky and distant horizon with a seamless studio backdrop or indoor work area. Do not imply a full-size garage.

Use the available image editing tool with the inspected source. No mandatory intermediate images. For requested series, reuse a stable subject blueprint and accepted reference image while changing only the requested finish or presentation; do not promise exact geometric identity. For perspective repairs, include the original photo as the authority for viewpoint and the current result as the edit target for finish and approved subject selection. Label both roles explicitly; the defective result must not be the sole camera reference. Do not claim exact camera reconstruction from one image.

## Review after generation

Read [quality-check.md](quality-check.md), then compare against the original source, approved subject selection and chosen modules. Use only the relevant repair block; a correct material finish cannot compensate for a cropped base or inconsistent perspective. Preserve correct elements and stop after at most two targeted repairs per requested output, reporting remaining limitations.

Deliver the image, selected state/presentation, intentional omissions and meaningful deviations. For project work save the result and exact resolved prompt with descriptive versioned names; preserve earlier versions and the source. Passing text checks or producing a more attractive image does not establish perspective correctness.

## Historical context

Treat historical equipment as neutral archival/model-making subject matter. Do not invent combat events, casualties, unit identities or ideological messaging. Preserve source-supported nonproblematic markings without fabricating illegible text. If a benign transformation is rejected, permit at most one compliant neutral-museum retry with optional problematic markings removed; do not disguise disallowed intent, and disclose fidelity changes.
