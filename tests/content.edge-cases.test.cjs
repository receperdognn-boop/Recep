const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Field {
  constructor({ type = "text", name = "", id = "", value = "", placeholder = "", autocomplete = "", disabled = false, readOnly = false, hidden = false, aria = "" } = {}) {
    Object.assign(this, { type, name, id, value, placeholder, autocomplete, disabled, readOnly, hidden, aria });
    this.events = [];
  }
  getAttribute(key) {
    return key === "aria-label" ? this.aria : key === "autocomplete" ? this.autocomplete : null;
  }
  dispatchEvent(event) { this.events.push(event.type); }
}
class Input extends Field {}
class Textarea extends Field {}
class Select extends Field {}

function harness(fields, saved = {}, origin = "https://fixture.test") {
  let listener;
  const storage = { ...saved };
  const context = {
    HTMLInputElement: Input, HTMLTextAreaElement: Textarea, HTMLSelectElement: Select,
    Event: class { constructor(type) { this.type = type; } },
    location: { origin },
    document: { querySelectorAll: () => fields },
    chrome: {
      runtime: { onMessage: { addListener(fn) { listener = fn; } } },
      storage: { local: {
        async set(value) { Object.assign(storage, value); },
        async get(key) { return { [key]: storage[key] }; },
        async remove(key) { delete storage[key]; }
      } }
    }
  };
  context.globalThis = context;
  vm.runInNewContext(fs.readFileSync("content.js", "utf8"), context);
  return {
    storage,
    send(action) {
      return new Promise(resolve => {
        assert.equal(listener({ action }, {}, resolve), true);
      });
    }
  };
}

test("skips file, checkbox, radio, hidden, and button-like input types", async () => {
  const fields = ["file", "checkbox", "radio", "hidden", "submit", "button", "reset", "image"]
    .map(type => new Input({ type, name: type, value: "synthetic" }));
  const app = harness(fields);
  const response = await app.send("saveFormValues");
  assert.equal(response.message, "0 alan bu site için kaydedildi.");
  assert.deepEqual(Object.keys(app.storage.smartFormAssistantValues["https://fixture.test"]), []);
});

test("skips one-time-code and card autocomplete fields", async () => {
  const fields = [
    new Input({ name: "verification", autocomplete: "one-time-code", value: "123456" }),
    new Input({ name: "payment", autocomplete: "cc-number", value: "synthetic-card" })
  ];
  const app = harness(fields);
  const response = await app.send("saveFormValues");
  assert.equal(response.message, "0 alan bu site için kaydedildi.");
});

test("supports textarea and select native controls", async () => {
  const fields = [
    new Textarea({ name: "notes", value: "hello" }),
    new Select({ name: "country", value: "TR" })
  ];
  const app = harness(fields);
  const response = await app.send("saveFormValues");
  assert.equal(response.message, "2 alan bu site için kaydedildi.");
  assert.equal(app.storage.smartFormAssistantValues["https://fixture.test"].notes, "hello");
  assert.equal(app.storage.smartFormAssistantValues["https://fixture.test"].country, "TR");
});

test("uses a fallback key for controls without identifying attributes", async () => {
  const app = harness([new Input({ value: "fallback-value" })]);
  await app.send("saveFormValues");
  assert.equal(app.storage.smartFormAssistantValues["https://fixture.test"].field, "fallback-value");
});

test("does not overwrite unrelated storage keys", async () => {
  const app = harness([new Input({ name: "nickname", value: "Ada" })], { unrelated: "keep-me" });
  await app.send("saveFormValues");
  assert.equal(app.storage.unrelated, "keep-me");
});
