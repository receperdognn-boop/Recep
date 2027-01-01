const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));

test("uses Manifest V3", () => {
  assert.equal(manifest.manifest_version, 3);
});

test("declares the expected popup entry point", () => {
  assert.equal(manifest.action.default_popup, "popup.html");
  assert.ok(fs.existsSync(manifest.action.default_popup));
});

test("requests only the permissions used by the prototype", () => {
  assert.deepEqual(
    [...manifest.permissions].sort(),
    ["activeTab", "scripting", "storage"]
  );
});

test("declares a semantic version", () => {
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
});
