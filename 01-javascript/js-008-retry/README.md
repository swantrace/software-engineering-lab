# JS-008 — Retry

Priority: S | Schedule: 5 | Suggested first attempt: 25–40 min

**Topics:** async errors, retries, bounded exponential backoff

## Requirements

Invoke task(attempt) with 1-based attempts; retry synchronous throws and rejected promises until success or maxAttempts (including the first call). Between failures, await sleep(baseDelay * 2 ** (attempt - 1)) when baseDelay is positive. Do not sleep after success or final failure. Reject with the last error. Reject with RangeError for invalid maxAttempts (not a positive integer) or baseDelay (not a finite nonnegative number) before invoking task. The injected sleep function is for deterministic tests. No jitter or cancellation in the base version.

Example: With maxAttempts=3 and baseDelay=10, two failures before success produce delays [10,20].

## Practice

Edit `exercise.js` and run from the repository root:

```sh
npm test -- 01-javascript/js-008-retry/exercise.test.js
```

The tests intentionally fail before implementation. Add your own boundary tests after the first attempt; do not weaken the supplied tests.

## Interview follow-up (answer aloud in English)

When is retry unsafe? How do idempotency and backoff reduce failures? Which errors should not be retried in real systems?

Reference: MDN async functions; reliable background processing exercise.
