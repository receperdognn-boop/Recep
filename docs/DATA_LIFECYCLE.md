# Data lifecycle

## Current behavior

- Saving reads eligible, non-empty form-control values from the active page.
- The content script writes one object under the `smartFormAssistantValues` key in `chrome.storage.local`.
- A later save replaces that object rather than merging profiles.
- Filling reads the object and assigns matching values to currently eligible controls.
- The popup now offers a delete action. It asks for confirmation and removes only the extension's `smartFormAssistantValues` key; unrelated extension storage keys are retained.

## Privacy implications

Chrome local storage is scoped to the extension but is not an encrypted secrets store. Other software or people with access to the browser profile may be able to access profile data. Do not store passwords, payment details, identity numbers, authentication codes, or other secrets.

## Remaining requirements

Per-field deletion, retention controls, schema versioning, and import/export are not implemented. Any future import/export feature must warn users that exported files may be readable by other applications.
