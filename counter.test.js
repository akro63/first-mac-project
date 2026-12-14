const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function createCounter() {
  const elements = { output: { value: "0" }, "#add": {}, "#add-ten": {}, "#subtract": {}, "#subtract-ten": {}, "#reset": {} };
  const document = { querySelector: (selector) => elements[selector] };
  vm.runInNewContext(fs.readFileSync("counter.js", "utf8"), { document });
  return elements;
}

test("Прибавление, вычитание ниже нуля и сброс", () => {
  const elements = createCounter();
  elements["#add"].onclick();
  elements["#add"].onclick();
  assert.equal(elements.output.value, "2");
  for (const expected of ["1", "0", "-1"]) {
    elements["#subtract"].onclick();
    assert.equal(elements.output.value, expected);
  }
  elements["#reset"].onclick();
  assert.equal(elements.output.value, "0");
});

test("+10 прибавляет десять при каждом нажатии, в том числе ниже нуля", () => {
  const elements = createCounter();
  elements["#subtract"].onclick();
  elements["#add-ten"].onclick();
  assert.equal(elements.output.value, "9");
  elements["#add-ten"].onclick();
  assert.equal(elements.output.value, "19");
  elements["#reset"].onclick();
  assert.equal(elements.output.value, "0");
});

test("−10 вычитает десять повторно, +10 возвращает предыдущее значение", () => {
  const elements = createCounter();
  elements["#subtract-ten"].onclick();
  assert.equal(elements.output.value, "-10");
  elements["#subtract-ten"].onclick();
  assert.equal(elements.output.value, "-20");
  elements["#add-ten"].onclick();
  assert.equal(elements.output.value, "-10");
  elements["#reset"].onclick();
  assert.equal(elements.output.value, "0");
});

test("Временная проверка блокировки PR №3", () => {
  assert.fail("Проверка защиты main");
});
