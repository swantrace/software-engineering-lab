# JS-014 — Group By (optional)

Priority: A | Schedule: Backlog | Suggested first attempt: 15–25 min

**Topics:** arrays, Map, keys, data transformation

## Requirements

Return a Map from each keyFn(item, index) result to an array of matching items, preserving first-key insertion order and original item order within each group. Keys may be objects or primitives. Do not mutate items or use Map.groupBy/Object.groupBy.

Example: groupBy([1,2,3],x=>x%2) returns Map([[1,[1,3]],[0,[2]]]).

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-014-group-by/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

When is Map safer than an object for grouping? What are time and space complexity? How does object identity affect grouping?

Reference: MDN Map; practical data transformation exercise.
