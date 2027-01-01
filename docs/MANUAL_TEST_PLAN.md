# Manual test plan

Run this plan in a clean Chrome profile with no real personal data.

## Installation
- [ ] Load the unpacked extension from the repository root.
- [ ] Confirm the extension icon and popup title are visible.
- [ ] Confirm no unexpected permission prompt appears after installation.

## Save
- [ ] Open a local HTML page containing text, email, textarea, and select controls.
- [ ] Enter synthetic values and click Save.
- [ ] Confirm the popup reports the number of saved fields.
- [ ] Inspect extension local storage and confirm only expected test values are present.
- [ ] Confirm empty, disabled, readonly, password, hidden, checkbox, and radio controls are skipped.

## Fill
- [ ] Clear the synthetic values and click Fill.
- [ ] Confirm matching controls are restored.
- [ ] Confirm input and change events are dispatched.
- [ ] Confirm the extension does not submit the page.

## Failure and boundaries
- [ ] Try a browser-restricted page and verify a comprehensible error is shown.
- [ ] Try a page without form controls.
- [ ] Try repeated field names and document any order-dependent behavior.
- [ ] Confirm no network request is made by the extension during save/fill.

Record Chrome version, OS, page fixture, expected result, and actual result for every failure.
