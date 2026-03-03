const colorFields = ["bg", "surface", "text", "muted", "accent", "assistantBubble", "userBubble", "border"];
const fontFields = ["font", "fontSize", "lineHeight", "letterSpacing", "radius"];
const layoutFields = [
  "chatFullWidth",
  "syncPromptWidth",
  "hideHeader",
  "hideFooter",
  "hideUpgradeChip",
  "expandChatbox",
  "userBubbleVisible",
  "assistantBubbleVisible",
  "scrollButtonAlign"
];

const setStatus = (text) => {
  document.getElementById("status").textContent = text;
};

const hydratePresetOptions = (select) => {
  select.innerHTML = "";
  Object.values(THEME_PRESETS).forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    select.appendChild(option);
  });
};

const paintMiniPreview = () => {
  const g = (id) => document.getElementById(id).value;
  const preview = document.getElementById("miniPreview");
  preview.style.background = g("bg");
  preview.style.color = g("text");
  preview.style.borderColor = g("accent");
  preview.style.fontFamily = g("font") || "Poppins, Inter, sans-serif";

  const assistant = preview.querySelector(".assistant");
  const user = preview.querySelector(".user");

  assistant.style.background = g("assistantBubble");
  user.style.background = g("userBubble");
  assistant.style.borderRadius = g("radius") || "18px";
  user.style.borderRadius = g("radius") || "18px";
};

const setTab = (tabId) => {
  document.querySelectorAll(".tab, .rail-btn").forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-pane").forEach((pane) => {
    pane.classList.toggle("active", pane.id === tabId || pane.classList.contains("active-always"));
  });
};

const loadOptions = async () => {
  const data = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  const settings = {
    ...DEFAULT_SETTINGS,
    ...data,
    vars: { ...DEFAULT_SETTINGS.vars, ...(data.vars || {}) },
    layout: { ...DEFAULT_SETTINGS.layout, ...(data.layout || {}) }
  };

  const preset = document.getElementById("preset");
  hydratePresetOptions(preset);
  preset.value = settings.activePreset;

  [...colorFields, ...fontFields].forEach((key) => {
    document.getElementById(key).value = settings.vars[key] || "";
  });

  layoutFields.forEach((key) => {
    const el = document.getElementById(key);
    if (el.type === "checkbox") el.checked = Boolean(settings.layout[key]);
    else el.value = settings.layout[key];
  });

  document.getElementById("customCss").value = settings.customCss || "";
  setTab("tab-color");
  paintMiniPreview();
};

const saveOptions = async () => {
  const activePreset = document.getElementById("preset").value;
  const presetVars = THEME_PRESETS[activePreset]?.vars || DEFAULT_SETTINGS.vars;
  const vars = { ...presetVars };

  [...colorFields, ...fontFields].forEach((key) => {
    const value = document.getElementById(key).value.trim();
    if (value) vars[key] = value;
  });

  const layout = {};
  layoutFields.forEach((key) => {
    const el = document.getElementById(key);
    layout[key] = el.type === "checkbox" ? el.checked : el.value;
  });

  await chrome.storage.sync.set({
    activePreset,
    vars,
    layout,
    customCss: document.getElementById("customCss").value
  });

  setStatus("Kaydedildi ✓");
};

const resetOptions = async () => {
  await chrome.storage.sync.set(DEFAULT_SETTINGS);
  await loadOptions();
  setStatus("Varsayılan ayarlar yüklendi");
};

document.getElementById("save").addEventListener("click", saveOptions);
document.getElementById("reset").addEventListener("click", resetOptions);

[...document.querySelectorAll(".tab"), ...document.querySelectorAll(".rail-btn")].forEach((btn) => {
  btn.addEventListener("click", () => setTab(btn.dataset.tab));
});

document.getElementById("preset").addEventListener("change", (event) => {
  const selected = THEME_PRESETS[event.target.value];
  if (!selected) return;
  [...colorFields, ...fontFields].forEach((key) => {
    document.getElementById(key).value = selected.vars[key] || "";
  });
  paintMiniPreview();
});

[...colorFields, ...fontFields].forEach((key) => {
  document.getElementById(key).addEventListener("input", paintMiniPreview);
});

loadOptions();
