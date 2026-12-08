# JS-003 — Throttle

Priority: S | Schedule: 1 | Suggested first attempt: 20–30 min

**Topics:** closures, timing, state

## Requirements

Return a callable wrapper. Execute the first call immediately; ignore calls during the following interval milliseconds. At or after the end of that interval, the next call executes immediately and begins a new interval. Preserve this and arguments. Leading-only, no queued trailing call. Assume a valid callable and positive finite interval.

Example: With interval=10: calls at t=0, 5, 10, 11 invoke fn at t=0 and 10 only.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-003-throttle/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

When is leading-only throttle preferable to debounce? What changes would trailing support require?

Reference: MDN closures and timers; frontend interview-style exercise.
