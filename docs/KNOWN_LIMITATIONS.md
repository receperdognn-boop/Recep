# Known limitations

This list describes the current prototype, not intended future behavior.

- Only native input, textarea, and select controls are queried.
- Password, hidden, file, checkbox, radio, and button-like input types are skipped.
- Sensitive data detection uses attribute-name heuristics and can produce false negatives.
- Values are keyed primarily by name or id; repeated names are order-dependent.
- One saved object is shared across pages; separate forms can collide on common field names.
- Dynamic controls added after the scan are not included in that operation.
- Cross-origin frames and shadow DOM are not traversed.
- The extension does not submit forms.
- Local extension storage is not an encrypted secrets vault.
- Browser integration and real-world compatibility have not been comprehensively tested.
