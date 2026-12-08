# Software Engineering Lab

Hands-on independent practice and technical interview preparation. The numbered modules cover JavaScript, TypeScript, backend, databases, testing, security, cloud, reliability and healthcare interoperability. Start with [01 — JavaScript](01-javascript/README.md); other modules are reserved. This lab contains practice specifications, TODO implementations and acceptance tests, not solutions.

## Run locally

Requires Node.js 22+ (use an active LTS; .nvmrc selects 24). No external dependencies for module 01.

```sh
git clone https://github.com/swantrace/software-engineering-lab.git
cd software-engineering-lab
node --version
npm test -- 01-javascript/js-010-concurrency-limiter/exercise.test.js
```

Tests initially fail by design. Edit only exercise.js to implement the challenge; run one challenge at a time. `npm test` runs all test files, including unfinished ones. There is no automatic CI gate yet.

## Training workflow

Start with JS-010 (60–90 minutes, documentation allowed, no AI-generated code). Then follow the Week 1 schedule. Save the first attempt, write additional tests, debug, explain the solution in English and repeat a timed variation. Use [assessment template](assessments/README.md). No need to finish the optional backlog before proceeding. [AGENTS.md](AGENTS.md) records tutor/review boundaries.

## Module index

| Module | Directory | Status |
| --- | --- | --- |
| 01 JavaScript | [01-javascript](01-javascript/) | Starter exercises |
| 02 — TypeScript | [02-typescript](02-typescript/) | Reserved |
| 03 — Node.js | [03-nodejs](03-nodejs/) | Reserved |
| 04 — REST API | [04-rest-api](04-rest-api/) | Reserved |
| 05 — PostgreSQL | [05-postgresql](05-postgresql/) | Reserved |
| 06 — Testing and Debugging | [06-testing-debugging](06-testing-debugging/) | Reserved |
| 07 — Authentication and Authorization | [07-authentication](07-authentication/) | Reserved |
| 08 — React | [08-react](08-react/) | Reserved |
| 09 — Redis | [09-redis](09-redis/) | Reserved |
| 10 — Reliable Background Jobs | [10-background-jobs](10-background-jobs/) | Reserved |
| 11 — Docker | [11-docker](11-docker/) | Reserved |
| 12 — GitHub Actions and CI/CD | [12-ci-cd](12-ci-cd/) | Reserved |
| 13 — AWS | [13-aws](13-aws/) | Reserved |
| 14 — FHIR | [healthcare/14-fhir](healthcare/14-fhir/) | Reserved |
| 15 — X.509, PKI and UDAP | [healthcare/15-pki-udap](healthcare/15-pki-udap/) | Reserved |
| 16 — Linux | [16-linux](16-linux/) | Reserved |
| 17 — Networking | [17-networking](17-networking/) | Reserved |
| 18 — Observability | [18-observability](18-observability/) | Reserved |
| 19 — Performance and Load Testing | [19-performance](19-performance/) | Reserved |
| 20 — Terraform | [20-terraform](20-terraform/) | Reserved |
| 21 — OpenAPI | [21-openapi](21-openapi/) | Reserved |
| 22 — HL7 v2 | [healthcare/22-hl7-v2](healthcare/22-hl7-v2/) | Reserved |
| 23 — Healthcare Integration Engine | [healthcare/23-integration-engine](healthcare/23-integration-engine/) | Reserved |
| Capstone | [capstone](capstone/) | Reserved |

This repository is public. Use synthetic data; never commit private project code, personal assessment information, credentials or patient data. Learning plans and evidence remain in separate private records. The exercises are original scoped prompts inspired by common interview and engineering tasks, not copied course materials.
