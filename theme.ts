import { buildLegacyTheme } from "sanity";

// SIRE Lab brand palette (mirrors sirelab/src/styles/global.css)
const props = {
  "--sire-blue": "#244d87",
  "--sire-blue-dark": "#16345f",
  "--sire-orange": "#f47735",
  "--sire-orange-dark": "#d95f21",
  "--sire-cream": "#fff7ed",
  "--sire-ink": "#1e293b",
  "--white": "#ffffff",
  "--black": "#12233b",
};

export const sireTheme = buildLegacyTheme({
  // Base
  "--black": props["--black"],
  "--white": props["--white"],

  "--gray": "#64748b",
  "--gray-base": "#64748b",

  "--component-bg": props["--white"],
  "--component-text-color": props["--sire-ink"],

  // Brand accent (orange) — buttons, active states, highlights
  "--brand-primary": props["--sire-orange"],
  "--brand-primary--inverted": props["--white"],

  // Top navigation bar (brand blue)
  "--main-navigation-color": props["--sire-blue"],
  "--main-navigation-color--inverted": props["--white"],

  "--focus-color": props["--sire-orange"],

  // Default buttons
  "--default-button-color": "#e2e8f0",
  "--default-button-primary-color": props["--sire-orange"],
  "--default-button-success-color": "#22a06b",
  "--default-button-warning-color": "#e0a800",
  "--default-button-danger-color": "#dc2626",

  // State colors
  "--state-info-color": props["--sire-blue"],
  "--state-success-color": "#22a06b",
  "--state-warning-color": "#e0a800",
  "--state-danger-color": "#dc2626",
});
