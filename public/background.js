chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "URL_DETECTED") {
    console.log("URL received:", message.url);

    // TEMP: just log for now (no ML yet)
  }
});
