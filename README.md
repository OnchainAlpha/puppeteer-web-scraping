# Puppeteer web scraping demo

**[Try the live demo →](https://onchainalpha.github.io/puppeteer-web-scraping/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Extract structured inventory records from a five-row HTML table. **Three items are available, one has zero stock and one has an unknown quantity.**

![A studio inventory table converted into JSON with integer prices and line values in cents.](preview.png)

## Try it in your browser

1. Choose **Available** to keep Map, Cards and Zine.
2. Choose **Missing data** to see why Poster has a null quantity.
3. Clear **Include line values** to drop the computed field from the JSON.

The browser reads cell text in SKU, item, price and quantity order. The model accepts dollar prices with two decimal places and whole unit counts. Known stock value excludes incomplete rows.

Independent Wirebrain simulation. All rows come from the bundled table. It accepts no external URLs and runs no remote browser or scraper.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { inventoryRows } = require("./model.js");
const rows = inventoryRows([["P03", "Cards", "$8.25", "10"]]);
console.log(rows[0].lineCents); // 8250
```

[Download the demo](https://github.com/OnchainAlpha/puppeteer-web-scraping/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## Puppeteer reference

[Page.$$eval](https://pptr.dev/api/puppeteer.page.__eval) passes matching elements to a callback. This short example extracts the text matrix before normalization. This separate snippet assumes a fresh blank Puppeteer `page` in an async function. The interactive demo does not run it.

```javascript
await page.evaluate(() => {
  const table = document.createElement("table");
  const row = table.insertRow();
  for (const value of ["P03", "Cards", "$8.25", "10"]) {
    row.insertCell().textContent = value;
  }
  document.body.append(table);
});
const rows = await page.$$eval("tr", items =>
  items.map(row => Array.from(row.cells, cell => cell.textContent.trim()))
);
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20puppeteer-web-scraping) to request access. Mention `puppeteer-web-scraping` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
