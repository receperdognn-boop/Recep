# Data lifecycle

## Current behavior

- Saving reads eligible, non-empty form-control values from the active page.
- The content script writes one object under the `smartFormAssistantValues` key in `chrome.storage.local`.
- A later save replaces that object rather than merging profiles.
- Filling reads the object and assigns matching values to currently eligible controls.
- The current UI does not yet expose a delete-all or per-field deletion control.

## Privacy implications

Chrome local storage is scoped to the extension but is not an encrypted secrets store. Other software or people with access to the browser profile may be able to access profile data. Do not store passwords, payment details, identity numbers, authentication codes, or other secrets.

## Future requirements

A release-quality data lifecycle should include explicit review, deletion, retention rules, schema versioning, and tests for clearing data. Any import/export feature should warn users that exported files may be readable by other applications.
