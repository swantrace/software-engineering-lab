# JS-011 — Compose

Priority: S | Schedule: 6 | Suggested first attempt: 15–25 min

**Topics:** higher-order functions, composition, closures

## Requirements

Compose zero or more unary synchronous functions right-to-left. Return a unary function; zero functions produce identity. Pass each output into the next function; propagate thrown errors. No async support or receiver preservation required.

Example: compose(x=>x+1,x=>x*2)(3) → 7.

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-011-compose/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

What is the difference between compose and pipe? How does composition make middleware easier to reason about?

Reference: MDN functions; engineering-style functional composition exercise.
