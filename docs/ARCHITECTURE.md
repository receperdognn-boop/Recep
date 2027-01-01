# Architecture

## Runtime flow

1. Chrome opens `popup.html` when the user activates the extension.
2. `popup.js` queries the active tab and injects `content.js` using the `scripting` permission.
3. The popup sends one of three user-initiated actions: save, fill, or clear.
4. `content.js` discovers supported native controls and applies a best-effort sensitive-field exclusion.
5. Values are stored in `chrome.storage.local`, partitioned by the active page's exact origin.

## Storage model

The `smartFormAssistantValues` key contains an object whose keys are origins (scheme, host, and port) and whose values are field-key/value maps. Filling on one origin reads only that origin's map. Clearing on one origin deletes only that origin's map and preserves other origins.

This is isolation by origin, not by path or individual form. Two applications hosted on the same origin can still share saved field keys. Local storage is not encrypted.

## Trust boundaries

- Webpages and their field attributes are untrusted.
- The sensitive-field heuristic is defense in depth, not a security boundary.
- Refill dispatches input/change events that page scripts can observe.
- Saved values may be accessible to other software or people with access to the browser profile.

## Current limitations

No background service worker, remote API, account system, encryption layer, import/export, per-form profiles, or automated cross-browser test harness is implemented.
