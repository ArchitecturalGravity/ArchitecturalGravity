# AgStudio web interaction parity patch

This directory implements two browser-side behaviors against the reference desktop contracts:

1. **Reference pulsation:** semantic identity of the selected anchor/reference, exact code-point-to-UTF-16 spans, timing, scheme opacity and speed, and selection/tab/document lifecycle.
2. **Infer Map zoom:** bounded between whole-document vertical fit and 1:1, recalculated on resize and restored-state changes.

## Integration (required before the fix becomes visible on the website)

The current static web deployment contains `modules/agstudio/dist/0.2.0-web.4/app.js`,
but that deployed file is not present in this repository and Porkbun's connected
hosting interface cannot read its contents. **These tested primitives are not
automatically loaded by the existing website.** Do not overwrite the live bundle,
manifest, or index page without inspecting the deployed code.

Import `ReferencePulseController`, `sourceSpansToUtf16`, and
`InferMapZoomController` from `interactions.mjs` into the maintained web frontend.

For pulse animation, provide the editor's overlay/highlight renderer as `paint`
and browser `requestAnimationFrame`/`cancelAnimationFrame` callbacks.
Feed `start` exact symbol and resolution spans from the language engine in
**Python code-point offsets**, plus current/analyzed document IDs and sources,
selected symbol span, tab and correlation-panel visibility, and the loaded scheme.
The renderer must paint backgrounds without replacing syntax foregrounds,
cursor selection, or re-running analysis. Invoke `stop` on edit/hide/switch and
`dispose` when destroying the editor.

For Infer Map, measure `documentHeight` from the editor's *rendered row
geometry* (including wrapped visual rows and padding), not source-line count.
Use the map viewport's content height for `viewportHeight`; pass wheel
`deltaY` and `deltaMode` through `zoomWheel`, and call `setGeometry` on
resizes or source layout changes. Repaint on zoom; the wheel handler should
prevent default only while handling zoom over the map.

Desktop references: `AgStudio/gui/app.py` correlation and pulse routines,
`AgStudio/gui/document_map.py` minimum scale and wheel handler.
Run `node --test AgStudio/web/parity/interactions.test.mjs`.

Release only after wiring into the existing frontend, end-to-end testing on
staging, and a versioned deployment with a reversible manifest switch.
