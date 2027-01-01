# Known limitations

This list describes the current prototype, not intended future behavior.

- Only native input, textarea, and select controls are queried.
- Password, hidden, file, checkbox, radio, and button-like input types are skipped.
- Sensitive data detection uses attribute-name heuristics and can produce false negatives.
- Values are partitioned by exact origin, not by path or individual form.
- Forms on the same origin can share field keys; repeated names are order-dependent.
- Dynamic controls added after the scan are not included in that operation.
- Cross-origin frames and shadow DOM are not traversed.
- The extension does not submit forms.
- Local extension storage is not an encrypted secrets vault.
- Browser integration and real-world compatibility have not been comprehensively tested.
