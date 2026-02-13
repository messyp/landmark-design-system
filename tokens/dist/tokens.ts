export const primitives = {
  color: {
    accent500: "#ff7800",
    themeHover: "#ff9332",
    themeActive: "#f3b072",
    themeAccentBg: "#fcebdb",
    themeActiveBg: "#ffd6b2",
    focusRing: "#1351d8",
    greysA0: "#ffffff",
    greysA10: "#e8ebf0",
    ink900: "#0e2033",
    ink800: "#192b3d",
    ink600: "#5d6b7a",
    ink050: "#f1f3f6",
    textPlaceholder: "#a9b2bc",
    lineDefault: "#dde2e8",
    disabledText: "#c3cad2",
    disabledBackground: "#dde2e8",
    disabledSkeleton: "#e7ebee",
    status: {
      alert: { text: "#da0134", block: "#e31738", tint: "#ffeced" },
      warning: { text: "#946a00", block: "#ffcd00", tint: "#fff9e6" },
      success: { text: "#00805e", block: "#00a97d", tint: "#e6faf2" }
    }
  },
  spacing: { xs: "12px", sm: "16px", md: "24px", lg: "32px", xl: "52px", xxl: "80px" },
  radius: { control: "4px", container: "8px" },
  size: {
    buttonHeight: "52px",
    buttonMinWidth: "100px",
    buttonPaddingX: "20px",
    buttonTertiaryPaddingX: "4px",
    iconInset: "12px"
  },
  fontFamily: {
    base: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Arial, sans-serif"
  },
  typography: {
    display: { fontSize: "46px", lineHeight: "60px", fontWeight: 400 },
    h1: { fontSize: "36px", lineHeight: "47px", fontWeight: 600 },
    h2: { fontSize: "28px", lineHeight: "36px", fontWeight: 600 },
    h3: { fontSize: "20px", lineHeight: "26px", fontWeight: 600 },
    body: { fontSize: "16px", lineHeight: "20px", fontWeight: 400 },
    bodySemibold: { fontSize: "16px", lineHeight: "20px", fontWeight: 600 },
    caption: { fontSize: "14px", lineHeight: "18px", fontWeight: 400 }
  },
  effect: { liftedShadow: "0 3px 70px rgba(0, 0, 0, 0.2)" }
} as const;

export const semantic = {
  color: {
    background: { default: primitives.color.greysA0, surface: primitives.color.greysA0 },
    text: {
      header: primitives.color.ink900,
      body: primitives.color.ink800,
      bodyLight: primitives.color.ink600,
      placeholder: primitives.color.textPlaceholder,
      inverseHeader: primitives.color.greysA0,
      inverseBody: primitives.color.ink050
    },
    line: { default: primitives.color.lineDefault },
    action: {
      primary: primitives.color.accent500,
      hover: primitives.color.themeHover,
      active: primitives.color.themeActive
    },
    focus: { ring: primitives.color.focusRing },
    status: {
      alert: {
        text: primitives.color.status.alert.text,
        surface: primitives.color.status.alert.tint,
        strong: primitives.color.status.alert.block
      },
      warning: {
        text: primitives.color.status.warning.text,
        surface: primitives.color.status.warning.tint,
        strong: primitives.color.status.warning.block
      },
      success: {
        text: primitives.color.status.success.text,
        surface: primitives.color.status.success.tint,
        strong: primitives.color.status.success.block
      }
    }
  },
  shadow: { lifted: primitives.effect.liftedShadow }
} as const;

export const componentTokens = {
  button: {
    height: primitives.size.buttonHeight,
    minWidth: primitives.size.buttonMinWidth,
    paddingX: primitives.size.buttonPaddingX,
    tertiaryPaddingX: primitives.size.buttonTertiaryPaddingX,
    iconInset: primitives.size.iconInset,
    radius: primitives.radius.control,
    color: {
      background: semantic.color.action.primary,
      hover: semantic.color.action.hover,
      active: semantic.color.action.active,
      text: primitives.color.greysA0,
      disabledText: primitives.color.disabledText,
      disabledBg: primitives.color.disabledBackground,
      skeletonBg: primitives.color.disabledSkeleton,
      focusRing: semantic.color.focus.ring
    }
  },
  pill: {
    height: primitives.size.buttonHeight,
    radius: primitives.radius.control,
    status: semantic.color.status
  },
  input: {
    height: primitives.size.buttonHeight,
    radius: primitives.radius.control,
    borderColor: semantic.color.line.default,
    borderHover: primitives.color.themeHover,
    borderActive: primitives.color.accent500,
    borderError: primitives.color.status.alert.block,
    surface: primitives.color.greysA0,
    textColor: semantic.color.text.body,
    placeholderColor: semantic.color.text.placeholder,
    labelColor: semantic.color.text.body,
    errorText: primitives.color.status.alert.block,
    skeletonBg: primitives.color.disabledSkeleton
  }
} as const;

export type Primitives = typeof primitives;
export type SemanticTokens = typeof semantic;
export type ComponentTokens = typeof componentTokens;
