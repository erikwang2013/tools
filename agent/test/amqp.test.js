const test = require("node:test")
const assert = require("node:assert/strict")
const adapter = require("../adapters/amqp")

test("validates required AMQP settings", async () => {
  await assert.rejects(
    adapter.create({}, () => {}),
    /url/
  )
  await assert.rejects(
    adapter.create({ url: "amqp://x", operation: "nope" }, () => {}),
    /operation/
  )
  await assert.rejects(
    adapter.create({ url: "amqp://x", operation: "consume" }, () => {}),
    /queue/
  )
})

test("fails fast when the broker is unreachable", async () => {
  await assert.rejects(
    adapter.create({ url: "amqp://127.0.0.1:1", operation: "publish", timeoutMs: 500 }, () => {}),
    error => /ECONNREFUSED|timeout|connect/i.test(error.message)
  )
})

const url = process.env.AMQP_URL
test("publishes and consumes a message", { skip: !url }, async () => {
  const queue = `all-fc-test-${Date.now()}`
  const events = []
  const consumer = await adapter.create(
    { url, operation: "consume", queue, timeoutMs: 5000 },
    event => events.push(event)
  )
  const publisher = await adapter.create(
    { url, operation: "publish", queue, timeoutMs: 5000 },
    () => {}
  )
  try {
    publisher.send({ encoding: "utf8", data: "hi" })
    const deadline = Date.now() + 5000
    while (!events.some(event => event.type === "data") && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    const data = events.find(event => event.type === "data")
    assert.ok(data, "expected a delivered message")
    assert.equal(Buffer.from(data.payload.data, "base64").toString("utf8"), "hi")
  } finally {
    await publisher.close()
    await consumer.close()
  }
})
