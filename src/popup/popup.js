import "../styles.css";

const statusEl = document.querySelector("#status");
const button = document.querySelector("#ping");

button?.addEventListener("click", async () => {
  statusEl.textContent = "Pinging...";
  const response = await chrome.runtime.sendMessage({ type: "PING" });
  statusEl.textContent = response?.message ?? "No response";
});
