# Usage

1. Open a website containing a form.
2. Open the Smart Form Assistant extension popup.
3. Use the save control to store supported field values locally for that exact origin.
4. On a compatible form on the same origin, use the fill control to insert saved values.
5. Review every populated field before taking any further action.
6. To remove saved values for the current origin, use the clear control and confirm.

## Limitations

Field matching uses attributes such as name, id, aria-label, or placeholder and may not work reliably across unrelated forms. Separate forms on the same origin can share field keys. The prototype does not submit forms for you.

Do not save passwords, payment card numbers, security codes, identity numbers, or other secrets. Local extension storage is not encrypted.


## Safe refill behavior

The fill action only inserts a saved value into a currently empty supported field. It leaves any non-empty value untouched, so edits made after opening the page are not overwritten. Review all populated fields before continuing. If a saved value is no longer a valid option in a select control, that field is left unchanged and is not counted as filled.
