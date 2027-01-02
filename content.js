if (!globalThis.__smartFormAssistantListenerInstalled) {
  globalThis.__smartFormAssistantListenerInstalled = true;

  const STORAGE_KEY = "smartFormAssistantValues";

  function isAllowedField(field) {
    if (!(field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement)) return false;
    if (field.disabled || field.readOnly || field.hidden) return false;

    const type = (field.type || "").toLowerCase();
    if (["password", "hidden", "file", "checkbox", "radio", "submit", "button", "reset", "image"].includes(type)) return false;

    const details = [
      field.name, field.id, field.placeholder,
      field.getAttribute("aria-label"),
      field.getAttribute("autocomplete"), field.autocomplete
    ].filter(Boolean).join(" ");

    // Defense in depth only: page-controlled attributes can be misleading.
    if (/password|passwd|secret|token|card|cc-|cvv|cvc|iban|tckn|identity|ssn|tax.?id|one.?time.?code/i.test(details)) return false;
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
      const origin = location.origin;
      if (!origin || origin === "null") throw new Error("Bu sayfanın güvenli bir kaynağı yok.");

      if (message.action === "clearSavedValues") {
        const stored = await chrome.storage.local.get(STORAGE_KEY);
        const profiles = stored[STORAGE_KEY] || {};
        delete profiles[origin];
        if (Object.keys(profiles).length) {
          await chrome.storage.local.set({ [STORAGE_KEY]: profiles });
        } else {
          await chrome.storage.local.remove(STORAGE_KEY);
        }
        sendResponse({ message: "Bu sitenin kayıtlı bilgileri silindi." });
        return;
      }

      const entries = getFieldEntries();
      if (message.action === "saveFormValues") {
        const values = {};
        entries.forEach(({ field, key }) => {
          if (field.value !== "") values[key] = field.value;
        });
        const stored = await chrome.storage.local.get(STORAGE_KEY);
        const profiles = stored[STORAGE_KEY] || {};
        profiles[origin] = values;
        await chrome.storage.local.set({ [STORAGE_KEY]: profiles });
        sendResponse({ message: `${Object.keys(values).length} alan bu site için kaydedildi.` });
        return;
      }

      if (message.action === "fillFormValues") {
        const stored = await chrome.storage.local.get(STORAGE_KEY);
        const profiles = stored[STORAGE_KEY] || {};
        const values = profiles[origin] || {};
        let count = 0;
        entries.forEach(({ field, key }) => {
          if (Object.prototype.hasOwnProperty.call(values, key) && field.value === "") {
            field.value = values[key];
            // A select may reject a value when its options have changed since saving.
            if (field.value !== values[key]) return;
            field.dispatchEvent(new Event("input", { bubbles: true }));
            field.dispatchEvent(new Event("change", { bubbles: true }));
            count++;
          }
        });
        sendResponse({ message: `${count} boş alan dolduruldu; dolu alanlar korundu.` });
        return;
      }

      sendResponse({ message: "Desteklenmeyen işlem." });
    })().catch(error => {
      sendResponse({ message: error.message || "Beklenmeyen bir hata oluştu." });
    });
    return true;
  });
}
