const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("popup.html", "utf8");
const js = fs.readFileSync("popup.js", "utf8");

test("popup exposes save, fill, and status elements", () => {
  for (const id of ["save", "fill", "status"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test("popup loads its stylesheet and script", () => {
  assert.match(html, /href="style\.css"/);
  assert.match(html, /src="popup\.js"/);
});

test("popup uses explicit save and fill message actions", () => {
  assert.match(js, /runOnPage\("saveFormValues"\)/);
  assert.match(js, /runOnPage\("fillFormValues"\)/);
});

test("popup reports missing active tab and operation errors", () => {
  assert.match(js, /Aktif sekme bulunamadı/);
  assert.match(js, /status\.textContent = error\.message/);
});
