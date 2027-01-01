# Form support matrix

| Control | Current behavior | Notes |
|---|---|---|
| Text input | Supported | Subject to heuristic filtering |
| Email input | Supported | Do not use for secrets |
| Textarea | Supported | Native controls only |
| Select | Supported | Value string is stored |
| Password | Excluded | By input type |
| Hidden | Excluded | By input type |
| File | Excluded | File paths/content are not handled |
| Checkbox | Excluded | Not supported |
| Radio | Excluded | Not supported |
| Submit/button/reset/image | Excluded | Not data fields |
| Custom widgets | Unsupported | Not native form controls |
| Shadow DOM controls | Unsupported | Not traversed |
| Cross-origin frames | Not specifically supported | Injection behavior depends on browser permissions |

This matrix describes code behavior and should be updated alongside implementation changes.
