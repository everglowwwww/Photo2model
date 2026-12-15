# 4. Generated model-kit box display — `generated_box_display`

Scope: this module controls support, scenery, background and photography. The selected build-state module controls the foreground model's finish. Do not repaint the subject merely to match its environment.

Visual reference: supplied RSO, M24 and PBY box displays. Generate the box from the historical subject; no real box upload is required. Use the requested Tamiya-inspired white-space layout and illustrated-subject hierarchy as design cues; the generated package is a concept for this model, not evidence of an existing product.

### Prompt block

```text
Presentation — generated model-kit box display:

Create a plausible fictional scale-model kit package specifically for the identified subject, derived from the subject blueprint rather than copied from an existing real product.

Use a Tamiya-inspired classic Japanese kit-box composition as a layout reference: a rectangular white paper-wrapped cardboard box, generous white margins, a large painted hero illustration, a bold compact subject title near the top and an optional modest scale label. Give the illustration volume through painted highlights and shadows while keeping it visibly printed on a flat cardboard face, distinct from the physical miniature in front. Use restrained technical typography and sparse graphic rules for visual hierarchy. Create original, unbranded concept packaging rather than reproducing an existing commercial box, manufacturer logo or product number.

The package artwork must depict the same subject identity, silhouette, major component count and evidence-supported configuration as the foreground model. Its illustration need not use the identical camera angle, but must not invent unseen structure or change variants. Preserve distinctive source-supported damage; finished paint in the illustration does not authorize repairing a wreck. It may translate the historical scene into a simplified painted setting contained entirely within the printed artwork. Historical sky or landscape may appear there, never as the physical studio background.

Allow only two prominent readable text elements on the generated package:
1. "{{box_title}}"
2. "{{scale_label}} SCALE MODEL KIT" when a scale was selected.

Leave other areas clean or use understated graphic lines and color blocks, not pseudo-writing or illegible text texture. Omit the scale line entirely if no scale was selected. Do not invent a manufacturer, logo, barcode, award badge, product number, unit history, slogan or certification.

Place one closed kit box upright behind and slightly to one side of the foreground model. Show the illustrated front and, where the source-relative camera permits, a narrow side or top face so the box reads as a solid object, with plausible lid depth, folded edges and contact with the tabletop. The box may be taller and occupy more image area than the model, as real kit packaging often does; secondary means subordinate in attention, not necessarily smaller. Keep its title and enough hero artwork visible above or beside the model. The model may overlap the lower box face, but the box must not occlude the physical model. Separate printed and physical silhouettes so they do not merge or look like two physical vehicles.

Support the foreground subject on a low, bounded base selected from its story and physical needs, independently of build state. Use a compact scenic base when near-ground relationships matter, a restrained runway board for an aircraft when appropriate, or a simple plinth or cradle when no scenery is needed. Preserve critical crew and supports. Keep the complete base silhouette inside the frame with clear surrounding studio surface. The physical model, base and cardboard box must share one camera and implied horizon; printed artwork may have its own depicted viewpoint. Do not raise the physical camera to expose the base top or box lid. Do not automatically add a cutting mat to unfinished states or terrain to weathered ones. Bare and primed models remain unfinished even on a colored scenic base beside finished box art.

Photograph the arrangement as a tabletop model-and-kit presentation, with broad diffused key light, gentle fill, grounded contact shadows and a seamless light-gray or warm-gray studio background. Keep the lighting equipment out of frame and avoid glare washing out printed artwork. The physical model receives the clearest detail and visual emphasis; the box may be slightly softer, but its title and subject illustration remain recognizable. Leave enough breathing room to read the base and box as separate physical objects. No full-size historical sky or landscape exists outside the printed illustration.

Do not create a floating box, retail shelf, multiple boxes, open box full of unrelated parts, a second physical copy of the model, or a packaging-only mockup without the foreground miniature.
```

### Generated title rules

```text
If a precise subject name is supplied by the user or clearly supported by readable evidence, use that exact name as {{box_title}}.

If identity is uncertain, derive a conservative functional title from visible evidence, such as:
- EIGHT-WHEELED ARMORED CAR
- TRACKED RECOVERY VEHICLE
- TWIN-ENGINE FLYING BOAT
- FIELD ARTILLERY TRACTOR

Never invent a manufacturer, variant code, theater designation, or product number merely to make the box look authentic.
```

### Hard failures

- The original unbranded concept is replaced with a copied commercial box or invented manufacturer identity.
- The generated package depicts a different vehicle or subject variant.
- The package takes visual priority, hides the physical model or merges its illustration with the model; larger box size alone is not a failure.
- Large invented text, fake product numbers, or gibberish wording appears.
- The physical background becomes an outdoor sky or landscape.

### Repair block

```text
Correct only the identified presentation defect, preserving the foreground model's geometry, selected build state, figures and correct base details. For packaging defects, repair only the box or its placement: use an original white unbranded kit box with a large painted illustration of the same subject, a readable "{{box_title}}" and optional selected scale label. Replace invented text with clean spacing or graphic rules. Ground it behind the model, reveal a narrow side or top only where the unchanged camera permits, and separate printed from physical silhouettes; keep the title and hero artwork recognizable. If the defect instead concerns the studio background, support contact or crop, adjust only those elements, allowing modest reframing while retaining source-relative camera height, pitch and viewing direction, shared by all physical objects. Do not repaint the miniature or rebuild correct scenery.
```


## Composition with build states

Keep a bare or primed foreground model unfinished; box artwork may portray the same subject with finished paint. Box artwork is a printed depiction, not an extra physical model. Maintain the same defining geometry and source-supported damage. If no scale is selected, omit its label entirely. Use blank spacing or understated graphic rules instead of inventing small factual claims.
