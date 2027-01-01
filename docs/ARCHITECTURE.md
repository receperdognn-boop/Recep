# Architecture

## Current runtime

The extension is a Manifest V3 popup-driven prototype.

1. Chrome opens `popup.html` when the user activates the extension.
2. `popup.js` queries the active tab and injects `content.js` using the `scripting` permission.
3. The popup sends one of two messages: `saveFormValues` or `fillFormValues`.
4. `content.js` discovers supported form controls and applies a best-effort sensitive-field exclusion.
5. Values are stored through `chrome.storage.local`; no application server is configured.

## Trust boundaries

- The webpage is untrusted and may contain misleading labels or dynamically changing fields.
- Extension storage is local browser storage, not an encrypted vault.
- A field-name heuristic cannot reliably identify every sensitive field.
- A page may observe input/change events dispatched during refill.

## Current limitations

The prototype has no background service worker, remote API, account system, encryption layer, import/export flow, or automated cross-browser test harness. Do not describe these as implemented features.

## Design direction

Keep operations user-initiated, minimize permissions, avoid remote transmission, and make matching and sensitive-field decisions visible and testable.
