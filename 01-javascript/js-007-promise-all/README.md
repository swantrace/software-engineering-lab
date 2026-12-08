# JS-007 — Promise.all-like Helper

Priority: S | Schedule: 4 | Suggested first attempt: 25–35 min

**Topics:** promise aggregation, ordering, rejection, iterables

## Requirements

Return a native Promise that resolves to an array of fulfilled input values in input iteration order. Accept an iterable of values, promises or thenables. Resolve [] for an empty iterable; reject if an input rejects or iteration throws. Do not call Promise.all, allSettled, any or race. Promise.resolve and individual then handlers are allowed. Native subclass/species edge cases are out of scope.

Example: promiseAll([Promise.resolve(1), 2]) fulfils with [1,2].

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-007-promise-all/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

Why is result order not completion order? Does Promise.all cancel work after rejection? What happens for an empty input?

Reference: MDN Promise.all; original implementation exercise.
