# Data lifecycle

## Storage model

The extension stores one `smartFormAssistantValues` object in `chrome.storage.local`. Each property is an exact page origin (scheme, hostname, and port), and its value is a map of generated field keys to ordinary string values.

## User actions

- **Save:** replaces the saved field map for the current origin.
- **Fill:** reads only the map for the current origin and fills matching eligible controls.
- **Clear:** removes only the current origin's map. Other origins and unrelated extension storage keys are preserved. If no origin records remain, the storage key is removed.

## Privacy implications

Chrome local storage is not an encrypted secrets store. Origin partitioning reduces accidental cross-site reuse but does not protect data from someone with access to the browser profile. It is not per-form isolation: different forms on the same origin may share a field map.

Do not store passwords, payment details, identity numbers, authentication codes, or other secrets. The sensitive-field filter is heuristic and can miss sensitive controls.

## Not implemented

Per-field deletion, retention controls, schema migration, encryption, and import/export are not implemented.
