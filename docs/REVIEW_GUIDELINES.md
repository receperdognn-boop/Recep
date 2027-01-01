# Review guidelines

Reviewers should verify behavior, not just file count.

## Correctness
- Check the actual runtime path from popup action to content-script response.
- Verify errors are surfaced in the popup.
- Verify storage writes and deletes are scoped to the current origin.

## Privacy
- Check every newly read field attribute and every stored value.
- Reject unnecessary permissions and remote data transmission.
- Confirm fixtures contain synthetic data only.

## Tests
- Require regression tests for fixes.
- Prefer small tests that fail before the fix.
- Do not accept claims of browser compatibility based only on VM tests.

## Documentation
- Keep feature descriptions aligned with implementation.
- Mark planned work as planned.
- Describe security limitations plainly.
