import "../styles.css";

const input = document.querySelector("#username");
const saveButton = document.querySelector("#save");
const status = document.querySelector("#save-status");

const STORAGE_KEY = "username";

async function load() {
  const data = await chrome.storage.sync.get(STORAGE_KEY);
  input.value = data[STORAGE_KEY] ?? "";
}

saveButton?.addEventListener("click", async () => {
  await chrome.storage.sync.set({ [STORAGE_KEY]: input.value });
  status.textContent = "Saved";
  setTimeout(() => {
    status.textContent = "";
  }, 1500);
});

load();
