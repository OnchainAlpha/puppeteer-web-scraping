const test = require("node:test");
const assert = require("node:assert/strict");
const { inventoryRows } = require("./model.js");
const rows = [
  [" A ", " Cards ", "$8.25", "10"],
  ["B", "Map", "$1.00", "0"],
  ["C", "Print", "$9.00", "—"],
];
test("parses whole cents and counts", () => {
  assert.deepEqual(inventoryRows(rows, "available"), [
    { sku: "A", name: "Cards", units: 10, cents: 825, lineCents: 8250 },
  ]);
});
test("zero and missing values stay distinct", () => {
  const out = inventoryRows(rows);
  assert.equal(out[1].lineCents, 0);
  assert.equal(out[2].lineCents, null);
  assert.equal(inventoryRows(rows, "missing").length, 1);
});
test("optional totals and unsupported price formats", () => {
  assert.equal("lineCents" in inventoryRows(rows, "all", false)[0], false);
  assert.equal(inventoryRows([["D", "Book", "TBA", "6"]])[0].cents, null);
  assert.throws(() => inventoryRows(rows, "invalid"));
});
