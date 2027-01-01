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
  
    if ([
      "password", "hidden", "file", "checkbox",
      "radio", "submit", "button", "reset"
    ].includes(type)) return false;
  
    const details = [
      field.name,
      field.id,
      field.placeholder,
      field.autocomplete
    ].join(" ");
  
    if (/password|card|cvv|cvc|tckn|identity/i.test(details)) {
      return false;
    }
  
    return true;
  }
  
  function getKey(field, index) {
    return field.name ||
      field.id ||
      field.getAttribute("aria-label") ||
      field.placeholder ||
      "field-" + index;
  }
  
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    (async () => {
      const fields = Array.from(
        document.querySelectorAll("input, textarea, select")
      ).filter(isAllowedField);
  
      if (message.action === "saveFormValues") {
        const values = {};
  
        fields.forEach((field, index) => {
          if (field.value) {
            values[getKey(field, index)] = field.value;
          }
        });
  
        await chrome.storage.local.set({
          [STORAGE_KEY]: values
        });
  
        sendResponse({
          message: `${Object.keys(values).length} alan kaydedildi.`
        });
      }
  
      if (message.action === "fillFormValues") {
        const stored = await chrome.storage.local.get(STORAGE_KEY);
        const values = stored[STORAGE_KEY] || {};
        let count = 0;
  
        fields.forEach((field, index) => {
          const key = getKey(field, index);
  
          if (Object.prototype.hasOwnProperty.call(values, key)) {
            field.value = values[key];
  
            field.dispatchEvent(
              new Event("input", { bubbles: true })
            );
  
            field.dispatchEvent(
              new Event("change", { bubbles: true })
            );
  
            count++;
          }
        });
  
        sendResponse({
          message: `${count} alan dolduruldu.`
        });
      }
    })().catch(error => {
      sendResponse({ message: error.message });
    });
  
    return true;
  });
  
}
