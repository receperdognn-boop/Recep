# Security test cases

Use synthetic data only.

| Case | Expected result |
|---|---|
| Password input | Never saved or filled |
| Hidden input | Never saved or filled |
| File input | Never saved or filled |
| Checkbox/radio | Skipped by current supported-control policy |
| Disabled/readonly/hidden control | Skipped |
| Autocomplete `cc-number` | Skipped by heuristic |
| Autocomplete `one-time-code` | Skipped by heuristic |
| Same field name on two origins | Values remain isolated |
| Clear one origin | Other origin data remains |
| Unknown message action | No storage mutation |
| Opaque origin | Operation returns an error |

These tests do not establish that all sensitive fields are detected. A page can use misleading attributes, and a heuristic cannot guarantee classification.
