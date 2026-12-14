const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("Счётчик увеличивается и сбрасывается", () => {
  const elements = { output: { value: "0" }, "#add": {}, "#reset": {} };
  const document = { querySelector: (selector) => elements[selector] };
  vm.runInNewContext(fs.readFileSync("counter.js", "utf8"), { document });
  elements["#add"].onclick();
  elements["#add"].onclick();
  assert.equal(elements.output.value, "2");
  elements["#reset"].onclick();
  assert.equal(elements.output.value, "0");
});
