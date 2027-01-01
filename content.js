if (!globalThis.__smartFormAssistantListenerInstalled) {
  globalThis.__smartFormAssistantListenerInstalled = true;

  const STORAGE_KEY = "smartFormAssistantValues";

  function isAllowedField(field) {
    if (
      !(field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement ||
        field instanceof HTMLSelectElement)
    ) return false;
    if (field.disabled || field.readOnly) return false;

    const type = (field.type || "").toLowerCase();
    if (["password", "hidden", "file", "checkbox", "radio", "submit", "button", "reset", "image"].includes(type)) {
      return false;
    }

    const details = [
      field.name, field.id, field.placeholder,
      field.getAttribute("aria-label"),
      field.getAttribute("autocomplete"), field.autocomplete
    ].filter(Boolean).join(" ");

    // Best-effort guard only; never treat this as a security boundary.
    if (/password|passwd|secret|token|card|cc-|cvv|cvc|iban|tckn|identity|ssn|tax.?id|one.?time.?code/i.test(details)) {
      return false;
    }
    return true;
  }

  function getFieldEntries() {
    const fields = Array.from(document.querySelectorAll("input, textarea, select")).filter(isAllowedField);
    const seen = new Map();
    return fields.map(field => {
      const base = field.name || field.id || field.getAttribute("aria-label") || field.placeholder || "field";
      const occurrence = seen.get(base) || 0;
      seen.set(base, occurrence + 1);
      return { field, key: occurrence === 0 ? base : `${base}#${occurrence + 1}` };
    });
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    (async () => {
      if (message.action === "clearSavedValues") {
        await chrome.storage.local.remove(STORAGE_KEY);
        sendResponse({ message: "Kayıtlı bilgiler silindi." });
        return;
      }

      const entries = getFieldEntries();
      if (message.action === "saveFormValues") {
        const values = {};
        entries.forEach(({ field, key }) => {
          if (field.value !== "") values[key] = field.value;
        });
        await chrome.storage.local.set({ [STORAGE_KEY]: values });
        sendResponse({ message: `${Object.keys(values).length} alan kaydedildi.` });
        return;
      }

      if (message.action === "fillFormValues") {
        const stored = await chrome.storage.local.get(STORAGE_KEY);
        const values = stored[STORAGE_KEY] || {};
        let count = 0;
        entries.forEach(({ field, key }) => {
          if (Object.prototype.hasOwnProperty.call(values, key)) {
            field.value = values[key];
            field.dispatchEvent(new Event("input", { bubbles: true }));
            field.dispatchEvent(new Event("change", { bubbles: true }));
            count++;
          }
        });
        sendResponse({ message: `${count} alan dolduruldu.` });
        return;
      }

      sendResponse({ message: "Desteklenmeyen işlem." });
    })().catch(error => {
      sendResponse({ message: error.message || "Beklenmeyen bir hata oluştu." });
    });
    return true;
  });
}
