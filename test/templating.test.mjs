import test from "node:test"
import assert from "node:assert/strict"
import parseTemplateString from "../functions/templating.mjs"

test("substitutes variable values including falsy ones", () => {
  const variables = { zero: 0, flag: false, host: "all-fc" }
  assert.equal(parseTemplateString("<<host>>/<<zero>>/<<flag>>", variables), "all-fc/0/false")
})

test("does not resolve prototype properties and leaves unknown variables empty", () => {
  assert.equal(parseTemplateString("<<constructor>>", {}), "")
  assert.equal(parseTemplateString("<<toString>>", {}), "")
  assert.equal(parseTemplateString("<<missing>>", { host: "x" }), "")
})
