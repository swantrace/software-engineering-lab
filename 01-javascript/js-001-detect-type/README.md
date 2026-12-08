# JS-001 — Detect Type

Priority: S | Schedule: 2 | Suggested first attempt: 15–20 min

**Topics:** typeof, null, arrays, built-in objects

## Requirements

Return a lowercase type label for the supported values: undefined, null, boolean, number (including NaN), bigint, string, symbol, function, array, date, regexp, map, set, and object (including null-prototype objects). Unsupported object types may return object. Do not use a third-party library.

Example: detectType(null) → 'null'; detectType([]) → 'array'; detectType(new Map()) → 'map'.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-001-detect-type/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

Why does typeof null return object? How do you distinguish arrays from ordinary objects? What assumptions does your approach make about custom objects and cross-realm values?

Reference: MDN typeof and Array.isArray; frontend interview-style exercise.
