# Form fixture specification

Automated tests should use synthetic, deterministic form controls.

## Required fixture cases
- Text, email, textarea, and select controls.
- Empty values.
- Repeated names and ids.
- Disabled and readonly controls.
- Password, hidden, file, checkbox, and radio types.
- Sensitive autocomplete values such as `cc-number` and `one-time-code`.
- Labels and placeholders with non-ASCII characters.
- Fields with no identifying attributes.

## Rules
- Never use real customer data.
- Keep each fixture small and focused on one behavior.
- State expected saved keys explicitly.
- Include a regression test when fixing a reported bug.
