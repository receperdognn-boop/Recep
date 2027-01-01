# Engineering decisions

## 0001 — Local-first prototype

**Status:** Accepted

**Decision:** Use Chrome `storage.local` and do not introduce a remote account or sync service in the prototype.

**Reason:** The project can demonstrate its core workflow without transmitting form values to a server.

**Trade-off:** Local storage is not an encrypted vault and does not synchronize between devices.

## 0002 — User-initiated operations

**Status:** Accepted

**Decision:** Saving and filling are triggered from explicit popup actions.

**Reason:** Form data is sensitive and the user should remain in control.

**Trade-off:** The user must open the extension to initiate each operation.

## 0003 — Native controls only

**Status:** Accepted

**Decision:** Initially support native input, textarea, and select elements.

**Reason:** These controls have predictable browser APIs and are easier to test.

**Trade-off:** Custom framework widgets and shadow-DOM controls are not covered.
