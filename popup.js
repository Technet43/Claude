const popupFields = ["accent", "text", "userBubble", "assistantBubble"];

const setStatus = (text) => {
  document.getElementById("status").textContent = text;
};

const loadPopup = async () => {
  const data = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  const settings = {
    ...DEFAULT_SETTINGS,
    ...data,
    vars: { ...DEFAULT_SETTINGS.vars, ...(data.vars || {}) }
  };

  const preset = document.getElementById("preset");
  Object.values(THEME_PRESETS).forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    preset.appendChild(option);
  });

  document.getElementById("enabled").checked = settings.enabled;
  preset.value = settings.activePreset;
  popupFields.forEach((key) => {
    document.getElementById(key).value = settings.vars[key] || "#000000";
  });
};

const savePopup = async () => {
  const preset = document.getElementById("preset").value;
  const presetVars = THEME_PRESETS[preset]?.vars || DEFAULT_SETTINGS.vars;
  const vars = { ...presetVars };

  popupFields.forEach((key) => {
    vars[key] = document.getElementById(key).value;
  });

  await chrome.storage.sync.set({
    enabled: document.getElementById("enabled").checked,
    activePreset: preset,
    vars
  });

  setStatus("Kaydedildi ✓");
  setTimeout(() => window.close(), 350);
};

const resetPopup = async () => {
  await chrome.storage.sync.set(DEFAULT_SETTINGS);
  setStatus("Varsayılanlara dönüldü");
  window.location.reload();
};

document.getElementById("save").addEventListener("click", savePopup);
document.getElementById("reset").addEventListener("click", resetPopup);
document.getElementById("preset").addEventListener("change", (event) => {
  const selected = THEME_PRESETS[event.target.value];
  if (!selected) return;
  popupFields.forEach((key) => {
    document.getElementById(key).value = selected.vars[key];
  });
});

loadPopup();
