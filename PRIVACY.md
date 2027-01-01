# Privacy Notice

The extension saves supported form values only after the user explicitly activates the save control. Values are stored in Chrome's local extension storage and partitioned by exact page origin.

The current prototype has no server-side account and no feature that intentionally uploads saved form values to a remote service.

Local storage is not encrypted merely because it is local. Other people or software with access to the browser profile or device may be able to access it. Do not save passwords, payment card data, security codes, identity numbers, or other secrets.

The sensitive-field filter is heuristic and may fail to recognize sensitive fields. Origin partitioning reduces accidental cross-site reuse but is not a security boundary; forms on the same origin can share a field map.

The clear action removes the saved form-value record for the current origin. It does not clear other origins or unrelated browser data.
