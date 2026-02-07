chrome.runtime.sendMessage({
  type: "URL_DETECTED",
  url: window.location.href
});
