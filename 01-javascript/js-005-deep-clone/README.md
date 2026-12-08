# JS-005 — Deep Clone

Priority: S | Schedule: 3 | Suggested first attempt: 40–50 min

**Topics:** references, recursion, cycles, built-in objects

## Requirements

Clone primitives by value (functions by reference), plain objects (including null prototypes), arrays (preserve holes), Date, RegExp (including lastIndex), Map (clone keys and values), Set, and cyclic/shared object references. Preserve own enumerable string data properties on plain objects; no accessors, symbols, descriptors, custom class instances, or extra properties on built-ins are required. Throw TypeError for unsupported object types. Do not use structuredClone, JSON serialization, or third-party clone libraries.

Example: If input.left and input.right refer to the same object, output.left and output.right must refer to the same cloned object, not the original.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-005-deep-clone/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

Why is a shallow copy not enough? What graph information must be preserved? When should you use the built-in structuredClone instead of writing a clone?

Reference: MDN structuredClone, WeakMap, Map and Set; original scoped exercise.
