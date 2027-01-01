# Privacy review checklist

- [ ] Document every field attribute read by the extension.
- [ ] Confirm that saving is user initiated.
- [ ] Confirm there is no remote transmission of form values.
- [ ] Confirm that secrets and sensitive categories are excluded.
- [ ] Explain that heuristic filtering can miss sensitive fields.
- [ ] Explain the local storage retention behavior.
- [ ] Provide a tested way to delete stored values before claiming deletion support.
- [ ] Avoid collecting page content unrelated to supported form controls.
- [ ] Use synthetic values in tests, screenshots, and bug reports.
- [ ] Re-review this checklist whenever permissions or storage behavior changes.

A checked item must be backed by code inspection or a reproducible test.
