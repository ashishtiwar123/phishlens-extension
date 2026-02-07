chrome.runtime.sendMessage({
  type: "URL_DETECTED",
  url: window.location.href
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "ML_RESULT") {
    if (message.result.prediction === "phishing") {
      alert(
        `⚠️ PHISHING ALERT!\nConfidence: ${Math.round(
          message.result.confidence * 100
        )}%`
      );
    }
  }
});
