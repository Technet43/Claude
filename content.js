const ROOT_ID = "claude-themes-root";
const STYLE_ID = "claude-themes-style";

const readSettings = async () => {
  const stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    vars: { ...DEFAULT_SETTINGS.vars, ...(stored.vars || {}) },
    layout: { ...DEFAULT_SETTINGS.layout, ...(stored.layout || {}) }
  };
};

const applyTheme = (settings) => {
  let root = document.getElementById(ROOT_ID);
  if (!root) {
    root = document.createElement("style");
    root.id = ROOT_ID;
    document.documentElement.prepend(root);
  }

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.documentElement.prepend(style);
  }

  if (!settings.enabled) {
    root.textContent = "";
    style.textContent = "";
    return;
  }

  const vars = settings.vars || DEFAULT_SETTINGS.vars;
  const layout = settings.layout || DEFAULT_SETTINGS.layout;

  root.textContent = `:root {
    --cts-bg: ${vars.bg};
    --cts-surface: ${vars.surface};
    --cts-text: ${vars.text};
    --cts-muted: ${vars.muted};
    --cts-accent: ${vars.accent};
    --cts-assistant-bubble: ${vars.assistantBubble};
    --cts-user-bubble: ${vars.userBubble};
    --cts-border: ${vars.border};
    --cts-radius: ${vars.radius};
    --cts-font: ${vars.font};
    --cts-font-size: ${vars.fontSize || "16px"};
    --cts-line-height: ${vars.lineHeight || "1.45"};
    --cts-letter-spacing: ${vars.letterSpacing || "0px"};
  }`;

  style.textContent = `
    html, body {
      background: var(--cts-bg) !important;
      color: var(--cts-text) !important;
      font-family: var(--cts-font) !important;
      font-size: var(--cts-font-size) !important;
      line-height: var(--cts-line-height) !important;
      letter-spacing: var(--cts-letter-spacing) !important;
    }

    main, section, article, aside, nav, [class*="bg-"] {
      border-color: var(--cts-border) !important;
    }

    main, section, article, aside {
      background: var(--cts-bg) !important;
      color: var(--cts-text) !important;
    }

    button, textarea, input, select {
      border-radius: var(--cts-radius) !important;
      border-color: var(--cts-border) !important;
    }

    button[class*="primary"],
    button[type="submit"] {
      background: var(--cts-accent) !important;
      color: #fff !important;
    }

    [data-testid*="message"], [class*="message"], [class*="chat"] [class*="rounded"] {
      border-radius: var(--cts-radius) !important;
      border: 1px solid var(--cts-border) !important;
    }

    [data-testid*="assistant"], [class*="assistant"] {
      background: var(--cts-assistant-bubble) !important;
      color: var(--cts-text) !important;
      display: ${layout.assistantBubbleVisible ? "block" : "none"} !important;
    }

    [data-testid*="user"], [class*="user"] {
      background: var(--cts-user-bubble) !important;
      color: var(--cts-text) !important;
      display: ${layout.userBubbleVisible ? "block" : "none"} !important;
    }

    a, [role="link"] {
      color: var(--cts-accent) !important;
    }

    ${layout.hideHeader ? 'header, [class*="header"] { display: none !important; }' : ""}
    ${layout.hideFooter ? 'footer, [class*="footer"] { display: none !important; }' : ""}
    ${layout.hideUpgradeChip ? '[class*="upgrade"], [data-testid*="upgrade"] { display: none !important; }' : ""}
    ${layout.chatFullWidth ? 'main, [class*="chat"], [class*="conversation"] { max-width: 100% !important; width: 100% !important; }' : ""}
    ${layout.syncPromptWidth ? 'textarea, [contenteditable="true"] { max-width: 100% !important; width: 100% !important; }' : ""}
    ${layout.expandChatbox ? 'textarea { min-height: 180px !important; }' : ""}
    ${layout.scrollButtonAlign === "left" ? '[class*="scroll"], [data-testid*="scroll"] { left: 24px !important; right: auto !important; }' : ""}
    ${layout.scrollButtonAlign === "center" ? '[class*="scroll"], [data-testid*="scroll"] { left: 50% !important; right: auto !important; transform: translateX(-50%) !important; }' : ""}

    ${settings.customCss || ""}
  `;
};

const boot = async () => {
  const settings = await readSettings();
  applyTheme(settings);
};

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") return;
  const needsUpdate = ["enabled", "vars", "customCss", "activePreset", "layout"].some((k) => changes[k]);
  if (needsUpdate) boot();
});

boot();
