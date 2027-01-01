# Smart Form Assistant

A small, open-source Chrome extension prototype for saving and reusing selected ordinary web-form values locally.

> **Status:** Early prototype (0.1.0). It has not yet been independently security-audited or broadly tested across websites.

## Current features

- Save non-empty values from supported native input, textarea, and select fields after an explicit user action.
- Store values in Chrome's `storage.local`, partitioned by exact page origin.
- Refill matching fields on the same origin.
- Clear saved values for the current origin after confirmation.
- Keep final review and form submission under the user's control.

## Known limitations

- Field matching is basic and not guaranteed across unrelated forms.
- Different forms on the same origin may share a field map.
- Sensitive-field filtering is best-effort, not a security boundary.
- Local storage is not encrypted; do not save passwords, payment details, security codes, or identity numbers.
- Import/export, per-field editing, and Chrome Web Store release are not implemented.
- Some browser-protected pages do not permit extension scripts.

## Development

Requirements: Node.js 20 or newer.

```sh
npm test
npm run check
```

For installation, see [Installation](docs/INSTALLATION.md). For the data model, see [Data lifecycle](docs/DATA_LIFECYCLE.md) and [Architecture](docs/ARCHITECTURE.md).

## Privacy and security

The extension has no configured application server. Saved values remain in Chrome local extension storage. Read [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md) before use.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Use synthetic test data only; never include real personal information or credentials in issues, commits, or fixtures.

## License

MIT. See [LICENSE](LICENSE).
