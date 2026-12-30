// Polls a predicate instead of sleeping a fixed time, so slow machines do not
// make tests flaky and fast ones do not wait needlessly.
async function waitFor(predicate, { timeoutMs = 3000, intervalMs = 10 } = {}) {
  const deadline = Date.now() + timeoutMs
  while (!predicate()) {
    if (Date.now() >= deadline) throw new Error(`waitFor timed out after ${timeoutMs} ms`)
    await new Promise(resolve => setTimeout(resolve, intervalMs))
  }
}

module.exports = { waitFor }
