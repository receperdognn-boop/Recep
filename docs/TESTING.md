# Testing

## Local prerequisites

- Node.js 20 or newer.
- A checkout of this repository.

## Commands

```sh
npm test
npm run check
```

The test suite uses Node's built-in test runner and VM module; it does not require third-party packages.

## Current coverage

The existing content-script tests cover ordinary field saving, password/payment-name exclusions, repeated field names, disabled and readonly controls, refill events, and unsupported message actions.

## Important gaps

- Popup-to-content-script integration is not browser-tested.
- Chrome APIs are represented by test doubles.
- No real-site compatibility or accessibility automation is configured.
- Heuristic sensitive-field filtering is not exhaustively validated.

Add regression tests for every bug fix. Never use real personal information in fixtures.
