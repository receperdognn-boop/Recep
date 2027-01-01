# FAQ

## Where are saved values stored?

The prototype uses Chrome's `storage.local` extension storage.

## Are saved values encrypted?

No encryption layer is implemented by this project. Do not save secrets or sensitive personal data.

## Why did a field not fill?

The field may be disabled, readonly, excluded by the sensitive-field heuristic, unsupported, or have a different generated key from the saved field.

## Does it submit the form?

No. The user remains responsible for reviewing the page and submitting it.

## Does it work on every website?

No. It supports native input, textarea, and select elements on pages where Chrome permits script injection. Dynamic and custom controls may not work.
