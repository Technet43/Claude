const THEME_PRESETS = {
  claudeRose: {
    id: "claudeRose",
    name: "Rose Candy",
    vars: {
      bg: "#ead6e1",
      surface: "#e4bfd3",
      text: "#2e1324",
      muted: "#8f4d74",
      accent: "#d00682",
      assistantBubble: "#e8c6d8",
      userBubble: "#e0b4cd",
      border: "#df9cc3",
      radius: "18px",
      font: "Poppins, Inter, system-ui, sans-serif",
      fontSize: "16px",
      lineHeight: "1.45",
      letterSpacing: "0px"
    },
    customCss: ""
  },
  neonBlush: {
    id: "neonBlush",
    name: "Neon Blush",
    vars: {
      bg: "#f2dce8",
      surface: "#eec4dd",
      text: "#3a1030",
      muted: "#9f3b7a",
      accent: "#ee0b97",
      assistantBubble: "#f2cbe2",
      userBubble: "#ebbad8",
      border: "#e689bd",
      radius: "18px",
      font: "Poppins, Inter, system-ui, sans-serif",
      fontSize: "16px",
      lineHeight: "1.45",
      letterSpacing: "0px"
    },
    customCss: ""
  },
  cyberPop: {
    id: "cyberPop",
    name: "Cyber Pop",
    vars: {
      bg: "#f7e2ef",
      surface: "#efc8df",
      text: "#22111e",
      muted: "#8d3f75",
      accent: "#00c7eb",
      assistantBubble: "#f3d3e6",
      userBubble: "#eec4dc",
      border: "#e29bc5",
      radius: "18px",
      font: "Poppins, Inter, system-ui, sans-serif",
      fontSize: "16px",
      lineHeight: "1.45",
      letterSpacing: "0px"
    },
    customCss: ""
  }
};

const DEFAULT_SETTINGS = {
  enabled: true,
  activePreset: "claudeRose",
  customCss: "",
  vars: { ...THEME_PRESETS.claudeRose.vars },
  layout: {
    chatFullWidth: false,
    syncPromptWidth: false,
    hideHeader: false,
    hideFooter: false,
    hideUpgradeChip: false,
    expandChatbox: false,
    userBubbleVisible: true,
    assistantBubbleVisible: true,
    scrollButtonAlign: "right"
  }
};
