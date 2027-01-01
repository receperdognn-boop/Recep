# Smart Form Assistant

A small, open-source Chrome extension prototype for saving and reusing selected ordinary web-form values locally.

> **Status:** Early prototype (0.1.0). It has not yet been independently security-audited or broadly tested across websites.

## Current features

- Save non-empty values from supported input, textarea, and select fields after the user clicks the save button.
- Store saved values in Chrome's `storage.local`.
- Refill fields when their generated keys match.
- Delete the saved form-value record from the popup after an explicit confirmation.
- Keep the final review and form submission under the user's control.

## Known limitations

- Field matching is basic (name, id, aria-label, placeholder, or fallback) and is not guaranteed to work across unrelated websites.
- The current implementation replaces the saved value object when saving again; it does not yet provide multiple profiles or per-field editing.
- Import/export and a Chrome Web Store release are not implemented yet.
- Sensitive-field filtering is best-effort, not a security boundary. Do not save passwords, payment card numbers, security codes, or identity numbers.
- Some browser-protected pages do not permit extension scripts.

## Install for development

1. Download and extract this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the folder containing `manifest.json`.

See [Installation](docs/INSTALLATION.md) and [Usage](docs/USAGE.md).

## Privacy and security

Saved values are stored in Chrome local extension storage. Local storage is not automatically encrypted, and the current prototype does not provide account synchronization or remote backup. Read [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md) before use.

## Contributing

Bug reports and focused improvements are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please do not include real personal information or credentials in issues, commits, or test data.

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md). Planned work is not represented as completed functionality.

## License

MIT. See [LICENSE](LICENSE).
