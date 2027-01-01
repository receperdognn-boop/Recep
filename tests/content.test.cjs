const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class FakeField {
  constructor({ type = "text", name = "", id = "", value = "", placeholder = "", autocomplete = "", disabled = false, readOnly = false, ariaLabel = "" } = {}) {
    Object.assign(this, { type, name, id, value, placeholder, autocomplete, disabled, readOnly, ariaLabel });
    this.events = [];
  }
  getAttribute(name) {
    if (name === "aria-label") return this.ariaLabel;
    if (name === "autocomplete") return this.autocomplete;
    return null;
  }
  dispatchEvent(event) { this.events.push(event.type); return true; }
}
class HTMLInputElement extends FakeField {}
class HTMLTextAreaElement extends FakeField {}
class HTMLSelectElement extends FakeField {}

function createHarness(fields, initialStorage = {}) {
  let listener;
  let stored = { ...initialStorage };
  const context = {
    HTMLInputElement, HTMLTextAreaElement, HTMLSelectElement,
    Event: class { constructor(type) { this.type = type; } },
    document: { querySelectorAll: () => fields },
    chrome: {
      runtime: { onMessage: { addListener(fn) { listener = fn; } } },
      storage: { local: {
        async set(values) { stored = { ...stored, ...values }; },
        async get(key) { return { [key]: stored[key] }; },
        async remove(key) { delete stored[key]; }
      } }
    }
  };
  context.globalThis = context;
  vm.runInNewContext(fs.readFileSync("content.js", "utf8"), context);
  return {
    get stored() { return stored; },
    async send(action) {
      return new Promise(resolve => {
        assert.equal(listener({ action }, {}, resolve), true);
      });
    }
  };
}

test("saves ordinary fields but excludes password and payment fields", async () => {
  const fields = [
    new HTMLInputElement({ name: "firstName", value: "Ada" }),
    new HTMLInputElement({ name: "password", type: "password", value: "do-not-save" }),
    new HTMLInputElement({ name: "cc-number", value: "synthetic-card" }),
    new HTMLInputElement({ name: "empty", value: "" })
  ];
  const app = createHarness(fields);
  const result = await app.send("saveFormValues");
  assert.equal(result.message, "1 alan kaydedildi.");
  assert.deepEqual(JSON.parse(JSON.stringify(app.stored.smartFormAssistantValues)), { firstName: "Ada" });
});

test("keeps repeated field names distinct and fills them in order", async () => {
  const fields = [
    new HTMLInputElement({ name: "address", value: "First" }),
    new HTMLInputElement({ name: "address", value: "Second" })
  ];
  const app = createHarness(fields);
  await app.send("saveFormValues");
  fields.forEach(field => { field.value = ""; });
  const result = await app.send("fillFormValues");
  assert.equal(result.message, "2 alan dolduruldu.");
  assert.equal(fields[0].value, "First");
  assert.equal(fields[1].value, "Second");
  assert.deepEqual(fields[0].events, ["input", "change"]);
});

test("ignores disabled and readonly fields", async () => {
  const fields = [
    new HTMLInputElement({ name: "disabled", value: "x", disabled: true }),
    new HTMLInputElement({ name: "readonly", value: "y", readOnly: true })
  ];
  const result = await createHarness(fields).send("saveFormValues");
  assert.equal(result.message, "0 alan kaydedildi.");
});

test("clears only the extension's saved form values", async () => {
  const app = createHarness([], { smartFormAssistantValues: { name: "Ada" }, unrelatedSetting: true });
  const result = await app.send("clearSavedValues");
  assert.equal(result.message, "Kayıtlı bilgiler silindi.");
  assert.equal(app.stored.smartFormAssistantValues, undefined);
  assert.equal(app.stored.unrelatedSetting, true);
});

test("responds to unknown actions without changing storage", async () => {
  const app = createHarness([new HTMLInputElement({ name: "name", value: "Ada" })]);
  const result = await app.send("otherAction");
  assert.equal(result.message, "Desteklenmeyen işlem.");
  assert.equal(app.stored.smartFormAssistantValues, undefined);
});
