chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.type === "URL_DETECTED") {
    const url = message.url;

    fetch("http://localhost:5000/analyze_message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url: url })   // change key ONLY if ML friend says so
    })
      .then(response => response.json())
      .then(data => {
        chrome.tabs.sendMessage(sender.tab.id, {
          type: "ML_RESULT",
          result: data
        });
      })
      .catch(error => {
        console.error("ML API Error:", error);
      });
  }
});
