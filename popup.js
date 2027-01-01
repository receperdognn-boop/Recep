const status = document.getElementById("status");

async function runOnPage(action) {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab || !tab.id) {
    throw new Error("Aktif sekme bulunamadı.");
  }

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  });

  const response = await chrome.tabs.sendMessage(tab.id, {
    action
  });

  status.textContent = response.message;
}

document.getElementById("save").addEventListener("click", async () => {
  try {
    await runOnPage("saveFormValues");
  } catch (error) {
    status.textContent = error.message;
  }
});

document.getElementById("fill").addEventListener("click", async () => {
  try {
    await runOnPage("fillFormValues");
  } catch (error) {
    status.textContent = error.message;
  }
});
