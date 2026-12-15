# Quality check and targeted repair

Compare with the original photo AND the user's approved subject selection. A user-approved omission is not a fidelity failure; an unapproved omission is. Never use visual polish as evidence that camera geometry is correct.

## Acceptance gates

All applicable gates must pass before calling the result successful:

- Retained subject counts, identity-defining geometry, poses and remaining relationships are supported. Omitted subjects and their dependent elements have not returned.
- The selected build state affects model surfaces only; terrain, props and printed box art remain independent.
- A dedicated scenic base, plinth or cradle has its entire outer silhouette inside the frame with breathing room, unless a close-up was requested. Natural rear-edge occlusion is acceptable. A workbench/mat itself need not fit entirely.
- Source-relative viewing height, pitch and direction remain consistent. Model, terrain, puddles, base and physical props plausibly share one camera and implied horizon. A rotated base need not have edges parallel to the subject. Box artwork is a printed image, not another physical camera geometry.
- Studio modes have no real outdoor sky or infinite landscape outside any printed artwork. Workbench mode remains an indoor small-model workspace.
- Physical model character is immediate, supported by at least three independent cues such as fine painted weathering/material finish, kit/cast construction, scale-appropriate terrain, a physical display boundary and controlled studio contacts. Blur alone is insufficient.
- No unsupported prominent text, wrong-subject box art, accidental duplicates or invented dramatic events.

Check perspective using several cues: visible roof/top surfaces, ground foreshortening, same-plane puddles, receding base edges, figure placement and track/foot contact. The implied horizon can be invisible in a seamless studio. Do not invent exact lens calibration or label a difference in edge slopes a proven error. If evidence is insufficient, report uncertainty; “less top-down than before” is not equivalent to “perspective verified.”

## Repair routing

Read only the repair instructions needed for the defect:

- Wrong finish: selected build-state Repair block.
- Base crop, background, scenery or box placement: selected presentation Repair block.
- Perspective mismatch: use the block below with the original photo AND current result. This overrides any instruction to keep a defective camera or ground projection unchanged.
- Subject selection/count: update the blueprint from the user's decision first, then repair only affected subjects and their dependent connections.

### Shared perspective repair

```text
The original photograph is the camera/geometry authority; the generated image is the edit target and reference for the chosen finish and approved subject subset. Correct only the inconsistent projection. Match source-relative camera height, pitch, viewing direction and visible top surfaces. Reproject ground, dedicated base and physical props under that same camera, with compatible vanishing directions on one implied horizon and plausible contact. Do not tilt a base independently beneath the subject. Keep the approved subject subset, geometry, poses, materials, lighting and style wherever compatible with this correction. Fit the whole base through wider framing or compact nonessential scenery, not camera elevation. Natural occlusion of rear edges is allowed. Do not reintroduce omitted subjects or real outdoor sky.
```

### Subject selection repair

```text
Use the updated approved subject list and counts. Remove or restore only the specified subject and its dependent people, loads or connections. Preserve the retained subjects' own fittings and all remaining relationships. Do not leave a connection terminating at an absent object. Do not invent hidden geometry to fill the gap; adjust only unnecessary empty scenery. Preserve the chosen state, source-relative viewpoint, consistent ground plane and complete base framing.
```

## Stop and report

Make at most two targeted repair attempts for a requested output, stopping earlier when applicable gates pass. If repair degrades correct features, keep the best earlier version and explain the tradeoff. If still unresolved, deliver it as a test result with the remaining defect, not a validated success. Save non-destructive versions and the exact prompt/reference roles; disclose inferred colors and approved omissions.

For skill maintenance, validate routing separately from visual behavior. Recheck a source with cropped secondary subjects, one low-view scene and one high-view scene before claiming general perspective reliability. A single example or structural validator cannot validate all sixteen state/presentation combinations.
