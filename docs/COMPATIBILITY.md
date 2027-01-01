# Compatibility

## Target

The project currently declares a Chrome Manifest V3 extension. It uses the popup, active-tab, scripting, and local-storage APIs.

## Known constraints

- Browser-internal pages and restricted store pages may block script injection.
- Cross-origin frames are not separately targeted by the current injection call.
- Dynamic forms may change after the script scans the document.
- Custom controls that are not native input, textarea, or select elements are not supported.
- This repository does not currently claim Firefox, Safari, or mobile-browser support.

## Verification policy

Record browser name, version, operating system, and reproducible steps for compatibility reports. Do not claim support until the extension has been tested on that browser.
