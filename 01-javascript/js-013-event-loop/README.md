# JS-013 — Predict Event Loop Ordering

Priority: S | Schedule: 4 | Suggested first attempt: 15–20 min

**Topics:** synchronous stack, promise microtasks, queueMicrotask, timer tasks

## Requirements

Read scenario.js without running it. Write predictOrder() to return the array of output labels in the order Node.js prints them. Explain why in your notes. Do not call or import scenario.js from your implementation. Then run tests to compare against actual runtime output. The scenario uses one timer and avoids ambiguous setImmediate vs timer ordering.

Example: The result is an array of string labels, not printed output.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-013-event-loop/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

When are microtasks drained? What happens when a microtask enqueues another microtask? Why are timers not precise scheduling guarantees?

Reference: MDN microtask guide; Node.js event loop documentation.
