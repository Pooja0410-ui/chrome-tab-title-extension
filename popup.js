document.getElementById("getTitle").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    let title = tabs[0].title;
    document.getElementById("title").textContent = title;
  });
});
