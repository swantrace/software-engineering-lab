# JS-010 — Bounded Concurrency Mapper — first diagnostic

Priority: S / start here | Schedule: Diagnostic before Day 1; revisit Day 5 | Suggested first attempt: 60–90 min

**Topics:** async scheduling, ordering, error handling, concurrency limits

## Requirements

Implement an async function that applies mapper(item, index) to an array with at most limit mapper calls in flight. Resolve an array in original input order, regardless of completion order. Empty input resolves []; invalid limit (not a positive integer) rejects with RangeError before starting any work. On the first observed synchronous throw or asynchronous rejection, reject with that error and stop launching new work. Already-running work may finish; observe its rejections. Do not use a concurrency library; do not call the mapper before capacity is available. Promise helpers are allowed.

Example: mapWithConcurrency([1,2,3],2,async n=>n*2) fulfils with [2,4,6].

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-010-concurrency-limiter/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

How do you enforce the bound? What is in flight? What happens after the first failure? Can a Promise be forcibly cancelled?

Reference: Independent diagnostic aligned to JavaScript/Node/reliable jobs; MDN Promise and async functions.
