# Repository guidance for coding agents

## Project scope
Smart Form Assistant is an early Manifest V3 Chrome extension. Keep all behavior user-initiated. Do not add remote transmission, background collection, form submission, or broad permissions without an explicit design review.

## Safety and privacy
- Never store or include real credentials, payment data, identity numbers, or personal form contents in fixtures.
- Treat webpage-provided labels and attributes as untrusted.
- Sensitive-field filtering is heuristic and must never be described as guaranteed.
- Keep storage partitioned by exact origin. Do not silently migrate legacy unscoped values across sites.
- Local storage is not encryption.

## Engineering workflow
- Read the manifest, popup, content script, and relevant tests before editing.
- Add a regression test for every behavior change.
- Run `npm test` and `npm run check`.
- Update README and docs when user-visible behavior changes.
- Do not claim tests, browser compatibility, or security review passed without evidence.
- Keep changes small and explain permission changes.

## Review checklist
- Is the feature explicitly user-triggered?
- Are only required fields read?
- Does the change preserve origin isolation?
- Are errors handled without exposing sensitive values?
- Are tests synthetic, deterministic, and meaningful?
