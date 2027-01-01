# Accessibility notes

The popup currently uses native HTML buttons and a status paragraph with `role="status"`.

## Current expectations
- All actions must be keyboard-operable.
- Focus indication must remain visible.
- Status updates should be announced by assistive technology.
- Text and controls should remain readable at browser zoom.

## Known gaps to verify
- The popup has not undergone a formal WCAG audit.
- Color contrast should be measured rather than assumed.
- Keyboard focus order and screen-reader announcements need manual verification.

## Contribution guidance
Prefer native semantic elements. Do not communicate success or failure through color alone. Keep status messages concise and actionable.
