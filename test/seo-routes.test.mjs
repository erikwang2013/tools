import test from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"
const require = createRequire(import.meta.url)
const { getRouteSeo, getGuideHowto, ROUTES, ROUTES_EN } = require("../seo/routes.js")

test("route SEO follows the locale", () => {
  assert.equal(getRouteSeo("/about", "cn").title, "关于")
  assert.deepEqual(getRouteSeo("/about", "en"), ROUTES_EN["/about"])
  assert.equal(getRouteSeo("/about", "ja").title, "About")
  assert.equal(getRouteSeo("/missing", "en").title, ROUTES_EN["/"].title)
  assert.deepEqual(Object.keys(ROUTES_EN).sort(), Object.keys(ROUTES).sort())
})

test("guide howto follows the locale", () => {
  assert.equal(getGuideHowto("cn").name, "快速开始")
  assert.equal(getGuideHowto("fr").name, "Quick start")
})
