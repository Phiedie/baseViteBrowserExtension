chrome.runtime.onInstalled.addListener(() => {
  console.log("Base Vite Extension installed");
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "PING") {
    sendResponse({ message: "PONG from background" });
  }
});
