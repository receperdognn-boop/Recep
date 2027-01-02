const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class FakeField {
  constructor({ type = "text", name = "", id = "", value = "", placeholder = "", autocomplete = "", disabled = false, readOnly = false, hidden = false, ariaLabel = "" } = {}) {
    Object.assign(this, { type, name, id, value, placeholder, autocomplete, disabled, readOnly, hidden, ariaLabel });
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
class HTMLSelectElement extends FakeField {
  constructor(options = {}) {
    super(options);
    this.allowedValues = options.allowedValues || null;
  }
  get value() { return this._value || ""; }
  set value(next) {
    this._value = this.allowedValues && !this.allowedValues.includes(next) ? "" : next;
  }
}

function createHarness(fields, initialStorage = {}, origin = "https://example.test") {
  let listener;
  let stored = { ...initialStorage };
  const context = {
    HTMLInputElement, HTMLTextAreaElement, HTMLSelectElement,
    Event: class { constructor(type) { this.type = type; } },
    location: { origin },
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
  assert.equal(result.message, "1 alan bu site için kaydedildi.");
  assert.deepEqual(JSON.parse(JSON.stringify(app.stored.smartFormAssistantValues)), {
    "https://example.test": { firstName: "Ada" }
  });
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
  assert.equal(result.message, "2 boş alan dolduruldu; dolu alanlar korundu.");
  assert.equal(fields[0].value, "First");
  assert.equal(fields[1].value, "Second");
  assert.deepEqual(fields[0].events, ["input", "change"]);
});

test("ignores disabled, readonly, and hidden fields", async () => {
  const fields = [
    new HTMLInputElement({ name: "disabled", value: "x", disabled: true }),
    new HTMLInputElement({ name: "readonly", value: "y", readOnly: true }),
    new HTMLInputElement({ name: "hiddenField", value: "z", hidden: true })
  ];
  const result = await createHarness(fields).send("saveFormValues");
  assert.equal(result.message, "0 alan bu site için kaydedildi.");
});

test("isolates values by origin", async () => {
  const first = createHarness([new HTMLInputElement({ name: "name", value: "Ada" })], {}, "https://one.test");
  await first.send("saveFormValues");
  const second = createHarness([new HTMLInputElement({ name: "name", value: "Grace" })], first.stored, "https://two.test");
  await second.send("saveFormValues");
  assert.deepEqual(JSON.parse(JSON.stringify(second.stored.smartFormAssistantValues)), {
    "https://one.test": { name: "Ada" },
    "https://two.test": { name: "Grace" }
  });
});

test("clears only the current origin and preserves other sites", async () => {
  const app = createHarness([], {
    smartFormAssistantValues: {
      "https://one.test": { name: "Ada" },
      "https://two.test": { name: "Grace" }
    },
    unrelatedSetting: true
  }, "https://one.test");
  await app.send("clearSavedValues");
  assert.deepEqual(JSON.parse(JSON.stringify(app.stored.smartFormAssistantValues)), {
    "https://two.test": { name: "Grace" }
  });
  assert.equal(app.stored.unrelatedSetting, true);
});

test("rejects opaque origins", async () => {
  const app = createHarness([], {}, "null");
  const result = await app.send("saveFormValues");
  assert.match(result.message, /güvenli bir kaynağı yok/);
});

test("responds to unknown actions without changing storage", async () => {
  const app = createHarness([new HTMLInputElement({ name: "name", value: "Ada" })]);
  const result = await app.send("otherAction");
  assert.equal(result.message, "Desteklenmeyen işlem.");
  assert.equal(app.stored.smartFormAssistantValues, undefined);
});


test("preserves non-empty fields when filling saved values", async () => {
  const fields = [
    new HTMLInputElement({ name: "name", value: "Saved name" }),
    new HTMLInputElement({ name: "city", value: "Saved city" })
  ];
  const app = createHarness(fields);
  await app.send("saveFormValues");
  fields[0].value = "User edited name";
  fields[1].value = "";
  const result = await app.send("fillFormValues");
  assert.equal(result.message, "1 boş alan dolduruldu; dolu alanlar korundu.");
  assert.equal(fields[0].value, "User edited name");
  assert.equal(fields[1].value, "Saved city");
  assert.deepEqual(fields[0].events, []);
  assert.deepEqual(fields[1].events, ["input", "change"]);
});


test("does not count or dispatch events when a saved select option no longer exists", async () => {
  const select = new HTMLSelectElement({ name: "region", value: "north", allowedValues: ["north", "south"] });
  const app = createHarness([select]);
  await app.send("saveFormValues");

  select.allowedValues = ["east", "west"];
  select.value = "";
  const result = await app.send("fillFormValues");

  assert.equal(result.message, "0 boş alan dolduruldu; dolu alanlar korundu.");
  assert.equal(select.value, "");
  assert.deepEqual(select.events, []);
});
