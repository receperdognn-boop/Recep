# Maintainer guide

## Before merging
- Review the complete diff and test evidence.
- Confirm documentation matches implementation.
- Check that no credentials, personal data, or generated junk were added.
- Keep permissions minimal and justify any permission change.
- Require tests for behavior changes.

## Before releasing
- Run the commands in [Testing](TESTING.md).
- Complete [Manual test plan](MANUAL_TEST_PLAN.md).
- Review [Privacy checklist](PRIVACY_CHECKLIST.md).
- Update CHANGELOG with verified changes only.
- Tag the exact commit that was tested.

## Incident handling
Treat reports involving unexpected data collection or sensitive-field capture as security reports. Avoid asking reporters to publish real form values. Coordinate a fix before public disclosure where practical.
