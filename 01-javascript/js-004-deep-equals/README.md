# JS-004 — Deep Equals

Priority: S | Schedule: 2 | Suggested first attempt: 35–45 min

**Topics:** recursion, equality, object graphs

## Requirements

Compare primitives using Object.is semantics. Recursively compare arrays (length, order and holes) and plain objects (own enumerable string keys, order-independent; distinguish missing keys from undefined). Support cyclic arrays/objects and preserve shared-reference topology: two graphs are equal only if corresponding object identities can be paired one-to-one. Other object types are equal only if they are the same reference. Inputs have no accessors or proxies.

Example: deepEquals({x:[1]},{x:[1]}) → true; deepEquals({x:undefined},{}) → false; deepEquals(NaN,NaN) → true.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-004-deep-equals/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

How do Object.is and === differ? Why is JSON.stringify not a reliable equality test? How do you terminate cyclic comparisons?

Reference: MDN Object.is, Object.keys and WeakMap; original scoped exercise.
