# JS-009 — Timeout and Cooperative Cancellation

Priority: S | Schedule: Extension (W3) | Suggested first attempt: 30–45 min

**Topics:** Promise races, AbortController, cleanup

## Requirements

Return a native Promise. Invoke task(signal) with an AbortSignal; settle with its result or error if it completes first. If the deadline fires first, abort the signal and reject with an Error whose name is TimeoutError. Clear the timer when task settles. A synchronous throw must reject and clean up. Assume ms is finite and nonnegative. The task may ignore the signal; do not claim that abort forcibly stops execution. Ensure late rejection is observed.

Example: A task waiting on signal abort receives an abort event after the timeout; the caller receives TimeoutError.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-009-with-timeout/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

What is the difference between timeout and cancellation? Why must a late rejection be observed? How do you clean up resources?

Reference: MDN AbortController and Promise.race; independent engineering exercise.
