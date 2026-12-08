// JS-008: implement the requirements in README.md. No solution is supplied.
export async function retry(task, { maxAttempts = 3, baseDelay = 0, sleep = ms => new Promise(resolve => setTimeout(resolve, ms)) } = {}) {
  throw new Error('TODO: JS-008');
}
