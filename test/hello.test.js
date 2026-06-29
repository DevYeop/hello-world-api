import assert from "node:assert/strict";
import test from "node:test";

import handler from "../api/hello.js";

function createMockResponse() {
  return {
    statusCode: undefined,
    headers: {},
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value;
      return this;
    },
    json(payload) {
      this.setHeader("Content-Type", "application/json");
      this.body = JSON.stringify(payload);
      return this;
    }
  };
}

test("returns a Hello World JSON response", () => {
  const response = createMockResponse();

  handler({ method: "GET" }, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.headers["content-type"], "application/json");
  assert.deepEqual(JSON.parse(response.body), { message: "Hello, World!" });
});
