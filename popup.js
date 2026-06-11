/* Popup logic: theme toggle + stats tool URL. */
const input = document.getElementById("toolUrl");
const status = document.getElementById("status");
const themeBox = document.getElementById("themeEnabled");

chrome.storage.sync.get(["toolUrl", "themeEnabled"], (res) => {
  if (res && res.toolUrl) input.value = res.toolUrl;
  themeBox.checked = !(res && res.themeEnabled === false);
});

themeBox.addEventListener("change", () => {
  chrome.storage.sync.set({ themeEnabled: themeBox.checked });
});

document.getElementById("save").addEventListener("click", () => {
  const url = input.value.trim();
  chrome.storage.sync.set({ toolUrl: url }, () => {
    status.textContent = "Saved ✓ (reload the IMVU page)";
    setTimeout(() => (status.textContent = ""), 2500);
  });
});
