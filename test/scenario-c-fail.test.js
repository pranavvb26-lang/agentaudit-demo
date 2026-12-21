const test = require("node:test");
const assert = require("node:assert/strict");

test("Scenario C: intentional PR check failure", () => {
  if (
    process.env.GITHUB_EVENT_NAME === "pull_request" &&
    process.env.GITHUB_HEAD_REF === "demo/scenario-c-failed"
  ) {
    assert.fail("Intentional Scenario C CI failure");
  }

  assert.equal(true, true);
});
