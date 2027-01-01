# Field matching behavior

## Current key generation

For each supported control, the content script chooses the first non-empty value among:

1. `name`
2. `id`
3. `aria-label`
4. `placeholder`
5. The fallback key `field`

Repeated base keys receive suffixes such as `#2` and `#3`, in DOM order.

## Consequences

- A field renamed by a website may no longer match.
- Two unrelated forms with the same field names can collide in the single saved object.
- Reordering repeated fields can restore a value into a different control.
- Placeholder text is often localized and can change.

## Safe expectations

Matching is a convenience, not proof that a value belongs in a particular field. Users must review the page before submitting it. A future matcher should include form scope, control type, stable attributes, and an explicit preview while avoiding collection of sensitive values.
