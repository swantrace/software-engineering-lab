# JS-006 — MiniPromise (stretch)

Priority: A / stretch | Schedule: Backlog (W2–3) | Suggested first attempt: 60–90+ min

**Topics:** state transitions, asynchronous handlers, chaining

## Requirements

Implement a simplified MiniPromise class with constructor(executor) and then(onFulfilled, onRejected). The executor runs synchronously; settle once; handlers run asynchronously in microtasks; then returns a new MiniPromise that supports handler return values, thrown exceptions, missing-handler propagation, and adoption of another MiniPromise returned from a handler. For this scoped exercise, constructor resolve accepts non-thenable values only; arbitrary thenables, self-resolution, static helpers, catch/finally and full Promises/A+ compliance are out of scope. Do not delegate state/chaining to native Promise. queueMicrotask is allowed.

Example: new MiniPromise(resolve=>resolve(2)).then(x=>x*3) should eventually fulfil with 6.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-006-mini-promise/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

Why is a handler always asynchronous? What is the difference between settled and fulfilled? Which native Promise behaviours does this simplified version omit?

Reference: MDN Promise and queueMicrotask; original scoped stretch exercise.
