# Release checklist

- [ ] Run `npm test` and `npm run check`.
- [ ] Review the complete diff for accidental personal data or secrets.
- [ ] Verify manifest permissions are still minimal and justified.
- [ ] Verify README, privacy notice, and known limitations match actual behavior.
- [ ] Test install, save, refill, and failure states in a clean Chrome profile.
- [ ] Test deletion behavior before release (currently not implemented).
- [ ] Update CHANGELOG with only completed changes.
- [ ] Tag the reviewed commit and attach reproducible release notes.
- [ ] Do not publish security or compatibility claims without evidence.
