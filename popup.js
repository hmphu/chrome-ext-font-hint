(function () {
  var toggle = document.getElementById("toggleActive");
  var status = document.getElementById("status");

  function updateUI(isActive) {
    toggle.checked = isActive;
    status.textContent = isActive ? "Active — click any element" : "Click toggle to start";
  }

  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    if (!tabs[0]) return;
    chrome.tabs.sendMessage(tabs[0].id, { action: "getState" });
  });

  chrome.runtime.onMessage.addListener(function (msg) {
    if (msg.action === "state") {
      updateUI(msg.active);
      chrome.storage.local.set({ active: msg.active });
    }
  });

  toggle.addEventListener("change", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (!tabs[0]) return;
      chrome.tabs.sendMessage(tabs[0].id, { action: "toggle" });
    });
  });
})();
