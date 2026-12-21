const test = require("node:test");
const assert = require("node:assert/strict");
const { auditDemo } = require("../src/index");

test("KAN-4: auditDemo returns exact expected keys and values", () => {
  const result = auditDemo();
  assert.deepEqual(Object.keys(result).sort(), ["message", "status"]);
  assert.equal(result.status, "INCOMPLETE");
  assert.equal(result.message, "AgentAudit demo project is running");
});
