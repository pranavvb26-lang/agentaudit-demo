const test = require("node:test");
const assert = require("node:assert/strict");
const { auditDemo } = require("../src/index");

test("auditDemo returns an incomplete demo result", () => {
  const result = auditDemo();
  assert.equal(result.status, "INCOMPLETE");
  assert.ok(result.message);
});
