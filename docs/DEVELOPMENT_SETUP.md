# Development setup

## Requirements
- Node.js 20 or newer.
- Git and a current Chrome desktop build for manual browser testing.

## Install
1. Clone the repository.
2. Open the repository directory.
3. Run `npm test` and `npm run check`.
4. In Chrome, open `chrome://extensions`.
5. Enable Developer mode and choose Load unpacked.
6. Select the directory containing `manifest.json`.

## Before opening a pull request
- Add or update focused tests.
- Use synthetic form values only.
- Update documentation and known limitations.
- Include browser version and reproducible steps for browser-specific changes.
