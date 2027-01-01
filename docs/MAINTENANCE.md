# Maintenance

## Routine checks
- Review new issues for reproducible bugs and privacy/security implications.
- Keep dependencies and GitHub Actions versions under review.
- Run automated tests after every behavior change.
- Review the permission list whenever the manifest changes.
- Update known limitations when behavior changes.

## Issue quality
Ask for synthetic reproduction steps, Chrome version, operating system, expected result, and actual result. Do not request credentials, cookies, identity documents, payment details, or real form contents.

## Release discipline
Only publish a release after the exact commit has passed automated checks and relevant manual browser tests. Record actual results; do not infer success from a workflow being queued.
