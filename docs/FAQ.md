# FAQ

## Where are saved values stored?

In Chrome's `storage.local` extension storage, partitioned by exact page origin.

## Are saved values encrypted?

No. Local storage is not a secrets vault; do not save passwords or sensitive personal data.

## How do I delete saved values?

Choose **Kayıtlı bilgileri sil** in the popup and confirm. This clears saved values for the current origin only.

## Can two sites reuse each other's saved values?

The current implementation reads and writes a separate field map for each exact origin. Different forms on the same origin may still share a map.

## Why did a field not fill?

The field may be disabled, readonly, hidden, excluded by the sensitive-field heuristic, unsupported, or have a different generated key.

## Does it submit the form?

No. The user remains responsible for reviewing the page and submitting it.

## Does it work on every website?

No. It supports native input, textarea, and select elements on pages where Chrome permits script injection. Dynamic and custom controls may not work.
