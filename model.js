"use strict";
function inventoryRows(rows, filter = "all", totals = true) {
  if (!["all", "available", "missing"].includes(filter)) throw new Error("Select a stock filter");
  const result = [];
  for (const [sku, name, price, stock] of rows) {
    const parts = price.trim().match(/^\$(\d+)\.(\d{2})$/);
    const cents = parts ? Number(parts[1]) * 100 + Number(parts[2]) : null;
    const units = /^\d+$/.test(stock.trim()) ? Number(stock) : null;
    if (filter === "available" && !(units > 0)) continue;
    if (filter === "missing" && units !== null && cents !== null) continue;
    const row = { sku: sku.trim(), name: name.trim(), cents, units };
    if (totals) row.lineCents = units === null || cents === null ? null : units * cents;
    result.push(row);
  }
  return result;
}
if (typeof module !== "undefined") module.exports = { inventoryRows };
