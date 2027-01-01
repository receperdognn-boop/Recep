# Browser test fixtures

Open these local HTML files in Chrome when following the manual test plan.

- `basic-form.html` contains ordinary native controls with synthetic values.
- `sensitive-fields.html` contains examples that should be skipped by the current implementation.

These fixtures are intentionally static and contain no real user data. They are manual browser fixtures; the Node unit tests use test doubles rather than a real browser DOM.
