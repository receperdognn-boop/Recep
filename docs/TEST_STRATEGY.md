# Test strategy

## Unit tests
Use Node's built-in test runner for deterministic logic and Chrome API test doubles. Tests should cover positive cases, exclusions, malformed inputs, and failure paths.

## Static validation
Validate the Manifest V3 structure, popup references, and JavaScript syntax on every push and pull request.

## Manual browser tests
Use the HTML fixtures under `tests/fixtures` to verify actual Chrome injection, storage, focus, and user-visible status behavior.

## Security testing
Review sensitive-field heuristics as a defense-in-depth measure only. Test false negatives and document the fact that page-controlled attributes can be misleading.

## Release gate
Do not call a release tested until automated checks and the relevant manual checks have completed successfully.
