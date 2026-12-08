# 01 — JavaScript: Week 1

Status: starter exercises only; no solutions or completed assessments. Core topics: closures, objects/references, promises, microtasks, concurrency, errors, composition and testing.

**Start with [JS-010 — bounded concurrency mapper](js-010-concurrency-limiter/)** as a 60–90 minute independent diagnostic before reading other implementations. Count it inside the first week's 15 engineering hours, not in addition. Use official documentation, no generated solutions. Save unfinished work honestly, then revisit the task on Day 5. The schedule is flexible: if the diagnostic is difficult, prioritize the core async exercises and defer optional work.

| Day | Core work | Suggested budget |
| --- | --- | --- |
| 1 | JS-002, JS-003; diagnostic (start before or during this session) | 2.5 h |
| 2 | JS-001, JS-004; cycles as extension | 2.5 h |
| 3 | JS-005; supported graph cases | 2.5 h |
| 4 | JS-007, JS-013 | 2.5 h |
| 5 | JS-010 revisit, JS-008 | 2.5 h |
| 6 | JS-011, JS-012, timed retest and English explanation | 2.5 h |

Allow about 3 additional hours/week for the separate healthcare track. The following stretch tasks are not mandatory for Week 1: JS-006 MiniPromise, JS-009 timeout/cancellation, JS-014 groupBy. A memory-retention experiment is also a follow-up: reproduce retained references in a local Node script and inspect memory/cleanup using the debugger. Do not claim a performance result without measuring it.

| ID | Exercise | Priority | Topics |
| --- | --- | --- | --- |
| JS-001 | [Detect Type](js-001-detect-type/) | S | typeof, null, arrays, built-in objects |
| JS-002 | [Debounce](js-002-debounce/) | S | closures, timers, this, arguments |
| JS-003 | [Throttle](js-003-throttle/) | S | closures, timing, state |
| JS-004 | [Deep Equals](js-004-deep-equals/) | S | recursion, equality, object graphs |
| JS-005 | [Deep Clone](js-005-deep-clone/) | S | references, recursion, cycles, built-in objects |
| JS-006 | [MiniPromise (stretch)](js-006-mini-promise/) | A / stretch | state transitions, asynchronous handlers, chaining |
| JS-007 | [Promise.all-like Helper](js-007-promise-all/) | S | promise aggregation, ordering, rejection, iterables |
| JS-008 | [Retry](js-008-retry/) | S | async errors, retries, bounded exponential backoff |
| JS-009 | [Timeout and Cooperative Cancellation](js-009-with-timeout/) | S | Promise races, AbortController, cleanup |
| JS-010 | [Bounded Concurrency Mapper — first diagnostic](js-010-concurrency-limiter/) | S / start here | async scheduling, ordering, error handling, concurrency limits |
| JS-011 | [Compose](js-011-compose/) | S | higher-order functions, composition, closures |
| JS-012 | [Async Pipeline](js-012-async-pipeline/) | S | sequencing, async/await, failure propagation |
| JS-013 | [Predict Event Loop Ordering](js-013-event-loop/) | S | synchronous stack, promise microtasks, queueMicrotask, timer tasks |
| JS-014 | [Group By (optional)](js-014-group-by/) | A | arrays, Map, keys, data transformation |

## Resources

- [You Don't Know JS Yet](https://github.com/getify/You-Dont-Know-JS): scope and closures.
- [JavaScript.info](https://javascript.info/): objects, promises and error handling.
- [MDN JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide): reference.
- [Node.js Learn](https://nodejs.org/en/learn): event loop and async work.
- [Node.js test runner](https://nodejs.org/api/test.html): unit tests and mocked timers.

The frontend interview-style tasks are independently written specifications; no paid-course content or solutions are reproduced. Engineering exercises emphasize actual failure handling and async correctness. Interview mode: after implementing with docs, time-box a smaller variation without docs, narrate assumptions, then test. Use private project references only after saving your independent attempt.

## Completion

A challenge is not complete just because its supplied tests pass. Explain the implementation, add a meaningful failure case, and record assistance accurately. See [assessment template](../assessments/README.md).
