// src/background/index.ts
chrome.runtime.onInstalled.addListener(() => {
  console.log("Naukri AI Assistant Started");
});
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type !== "START_APPLY")
    return;
  startApply(request.jobs);
  sendResponse({
    success: true
  });
  return true;
});
async function startApply(jobs) {
  for (const job of jobs) {
    console.log("Opening", job.title);
    const tab = await chrome.tabs.create({
      url: job.url,
      active: true
    });
    await waitForComplete(tab.id);
    const response = await chrome.tabs.sendMessage(tab.id, {
      type: "FIND_APPLY_BUTTON"
    });
    console.log(response);
  }
}
function waitForComplete(tabId) {
  return new Promise((resolve) => {
    function listener(id, info) {
      if (id === tabId && info.status === "complete") {
        chrome.tabs.onUpdated.removeListener(listener);
        resolve();
      }
    }
    chrome.tabs.onUpdated.addListener(listener);
  });
}
//# sourceMappingURL=background.js.map
