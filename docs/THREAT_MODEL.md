# Threat model

## Assets

- Values the user chooses to save.
- The integrity of values restored into a webpage.
- The extension's local configuration and stored records.

## Threats

| Threat | Example | Current mitigation / limitation |
|---|---|---|
| Sensitive data capture | A field contains a card number but has an innocuous name | Heuristic deny-list only; not a reliable security boundary |
| Misleading field metadata | A page labels a field deceptively | Matching relies on page-controlled attributes |
| Wrong-field refill | A page changes field order or names | Basic generated keys; no semantic guarantee |
| Page-side observation | Page scripts listen for input/change | Refill dispatches normal bubbling events |
| Local profile exposure | Another person has access to the browser profile | Chrome local storage is not an encrypted vault |

## Out of scope

This prototype is not a password manager, payment autofill product, identity-data vault, or protection against malware or a compromised browser profile.

## Required safeguards before wider release

- Add explicit per-field review before saving and filling.
- Add robust sensitive-data exclusions and tests.
- Provide clear deletion controls and retention behavior.
- Test on representative pages and document unsupported controls.
- Obtain an independent security review before making strong security claims.
