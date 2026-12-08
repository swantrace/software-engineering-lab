# JS-012 — Async Pipeline

Priority: S | Schedule: 6 | Suggested first attempt: 25–35 min

**Topics:** sequencing, async/await, failure propagation

## Requirements

Return an async unary function that calls steps sequentially left-to-right. Each step accepts the preceding result and may return a plain value or Promise. Empty pipeline resolves the initial input. Stop on first error and reject with the original error. No middleware-specific context or cancellation required.

Example: await asyncPipeline(x=>x+1,async x=>x*2)(3) → 8.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-012-async-pipeline/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

Why can a pipeline not use Promise.all for dependent steps? How would you extend this for typed errors or cancellation?

Reference: MDN async functions; engineering-style pipeline exercise.
