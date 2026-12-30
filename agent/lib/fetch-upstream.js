const MAX_RESPONSE_BYTES = 16 * 1024 * 1024
const DEFAULT_TIMEOUT_MS = 120 * 1000

async function fetchUpstream({
  method = "GET",
  url,
  headers = {},
  body,
  signal,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  if (typeof url !== "string" || url === "") throw new Error("url is required")
  const controller = new AbortController()
  let onAbort
  if (signal) {
    if (signal.aborted) controller.abort()
    else {
      onAbort = () => controller.abort()
      signal.addEventListener("abort", onAbort, { once: true })
    }
  }
  let timer
  if (Number(timeoutMs) > 0) {
    timer = setTimeout(() => controller.abort(), Number(timeoutMs))
    if (timer.unref) timer.unref()
  }
  try {
    return await fetch(url, {
      method,
      headers,
      body,
      signal: controller.signal,
      redirect: "follow",
    })
  } catch (error) {
    if (controller.signal.aborted && !(signal && signal.aborted)) {
      const timeoutError = new Error(`upstream request timed out after ${timeoutMs} ms`)
      timeoutError.code = "ETIMEDOUT"
      throw timeoutError
    }
    throw error
  } finally {
    clearTimeout(timer)
    if (signal && onAbort) signal.removeEventListener("abort", onAbort)
  }
}

async function readCapped(response, limit = MAX_RESPONSE_BYTES) {
  const chunks = []
  let total = 0
  for await (const chunk of response.body) {
    total += chunk.length
    if (total > limit) throw new Error(`response too large: over ${limit} bytes`)
    chunks.push(Buffer.from(chunk))
  }
  return Buffer.concat(chunks, total)
}

module.exports = { fetchUpstream, readCapped, MAX_RESPONSE_BYTES, DEFAULT_TIMEOUT_MS }
