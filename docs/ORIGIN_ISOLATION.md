# Origin isolation

Saved values are partitioned by `location.origin`, which includes scheme, hostname, and port.

## Why origin scope?

A single global field map can accidentally apply a value saved on one website to a similarly named field on another. Origin-scoped maps reduce that cross-site collision risk.

## Boundaries

- Different ports are different origins.
- HTTP and HTTPS are different origins.
- Subdomains are different origins.
- Paths on the same origin are not isolated.
- Separate forms on the same origin can still share field keys.

Origin isolation is not encryption and does not defend against malicious scripts on the same page or access to the browser profile.

## Tests

The content-script unit tests verify that two origins retain separate maps and that clearing one origin preserves the other.
