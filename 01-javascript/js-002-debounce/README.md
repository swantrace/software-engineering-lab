# JS-002 — Debounce

Priority: S | Schedule: 1 | Suggested first attempt: 25–35 min

**Topics:** closures, timers, this, arguments

## Requirements

Return a callable wrapper that invokes fn only after delay milliseconds have elapsed since the most recent call. Preserve the last call's this and arguments. Expose a cancel() method that clears pending execution. Assume fn is callable and delay is a nonnegative finite number. Trailing-only behaviour; no return-value or flush contract.

Example: Calling the wrapper at t=0 and t=5 with delay=10 should invoke fn once at t=15, with the second call's arguments.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-002-debounce/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

What state is captured in the closure? How is debounce different from throttle? How would you prevent a timer leak when a UI component unmounts?

Reference: MDN Closures, setTimeout and clearTimeout; frontend interview-style exercise.
