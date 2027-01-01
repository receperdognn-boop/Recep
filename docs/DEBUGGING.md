# Debugging guide

## Popup does not open
1. Visit `chrome://extensions`.
2. Find Smart Form Assistant and inspect the error panel.
3. Reload the extension after local changes.
4. Check the popup console for JavaScript errors.

## Save or fill reports an error
1. Confirm the active tab is a normal webpage.
2. Check whether Chrome restricts script injection on that page.
3. Open the page developer console and inspect runtime errors.
4. Reproduce with synthetic values on a simple local form.

## A field is skipped
Check its input type, disabled/readonly state, and name, id, placeholder, aria-label, and autocomplete attributes. The current implementation intentionally skips several control types and uses a best-effort sensitive-field filter.

## Reporting a bug
Include browser version, operating system, minimal reproduction steps, expected behavior, and actual behavior. Never include passwords, payment data, identity numbers, or real form values.
