/* ==========================================================================
   SpiceMonoFluent v1.0.0 | Fluent Design System for Spotify | Nimai-HK
   Pairs with theme.js v1.0.0 | Spotify 1.3.14 | Spicetify 2.47.0
   Dark & Light[Exp] Modes + Native Mica and Fallback, mimics WinUI 3 Design.
   Performance: Isolated Artist & Playlist Banners | Low-RAM Compositing, GPU render priority.
   Based on Lucid by Sachu, Fluent by Williamckha, Mica by AliCool & Scannables/NPV Ambience by OhItsTom
   ========================================================================== */

/* 1. Dark Mode Tokens (Default) */
:root,
html,
html.fluent-mono {
  color-scheme: dark !important;

  --fds-accent-default: #ffffff;
  --fds-accent-rgb: 255, 255, 255;
  --fds-accent-secondary: rgba(255, 255, 255, 0.9);
  --fds-accent-tertiary: rgba(255, 255, 255, 0.78);
  --fds-text-on-accent-primary: #141414;
  --fds-text-on-accent-secondary: rgba(0, 0, 0, 0.55);

  --fds-action-play-bg: #ffffff;
  --fds-action-play-bg-hover: rgba(255, 255, 255, 0.9);
  --fds-action-play-fg: #141414;

  --fds-text-primary: #ffffff;
  --fds-text-primary-rgb: 255, 255, 255;
  --fds-text-secondary: rgba(255, 255, 255, 0.68);
  --fds-text-tertiary: rgba(255, 255, 255, 0.5);

  --fds-shell-tint: transparent;
  --fds-layer-background-default: rgba(40, 40, 40, 0.44);
  --fds-card-background-default: rgba(223, 223, 223, 0.070);
  --fds-card-background-secondary: rgba(223, 223, 223, 0.048);
  --fds-card-background-hover: rgba(223, 223, 223, 0.136);
  --fds-card-background-press: rgba(223, 223, 223, 0.056);
  --fds-footer-tint: rgba(20, 20, 20, 0.83);
  --fds-bottom-fade-color: rgba(20, 20, 20, 0.52);
  --fds-acrylic-background-default: rgba(48, 48, 48, 0.96);
  --fds-sticky-header-bg: rgba(36, 36, 36, 0.94);
  --fds-tooltip-bg: rgba(44, 44, 44, 0.97);
  --fds-dropdown-bg: #303030;
  --fds-dropdown-menu-bg: #2e2e2e;
  --fds-dropdown-hover-bg: rgba(255, 255, 255, 0.1);
  --fds-dropdown-selected-bg: rgba(255, 255, 255, 0.16);

  --fds-control-fill-default: rgba(255, 255, 255, 0.055);
  --fds-control-fill-secondary: rgba(255, 255, 255, 0.085);
  --fds-control-fill-tertiary: rgba(255, 255, 255, 0.03);
  --fds-control-fill-input-active: rgba(24, 24, 24, 0.86);
  --fds-control-alt-fill-secondary: rgba(0, 0, 0, 0.18);
  --fds-subtle-fill-secondary: rgba(255, 255, 255, 0.065);
  --fds-subtle-fill-tertiary: rgba(255, 255, 255, 0.04);

  --fds-layer-stroke-default: rgba(0, 0, 0, 0.48);
  --fds-card-stroke-default: rgba(255, 255, 255, 0.042);
  --fds-card-stroke-hover: rgba(255, 255, 255, 0.085);
  --fds-divider-stroke-default: rgba(255, 255, 255, 0.052);
  --fds-control-stroke-default: rgba(255, 255, 255, 0.05);
  --fds-control-stroke-secondary: rgba(255, 255, 255, 0.08);
  --fds-control-strong-stroke-default: rgba(255, 255, 255, 0.22);
  --fds-surface-stroke-default: rgba(255, 255, 255, 0.095);
  --fds-focus-stroke-outer: rgba(255, 255, 255, 0);
  --fds-focus-stroke-inner: rgba(0, 0, 0, 0.7);

  --fds-slider-track: rgba(255, 255, 255, 0.2);
  --fds-slider-knob: #454545;
  --fds-scrollbar-thumb: rgba(255, 255, 255, 0.22);
  --fds-scrollbar-hover: rgba(255, 255, 255, 0.4);
  --fds-scrollbar-active: rgba(255, 255, 255, 0.56);

  --fds-play-center: #242424;
  --fds-play-center-hover: #2d2d2d;
  --fds-play-ring: linear-gradient(135deg, rgba(255, 255, 255, 0.82) 0%, #989898 18%, #585858 54%, #262626 100%);
  --fds-play-ring-hover: linear-gradient(135deg, #ffffff 0%, #b0b0b0 22%, #6c6c6c 58%, #343434 100%);
  --fds-play-icon: #ffffff;

  --fds-control-corner-radius: 4px;
  --fds-card-corner-radius: 6px;
  --fds-overlay-corner-radius: 8px;
  --fds-card-shadow: none;
  --fds-card-shadow-hover: none;
  --fds-play-btn-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
  --fds-npb-play-shadow: 0 2px 8px rgba(0, 0, 0, 0.42);
  --fds-knob-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
  --fds-flyout-shadow: 0 8px 20px rgba(0, 0, 0, 0.48);
  --fds-dialog-shadow: 0 24px 56px rgba(0, 0, 0, 0.58);

  --fds-motion-fast: 83ms;
  --fds-motion-normal: 167ms;
  --fds-motion-decel: cubic-bezier(0.1, 0.9, 0.2, 1);
  --fds-motion-entrance: cubic-bezier(0, 0, 0, 1);

  --window-control-height: 50px;
  --global-nav-height: 50px;
  --fluent-header-btn: calc(var(--window-control-height, 50px) - 10px);
  --fluent-rail-width: 80px;
  --home-card-gap: 12px;
  --player-height: 74px;
  --npb-height: 74px;
  --player-padding-bottom: 4px;
  --slider-height: 6px;
  --player-image-radius: 6px;
  --player-padding-x: 14px;

  --fds-font-family-text: "Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif;
  --fds-font-family-display: "Segoe UI Variable Display", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif;
  --fds-font-family-icons: "Segoe Fluent Icons", "Segoe MDL2 Assets", sans-serif;
  --encore-body-font-stack: var(--fds-font-family-text);
  --encore-title-font-stack: var(--fds-font-family-display);
  --encore-border-radius-rounded: var(--fds-control-corner-radius);

  --spice-text: var(--fds-text-primary);
  --spice-subtext: var(--fds-text-secondary);
  --spice-main: transparent;
  --spice-main-elevated: var(--fds-layer-background-default);
  --spice-sidebar: transparent;
  --spice-player: transparent;
  --spice-card: var(--fds-card-background-default);
  --spice-highlight: var(--fds-card-background-hover);
  --spice-highlight-elevated: var(--fds-control-fill-secondary);
  --spice-shadow: rgba(0, 0, 0, 0.45);
  --spice-selected-row: var(--fds-text-primary);
  --spice-button: var(--fds-accent-default);
  --spice-button-active: var(--fds-accent-secondary);
  --spice-button-disabled: rgba(255, 255, 255, 0.14);
  --spice-tab-active: var(--fds-subtle-fill-secondary);
  --spice-notification: var(--fds-acrylic-background-default);
  --spice-notification-error: #ff99a4;
  --spice-misc: var(--fds-text-secondary);
  --spice-rgb-main: 36, 36, 36;
  --spice-rgb-text: 255, 255, 255;
  --spice-rgb-subtext: 175, 175, 175;
  --spice-rgb-selected-row: 255, 255, 255;
  --spice-rgb-button: 255, 255, 255;
  --spice-rgb-button-active: 230, 230, 230;
  --spice-rgb-shadow: 0, 0, 0;

  --lyrics-color-background: transparent !important;
  --lyrics-color-active: #ffffff !important;
  --lyrics-color-inactive: rgba(255, 255, 255, 0.48) !important;
  --lyrics-color-passed: rgba(255, 255, 255, 0.72) !important;
  --lyrics-color-messaging: rgba(255, 255, 255, 0.65) !important;
}

/* Light Mode Tokens */
html[data-fluent-theme="light"] {
  color-scheme: light !important;

  --fds-accent-default: #484848;
  --fds-accent-rgb: 72, 72, 72;
  --fds-accent-secondary: #3a3a3a;
  --fds-accent-tertiary: #2e2e2e;
  --fds-text-on-accent-primary: #ffffff;
  --fds-text-on-accent-secondary: rgba(255, 255, 255, 0.8);

  --fds-action-play-bg: #4a4a4a;
  --fds-action-play-bg-hover: #3a3a3a;
  --fds-action-play-fg: #ffffff;

  --fds-text-primary: #1a1a1a;
  --fds-text-primary-rgb: 26, 26, 26;
  --fds-text-secondary: rgba(0, 0, 0, 0.62);
  --fds-text-tertiary: rgba(0, 0, 0, 0.46);

  --fds-shell-tint: transparent;
  --fds-layer-background-default: rgba(255, 255, 255, 0.56);
  --fds-card-background-default: rgba(255, 255, 255, 0.82);
  --fds-card-background-secondary: rgba(255, 255, 255, 0.66);
  --fds-card-background-hover: rgba(255, 255, 255, 0.96);
  --fds-card-background-press: rgba(242, 242, 242, 0.86);
  --fds-footer-tint: rgba(255, 255, 255, 0.62);
  --fds-bottom-fade-color: rgba(240, 240, 240, 0.52);
  --fds-acrylic-background-default: rgba(252, 252, 252, 0.97);
  --fds-sticky-header-bg: rgba(246, 246, 246, 0.95);
  --fds-tooltip-bg: rgba(252, 252, 252, 0.98);
  --fds-dropdown-bg: rgba(255, 255, 255, 0.9);
  --fds-dropdown-menu-bg: #fafafa;
  --fds-dropdown-hover-bg: rgba(0, 0, 0, 0.06);
  --fds-dropdown-selected-bg: rgba(0, 0, 0, 0.1);

  --fds-control-fill-default: rgba(255, 255, 255, 0.82);
  --fds-control-fill-secondary: rgba(255, 255, 255, 0.95);
  --fds-control-fill-tertiary: rgba(0, 0, 0, 0.035);
  --fds-control-fill-input-active: rgba(255, 255, 255, 0.99);
  --fds-control-alt-fill-secondary: rgba(0, 0, 0, 0.065);
  --fds-subtle-fill-secondary: rgba(0, 0, 0, 0.055);
  --fds-subtle-fill-tertiary: rgba(0, 0, 0, 0.035);

  --fds-layer-stroke-default: rgba(0, 0, 0, 0.16);
  --fds-card-stroke-default: rgba(0, 0, 0, 0.12);
  --fds-card-stroke-hover: rgba(0, 0, 0, 0.2);
  --fds-divider-stroke-default: rgba(0, 0, 0, 0.12);
  --fds-control-stroke-default: rgba(0, 0, 0, 0.13);
  --fds-control-stroke-secondary: rgba(0, 0, 0, 0.2);
  --fds-control-strong-stroke-default: rgba(0, 0, 0, 0.42);
  --fds-surface-stroke-default: rgba(0, 0, 0, 0.17);
  --fds-focus-stroke-outer: #3a3a3a;
  --fds-focus-stroke-inner: rgba(255, 255, 255, 0.9);

  --fds-slider-track: rgba(0, 0, 0, 0.18);
  --fds-slider-knob: #ffffff;
  --fds-scrollbar-thumb: rgba(0, 0, 0, 0.24);
  --fds-scrollbar-hover: rgba(0, 0, 0, 0.42);
  --fds-scrollbar-active: rgba(0, 0, 0, 0.56);

  --fds-play-center: #f4f4f4;
  --fds-play-center-hover: #ffffff;
  --fds-play-ring: linear-gradient(135deg, #424242 0%, #767676 36%, #a8a8a8 72%, #d6d6d6 100%);
  --fds-play-ring-hover: linear-gradient(135deg, #2e2e2e 0%, #606060 40%, #949494 76%, #c6c6c6 100%);
  --fds-play-icon: #2c2c2c;

  --fds-card-shadow: 0 1px 3px rgba(120, 120, 120, 0.14);
  --fds-card-shadow-hover: 0 3px 8px rgba(115, 115, 115, 0.22);
  --fds-play-btn-shadow: 0 2px 6px rgba(115, 115, 115, 0.26);
  --fds-npb-play-shadow: 0 1px 5px rgba(115, 115, 115, 0.24);
  --fds-knob-shadow: 0 1px 4px rgba(110, 110, 110, 0.3);
  --fds-flyout-shadow: 0 6px 16px rgba(118, 118, 118, 0.22), 0 1px 4px rgba(118, 118, 118, 0.12);
  --fds-dialog-shadow: 0 14px 32px rgba(112, 112, 112, 0.26), 0 2px 8px rgba(112, 112, 112, 0.12);

  --spice-shadow: rgba(120, 120, 120, 0.22);
  --spice-button-disabled: rgba(0, 0, 0, 0.12);
  --spice-notification-error: #c42b1c;
  --spice-rgb-main: 246, 246, 246;
  --spice-rgb-text: 26, 26, 26;
  --spice-rgb-subtext: 96, 96, 96;
  --spice-rgb-selected-row: 26, 26, 26;
  --spice-rgb-button: 72, 72, 72;
  --spice-rgb-button-active: 58, 58, 58;
  --spice-rgb-shadow: 120, 120, 120;

  --lyrics-color-active: #141414 !important;
  --lyrics-color-inactive: rgba(0, 0, 0, 0.38) !important;
  --lyrics-color-passed: rgba(0, 0, 0, 0.64) !important;
  --lyrics-color-messaging: rgba(0, 0, 0, 0.56) !important;
}

/* Solid Background Mode (Right-click Theme Toggle -> Solid background) */
html[data-fluent-mica="false"] {
  --fds-shell-tint: #202020;
  --fds-layer-background-default: #272727;
  --fds-footer-tint: #1c1c1c;
  --fds-bottom-fade-color: rgba(28, 28, 28, 0.72);
}
html[data-fluent-theme="light"][data-fluent-mica="false"] {
  --fds-shell-tint: #f0f0f0;
  --fds-layer-background-default: #f6f6f6;
  --fds-card-background-default: rgba(255, 255, 255, 0.9);
  --fds-card-background-secondary: rgba(255, 255, 255, 0.76);
  --fds-card-background-hover: #ffffff;
  --fds-footer-tint: #ebebeb;
  --fds-bottom-fade-color: rgba(235, 235, 235, 0.82);
}
.encore-dark-theme,
.encore-dark-theme .encore-base-set,
.encore-dark-theme .encore-over-media-set,
.encore-dark-theme .encore-layout-themes {
  --background-base: transparent;
  --background-highlight: var(--fds-card-background-hover);
  --background-press: var(--fds-card-background-press);
  --background-elevated-base: var(--fds-acrylic-background-default);
  --background-elevated-highlight: var(--fds-control-fill-secondary);
  --background-elevated-press: var(--fds-control-fill-tertiary);
  --background-tinted-base: var(--fds-control-fill-default);
  --background-tinted-highlight: var(--fds-control-fill-secondary);
  --background-tinted-press: var(--fds-control-fill-tertiary);
  --text-base: var(--fds-text-primary);
  --text-subdued: var(--fds-text-secondary);
  --text-bright-accent: var(--fds-accent-default);
  --text-positive: var(--fds-accent-default);
  --text-negative: var(--spice-notification-error);
  --essential-base: var(--fds-text-primary);
  --essential-subdued: var(--fds-text-tertiary);
  --essential-bright-accent: var(--fds-accent-default);
  --essential-positive: var(--fds-accent-default);
  --decorative-base: var(--fds-text-primary);
  --decorative-subdued: var(--fds-divider-stroke-default);
}

.encore-dark-theme .encore-bright-accent-set,
.encore-dark-theme .encore-inverted-light-set,
.encore-dark-theme .encore-inverted-dark-set {
  --background-base: var(--fds-accent-default);
  --background-highlight: var(--fds-accent-secondary);
  --background-press: var(--fds-accent-tertiary);
  --background-tinted-base: var(--fds-accent-default);
  --background-tinted-highlight: var(--fds-accent-secondary);
  --background-tinted-press: var(--fds-accent-tertiary);
  --text-base: var(--fds-text-on-accent-primary);
  --text-subdued: var(--fds-text-on-accent-secondary);
  --text-bright-accent: var(--fds-text-on-accent-primary);
  --essential-base: var(--fds-text-on-accent-primary);
  --essential-bright-accent: var(--fds-text-on-accent-primary);
  --essential-positive: var(--fds-text-on-accent-primary);
  --decorative-base: var(--fds-text-on-accent-primary);
}

/* 2. WinUI 3 Flicker-Free Directional Compositor Motion (No will-change Bloat) */
@keyframes fluentMenuOpen {
  from { opacity: 0; transform: translate3d(0, -6px, 0) scaleY(0.94); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentSubmenuIn {
  from { opacity: 0; transform: translate3d(-6px, 0, 0) scale(0.98); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentDialogIn {
  from { opacity: 0; transform: scale(1.03); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentTooltipIn {
  from { opacity: 0; transform: translate3d(0, 3px, 0); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentPanelIn {
  from { opacity: 0.72; transform: translate3d(15px, 0, 0); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentPageEnter {
  from { opacity: 0.72; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentPageBack {
  from { opacity: 0.76; transform: translate3d(-14px, 0, 0); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentPageForward {
  from { opacity: 0.76; transform: translate3d(14px, 0, 0); }
  to { opacity: 1; transform: none; }
}
@keyframes fluentHomeEnter {
  from { opacity: 0.84; }
  to { opacity: 1; }
}
@keyframes fluentFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

html.fluent-custom-motion button[data-encore-id="buttonPrimary"],
html.fluent-custom-motion button[data-encore-id="buttonPrimary"] > span,
html.fluent-custom-motion button[data-encore-id="buttonSecondary"],
html.fluent-custom-motion button[data-encore-id="buttonTertiary"],
html.fluent-custom-motion button[data-encore-id="chip"] > span,
html.fluent-custom-motion .Root__main-view [data-testid="play-button"] > span {
  transition: transform var(--fds-motion-fast) var(--fds-motion-decel), opacity var(--fds-motion-fast) ease, background-color 100ms ease, border-color 100ms ease !important;
}

html.fluent-custom-motion .fluent-sidebar-nav-item,
html.fluent-custom-motion #global-nav-bar .main-globalNav-historyButtons button,
html.fluent-custom-motion #global-nav-bar .main-actionButtons-button,
html.fluent-custom-motion #fluent-app-title,
html.fluent-custom-motion .fluent-bg-menu-item,
html.fluent-custom-motion [data-encore-id="menuRow"],
html.fluent-custom-motion [data-tippy-root] [role="menuitem"],
html.fluent-custom-motion [data-tippy-root] [role="menuitemcheckbox"],
html.fluent-custom-motion .main-contextMenu-menuItemButton {
  transition: transform var(--fds-motion-fast) var(--fds-motion-decel), background-color 100ms ease, color 100ms ease !important;
}

html.fluent-custom-motion .fluent-sidebar-nav-item:active,
html.fluent-custom-motion #global-nav-bar button:active,
html.fluent-custom-motion .Root__now-playing-bar button:active,
html.fluent-custom-motion button[data-encore-id="buttonSecondary"]:active,
html.fluent-custom-motion button[data-encore-id="chip"]:active > span,
html.fluent-custom-motion .Root__main-view [data-testid="play-button"]:active > span {
  transform: scale(0.96) !important;
}

/* Commit-synced directional WinUI 3 page entrance */
/* Commit-synced directional WinUI 3 page entrance (including Home) */
html.fluent-page-motion #main-view[data-fluent-page-phase="in"] main > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"] main > div > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"] main [data-testid="home-page"] {
  animation: fluentPageEnter 240ms var(--fds-motion-entrance) both;
}
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="back"] main > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="back"] main > div > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="back"] main [data-testid="home-page"] {
  animation: fluentPageBack 227ms var(--fds-motion-entrance) both;
}
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="forward"] main > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="forward"] main > div > section,
html.fluent-page-motion #main-view[data-fluent-page-phase="in"][data-fluent-page-dir="forward"] main [data-testid="home-page"] {
  animation: fluentPageForward 227ms var(--fds-motion-entrance) both;
}

/* Right-sidebar pane switch glide (NPV <-> Queue <-> Listening activity) */
html.fluent-custom-motion .Root__right-sidebar[data-fluent-rs-enter="true"] #Desktop_PanelContainer_Id > *,
html.fluent-custom-motion .Root__right-sidebar[data-fluent-rs-enter="true"] [class*="main-nowPlayingView-mainContainer"] {
  animation: fluentPanelIn 187ms var(--fds-motion-entrance) both;
}

/* Suppress transitions while drag-resizing sidebars for instant 1:1 cursor tracking */
html[data-fluent-resizing="true"] *,
html[data-fluent-resizing="true"] *::before,
html[data-fluent-resizing="true"] *::after {
  transition: none !important;
}

@media (prefers-reduced-motion: reduce) {
  html.fluent-custom-motion *, html.fluent-custom-motion *::before, html.fluent-custom-motion *::after {
    animation-duration: 1ms !important;
    transition-duration: 1ms !important;
  }
}

/* 3. Native Windows 11 Mica Outer Frame & Viewport-Shift Lock */
html, body, #main, .Root, #Root, .Root__top-container {
  max-width: 100vw !important;
  overflow: hidden !important;
  overscroll-behavior: smooth !important;
}

html.no-bg-all,
html.no-bg-all body,
html.no-bg-all #main,
html.no-bg-all .Root,
html.no-bg-all #Root,
html.no-bg-all main,
html.no-bg-all #global-nav-bar,
html.no-bg-all .Root__globalNav,
html.no-bg-all #Desktop_LeftSidebar_Id,
html.no-bg-all .Root__nav-bar,
html.no-bg-all .main-navBar-mainNav,
html.no-bg-all .main-yourLibraryX-entryPoints,
html.no-bg-all .main-yourLibraryX-library,
html.no-bg-all .main-yourLibraryX-libraryContainer,
html.no-bg-all [data-testid="left-sidebar-footer"] {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
}

.Root__top-container {
  background: var(--fds-shell-tint) !important;
  width: 100vw !important;
  height: 100vh !important;
  padding: 0 !important;
  gap: 0 !important;
  color: var(--fds-text-primary) !important;
}

/* 4. Typography, Selective Segoe Fluent Icons, Scrollbar & Rounded Images */
body, button, input, select, textarea { font-family: var(--fds-font-family-text) !important; -webkit-font-smoothing: antialiased; }
h1, h2, h3, .encore-text-headline-large, .encore-text-title-large, .encore-text-title-medium { font-family: var(--fds-font-family-display) !important; letter-spacing: -0.012em; }
:focus-visible:not(input, textarea, select) { outline: 2px solid var(--fds-focus-stroke-outer) !important; outline-offset: 1px !important; box-shadow: 0 0 0 1px var(--fds-focus-stroke-inner) !important; }
input:focus, input:focus-visible, textarea:focus, textarea:focus-visible { outline: none !important; }

.fluent-glyph {
  font-family: var(--fds-font-family-icons) !important;
  font-style: normal !important; font-weight: 400 !important; line-height: 1 !important;
  display: inline-flex; align-items: center; justify-content: center;
  speak: none; user-select: none; -webkit-font-smoothing: antialiased;
}

/* Selective Native Segoe Fluent Icons (Topbar & Right Sidebar Header Only) */
[data-fluent-icon] { position: relative !important; }
[data-fluent-icon] svg { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }
[data-fluent-icon]::before {
  font-family: var(--fds-font-family-icons) !important;
  font-style: normal !important; font-weight: 400 !important; font-size: 16px; line-height: 1;
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  color: currentColor; pointer-events: none; -webkit-font-smoothing: antialiased;
}
[data-fluent-icon="back"]::before { content: "\E76B"; }
[data-fluent-icon="forward"]::before { content: "\E76C"; }
[data-fluent-icon="search"]::before { content: "\E721"; }
[data-fluent-icon="close"]::before { content: "\E711"; font-size: 14px; }
[data-fluent-icon="browse"]::before { content: "\E71D"; }
[data-fluent-icon="ringer"]::before { content: "\EA8F"; }
[data-fluent-icon="people"]::before { content: "\E716"; }
[data-fluent-icon="more"]::before { content: "\E712"; }

* { scrollbar-width: thin; scrollbar-color: var(--fds-scrollbar-thumb) transparent; }
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--fds-scrollbar-thumb); border-radius: 999px; border: 1px solid transparent; background-clip: padding-box; }
::-webkit-scrollbar-thumb:hover { background: var(--fds-scrollbar-hover); }
::-webkit-scrollbar-thumb:active { background: var(--fds-scrollbar-active); }
::-webkit-scrollbar-button, ::-webkit-scrollbar-corner { display: none !important; width: 0 !important; height: 0 !important; }
.os-scrollbar, .os-theme-spotify.os-scrollbar {
  --os-size: 6px; --os-padding-perpendicular: 2px; --os-handle-border-radius: 999px;
  --os-handle-bg: var(--fds-scrollbar-thumb); --os-handle-bg-hover: var(--fds-scrollbar-hover); --os-handle-bg-active: var(--fds-scrollbar-active);
}

.main-entityHeader-shadow, .x-categoryCard-image, .main-image-image, .main-cardImage-image, .main-cardImage-imageWrapper, .main-entityHeader-imagePlaceholder > div { border-radius: 6px; }
.cover-art-image, .view-homeShortcutsGrid-image, .view-homeShortcutsGrid-imageWrapper { border-radius: 6px !important; }
.main-trackList-rowImage { border-radius: 4px; }
.main-cardImage-circular, .main-entityHeader-imagePlaceholder, .main-entityHeader-circle, .main-avatar-avatar, .main-avatar-image { border-radius: 50% !important; }
img[alt="Liked Songs"], [data-testid="liked-songs-card"] img { border-radius: 20% !important; }
.page-cover-as-bg .main-entityHeader-imageContainer .main-image-image,
.page-cover-as-bg .main-entityHeader-imageContainerNew .main-image-image { border-radius: 0 !important; }

/* 5. Topbar (#global-nav-bar — 50px, Double-Click/Ctrl+Click Reload, Native Glyphs) */
#global-nav-bar, .Root__globalNav {
  height: var(--window-control-height, 50px) !important; min-height: var(--window-control-height, 50px) !important;
  padding: 0 16px !important; margin: 0 !important; align-items: center !important; box-sizing: border-box !important;
  opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; transform: none !important;
}
html[data-fluent-focused="false"] #fluent-app-title,
html[data-fluent-focused="false"] #global-nav-bar .main-globalNav-historyButtons button,
html[data-fluent-focused="false"] #global-nav-bar .main-actionButtons-button { opacity: 0.55; }

html.fluent-sidebar-nav-enabled #global-nav-bar [data-testid="home-button"],
html.fluent-sidebar-nav-enabled #global-nav-bar button[aria-label="Home"],
html.fluent-sidebar-nav-enabled #global-nav-bar .custom-navlinks-scrollable_container { display: none !important; }

#global-nav-bar .main-globalNav-historyButtonsContainer { width: auto !important; max-width: none !important; height: 100% !important; margin: 0 !important; padding: 0 14px 0 0 !important; display: flex !important; align-items: center !important; overflow: visible !important; }
#global-nav-bar .main-globalNav-historyButtonsWrapper { width: auto !important; height: 100% !important; margin: 0 !important; padding: 0 !important; display: flex !important; align-items: center !important; gap: 10px !important; }
#global-nav-bar .main-globalNav-historyButtonsSpacer { width: calc(var(--fluent-rail-width, 80px) - 16px) !important; min-width: calc(var(--fluent-rail-width, 80px) - 16px) !important; margin: 0 !important; flex-shrink: 0 !important; }

#fluent-app-title {
  display: inline-flex; align-items: center; gap: 10px;
  height: var(--fluent-header-btn, 40px); padding: 0 10px; margin: 0 18px 0 0;
  background-color: transparent; border: 1px solid transparent; border-radius: var(--fds-control-corner-radius);
  color: var(--fds-text-primary); font-size: 13px; font-weight: 500; line-height: 1;
  white-space: nowrap; user-select: none; pointer-events: auto; cursor: pointer; flex-shrink: 0; -webkit-app-region: no-drag;
}
#fluent-app-title:hover { background-color: var(--fds-subtle-fill-secondary); color: var(--fds-text-primary); }

#global-nav-bar .main-globalNav-historyButtons { height: 100% !important; display: inline-flex !important; align-items: center !important; gap: 6px !important; padding: 0 !important; }
#global-nav-bar .main-globalNav-searchSection, #global-nav-bar .main-globalNav-searchContainer, #global-nav-bar .main-globalNav-searchInputSection { height: 100% !important; padding: 0 !important; margin: 0 !important; display: flex !important; align-items: center !important; }

#global-nav-bar .main-globalNav-historyButtons button, #global-nav-bar .main-actionButtons-button {
  width: var(--fluent-header-btn, 40px) !important; min-width: var(--fluent-header-btn, 40px) !important;
  height: var(--fluent-header-btn, 40px) !important; min-height: var(--fluent-header-btn, 40px) !important;
  padding: 0 !important; margin: 0 !important; border-radius: var(--fds-control-corner-radius) !important;
  background-color: transparent !important; border: 1px solid transparent !important;
  color: var(--fds-text-secondary) !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; cursor: pointer; position: relative;
}
#global-nav-bar .main-globalNav-historyButtons button:hover, #global-nav-bar .main-actionButtons-button:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; transform: none !important; }
#global-nav-bar .main-globalNav-historyButtons svg, #global-nav-bar .main-actionButtons-button svg { width: 17px !important; height: 17px !important; }
#fluent-theme-toggle .fluent-glyph { font-size: 16px !important; }

/* Filled active states for Topbar Ringer (What's New) & People (Friend Activity) */
#global-nav-bar button[data-fluent-icon][data-fluent-icon-active="true"] { color: var(--fds-text-primary) !important; }
#global-nav-bar button[data-fluent-icon="ringer"][data-fluent-icon-active="true"]::before {
  content: ""; width: 16px; height: 16px; margin: auto; background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.25a6.75 6.75 0 0 0-6.75 6.75v3.55c0 .72-.22 1.43-.63 2.02L3.2 16.6A1.25 1.25 0 0 0 4.23 18.5h15.54a1.25 1.25 0 0 0 1.03-1.9l-1.42-2.03a3.5 3.5 0 0 1-.63-2.02V9A6.75 6.75 0 0 0 12 2.25ZM9.25 19.75a2.75 2.75 0 0 0 5.5 0h-5.5Z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.25a6.75 6.75 0 0 0-6.75 6.75v3.55c0 .72-.22 1.43-.63 2.02L3.2 16.6A1.25 1.25 0 0 0 4.23 18.5h15.54a1.25 1.25 0 0 0 1.03-1.9l-1.42-2.03a3.5 3.5 0 0 1-.63-2.02V9A6.75 6.75 0 0 0 12 2.25ZM9.25 19.75a2.75 2.75 0 0 0 5.5 0h-5.5Z'/%3E%3C/svg%3E") center / contain no-repeat;
}
#global-nav-bar button[data-fluent-icon="people"][data-fluent-icon-active="true"]::before {
  content: ""; width: 17px; height: 17px; margin: auto; background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='9' cy='7' r='4.25'/%3E%3Cpath d='M2.25 13.75A1.75 1.75 0 0 1 4 12h10a1.75 1.75 0 0 1 1.75 1.75v.5A6.75 6.75 0 0 1 9 21a6.75 6.75 0 0 1-6.75-6.75v-.5Z'/%3E%3Ccircle cx='17.75' cy='8.25' r='3.25'/%3E%3Cpath d='M16.5 12.25h4a1.75 1.75 0 0 1 1.75 1.75v.35a5.65 5.65 0 0 1-5.65 5.65h-.7a7.8 7.8 0 0 0 1.35-4.4v-1.6c0-.64-.26-1.23-.75-1.75Z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='9' cy='7' r='4.25'/%3E%3Cpath d='M2.25 13.75A1.75 1.75 0 0 1 4 12h10a1.75 1.75 0 0 1 1.75 1.75v.5A6.75 6.75 0 0 1 9 21a6.75 6.75 0 0 1-6.75-6.75v-.5Z'/%3E%3Ccircle cx='17.75' cy='8.25' r='3.25'/%3E%3Cpath d='M16.5 12.25h4a1.75 1.75 0 0 1 1.75 1.75v.35a5.65 5.65 0 0 1-5.65 5.65h-.7a7.8 7.8 0 0 0 1.35-4.4v-1.6c0-.64-.26-1.23-.75-1.75Z'/%3E%3C/svg%3E") center / contain no-repeat;
}

#global-nav-bar form[role="search"], #global-nav-bar form[role="search"] .main-globalNav-searchInputWrapper { height: 36px !important; min-height: 36px !important; background: transparent !important; border: none !important; box-shadow: none !important; }
#global-nav-bar form[role="search"] input.main-topBar-searchBar,
#global-nav-bar form[role="search"] input.x-searchInput-searchInputInput {
  height: 36px !important; min-height: 36px !important; padding: 0 76px 0 40px !important;
  border-radius: 6px !important; background-color: var(--fds-control-fill-default) !important;
  border: 1px solid var(--fds-control-stroke-default) !important; border-bottom: 1px solid var(--fds-control-strong-stroke-default) !important;
  box-shadow: none !important; color: var(--fds-text-primary) !important; font-size: 13.5px !important; line-height: 34px !important;
}
#global-nav-bar form[role="search"]:hover input.main-topBar-searchBar { background-color: var(--fds-control-fill-secondary) !important; }
#global-nav-bar form[role="search"]:focus-within input.main-topBar-searchBar { background-color: var(--fds-control-fill-input-active) !important; border-color: var(--fds-control-stroke-secondary) !important; border-bottom: 2px solid var(--fds-accent-default) !important; }
#global-nav-bar .main-globalNav-searchInputTextWrapper { top: 50% !important; bottom: auto !important; transform: translateY(-50%) !important; height: 36px !important; padding: 0 76px 0 40px !important; align-items: center !important; }
#global-nav-bar .main-globalNav-searchInputText { font-size: 13.5px !important; color: var(--fds-text-secondary) !important; }
#global-nav-bar form[role="search"] [class*="form-input-icon__icon--leading"] { top: 50% !important; bottom: auto !important; left: 5px !important; transform: translateY(-50%) !important; width: 28px !important; height: 28px !important; align-items: center !important; justify-content: center !important; }
#global-nav-bar form[role="search"] [class*="form-input-icon__icon--trailing"] { top: 50% !important; bottom: auto !important; right: 5px !important; transform: translateY(-50%) !important; height: 28px !important; align-items: center !important; gap: 2px !important; }
#global-nav-bar form[role="search"] .main-globalNav-browseButtonWrapper { padding: 0 0 0 6px !important; border-left: 1px solid var(--fds-divider-stroke-default) !important; height: 18px !important; display: inline-flex !important; align-items: center !important; }
#global-nav-bar form[role="search"] [class*="form-input-icon__icon--leading"] button,
#global-nav-bar form[role="search"] .main-globalNav-browseButtonWrapper button { width: 28px !important; height: 28px !important; padding: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; background: transparent !important; border: none !important; border-radius: var(--fds-control-corner-radius) !important; color: var(--fds-text-secondary) !important; }
#global-nav-bar form[role="search"] .x-searchInput-searchInputClearIcon { width: 28px !important; height: 28px !important; padding: 0 !important; align-items: center !important; justify-content: center !important; background: transparent !important; border: none !important; border-radius: var(--fds-control-corner-radius) !important; color: var(--fds-text-secondary) !important; }
#global-nav-bar form[role="search"] button:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; }

#global-nav-bar .main-globalNav-contentRight, #global-nav-bar .main-topBar-topbarContentRight, #global-nav-bar .main-actionButtons { height: 100% !important; margin: 0 !important; display: flex !important; align-items: center !important; }
#global-nav-bar .main-globalNav-contentRight { gap: 20px !important; padding: 0 0 0 12px !important; }
#global-nav-bar .main-topBar-topbarContentRight { gap: 8px !important; }
#global-nav-bar .main-actionButtons { gap: 6px !important; }

#global-nav-bar .main-userWidget-box, #global-nav-bar [data-testid="user-widget-link"] {
  width: var(--fluent-header-btn, 40px) !important; height: var(--fluent-header-btn, 40px) !important;
  min-width: var(--fluent-header-btn, 40px) !important; min-height: var(--fluent-header-btn, 40px) !important;
  padding: 0 !important; margin: 0 !important; border-radius: var(--fds-control-corner-radius) !important;
  background: transparent !important; border: 1px solid transparent !important;
  display: inline-flex !important; align-items: center !important; justify-content: center !important;
}
#global-nav-bar .main-userWidget-box:hover { background-color: var(--fds-subtle-fill-secondary) !important; }
#global-nav-bar .main-userWidget-box figure { width: 32px !important; height: 32px !important; min-width: 32px !important; min-height: 32px !important; margin: 0 !important; padding: 0 !important; border-radius: 50% !important; overflow: hidden !important; border: 1px solid var(--fds-card-stroke-default) !important; }
#global-nav-bar .main-userWidget-box figure img, #global-nav-bar .main-userWidget-box .main-avatar-avatar { width: 100% !important; height: 100% !important; border: none !important; border-radius: 50% !important; object-fit: cover !important; display: block !important; }

#global-nav-bar #search-dropdown > div, #global-nav-bar #search-suggestions-loading-dropdown > div {
  background-color: var(--fds-acrylic-background-default) !important;
  border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important;
  box-shadow: var(--fds-flyout-shadow) !important; overflow-x: hidden !important;
  transform-origin: top center;
  animation: fluentMenuOpen 150ms var(--fds-motion-entrance);
}

/* 6. Left Sidebar (80px Collapsed Rail — +3px Axis Shift & Expandable) */
#Desktop_LeftSidebar_Id, .Root__nav-bar {
  min-width: var(--fluent-rail-width, 80px) !important;
  border: none !important; border-radius: 0 !important;
  padding: 4px 6px 10px 6px !important; gap: 0 !important; box-sizing: border-box !important;
}
#fluent-sidebar-nav { display: flex; flex-direction: column; gap: 4px; padding: 2px 0 8px 0; margin: 0 0 8px 0; border-bottom: 1px solid var(--fds-divider-stroke-default); flex-shrink: 0; }

.fluent-sidebar-nav-item {
  position: relative; display: flex; align-items: center; width: 100%; height: 40px; padding: 0 12px; gap: 12px;
  background: transparent; border: 1px solid transparent; border-radius: var(--fds-card-corner-radius);
  color: var(--fds-text-secondary); cursor: pointer; box-sizing: border-box;
}
.fluent-sidebar-nav-item::before {
  content: ""; position: absolute; left: 0; top: 50%; width: 3px; height: 22px; border-radius: 999px;
  background-color: var(--fds-accent-default); transform-origin: center;
  transform: translateY(-50%) scaleY(0); opacity: 0;
  transition: transform 180ms var(--fds-motion-decel), opacity var(--fds-motion-fast) linear;
}
.fluent-sidebar-nav-item:hover { background-color: var(--fds-subtle-fill-secondary); color: var(--fds-text-primary); }
.fluent-sidebar-nav-item[data-fluent-active="true"] { background-color: var(--fds-card-background-hover); border-color: var(--fds-card-stroke-default); color: var(--fds-text-primary); box-shadow: var(--fds-card-shadow); }
.fluent-sidebar-nav-item[data-fluent-active="true"]::before { transform: translateY(-50%) scaleY(1); opacity: 1; }

.fluent-sidebar-nav-item .fluent-nav-icon { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; flex-shrink: 0; }
.fluent-sidebar-nav-item .fluent-nav-icon .fluent-glyph { font-size: 20px !important; }
.fluent-sidebar-nav-item .fluent-nav-icon svg { width: 23px; height: 23px; }
.fluent-sidebar-nav-item[data-fluent-nav-key="marketplace"][data-fluent-active="true"] .fluent-nav-icon svg.fluent-icon-filled { width: 24px; height: 24px; }
.fluent-sidebar-nav-item .fluent-nav-icon .fluent-icon-outline { display: inline-flex !important; }
.fluent-sidebar-nav-item .fluent-nav-icon .fluent-icon-filled { display: none !important; }
.fluent-sidebar-nav-item[data-fluent-active="true"] .fluent-nav-icon .fluent-icon-outline { display: none !important; }
.fluent-sidebar-nav-item[data-fluent-active="true"] .fluent-nav-icon .fluent-icon-filled { display: inline-flex !important; }
.fluent-sidebar-nav-item .fluent-nav-label { font-size: 13.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Collapsed rail (+3px axis shift via padding-left: 6px; no hard width lock so expanding always works) */
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id,
body[data-fluent-sidebar="collapsed"] .Root__nav-bar {
  padding: 4px 0 10px 0 !important;
  margin: 0 !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id ::-webkit-scrollbar { width: 0 !important; height: 0 !important; }
body[data-fluent-sidebar="collapsed"] #fluent-sidebar-nav {
  width: 100%; box-sizing: border-box; align-items: center;
  padding: 2px 0 8px 4px; margin: 0 0 8px 0;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id nav.main-navBar-mainNav {
  box-sizing: border-box !important;
  padding-left: 4px !important;
}
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item {
  width: 64px !important; max-width: 100%; margin: 0 auto;
  flex-direction: column; justify-content: center; align-items: center; gap: 4px; height: 58px; padding: 6px 2px;
}
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item::before { height: 26px; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item .fluent-nav-icon .fluent-glyph { font-size: 21px !important; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item .fluent-nav-icon svg { width: 25px; height: 25px; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item[data-fluent-nav-key="marketplace"][data-fluent-active="true"] .fluent-nav-icon svg.fluent-icon-filled { width: 26px; height: 26px; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item .fluent-nav-label { font-size: 9.5px; line-height: 1.1; text-align: center; width: 100%; max-width: 100%; padding: 0 2px; box-sizing: border-box; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item[data-fluent-active="true"] { gap: 0 !important; }
body[data-fluent-sidebar="collapsed"] .fluent-sidebar-nav-item[data-fluent-active="true"] .fluent-nav-label { display: none !important; }

#Desktop_LeftSidebar_Id nav.main-navBar-mainNav,
#Desktop_LeftSidebar_Id .main-yourLibraryX-entryPoints,
#Desktop_LeftSidebar_Id .main-yourLibraryX-libraryContainer { flex: 1 1 0 !important; min-height: 0 !important; display: flex !important; flex-direction: column !important; }

body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header,
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-headerContent { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 2px !important; width: 100% !important; min-width: 0 !important; padding: 2px 4px 6px 4px !important; box-sizing: border-box !important; overflow: hidden !important; }
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-collapseButtonWrapper { flex: 1 1 0 !important; min-width: 0 !important; overflow: hidden !important; margin: 0 !important; }
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-collapseButtonWrapper button { width: 100% !important; min-width: 0 !important; height: 32px !important; padding: 0 6px !important; justify-content: flex-start !important; gap: 8px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; border-radius: var(--fds-control-corner-radius) !important; }
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-headerContent > button,
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header > button,
body[data-fluent-sidebar="expanded"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header .main-yourLibraryX-iconOnly { flex: 0 0 28px !important; width: 28px !important; min-width: 28px !important; height: 28px !important; padding: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; border-radius: var(--fds-control-corner-radius) !important; }

/* Collapsed Library header: center all wrappers and icon buttons on the rail axis */
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-headerContent {
  width: 100% !important; display: flex !important; flex-direction: column !important;
  align-items: center !important; justify-content: center !important;
  gap: 4px !important; padding: 2px 0 8px 0 !important; margin: 0 !important;
  box-sizing: border-box !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header > div,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header > span,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-headerContent > div,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-headerContent > span,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-collapseButtonWrapper {
  width: 100% !important; display: flex !important; justify-content: center !important;
  align-items: center !important; margin: 0 !important; padding: 0 !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header button,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-collapseButtonWrapper button {
  width: 40px !important; min-width: 40px !important; max-width: 40px !important;
  height: 38px !important; min-height: 38px !important;
  padding: 0 !important; gap: 0 !important; margin: 0 auto !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  border-radius: var(--fds-control-corner-radius) !important;
  background: transparent !important; color: var(--fds-text-secondary) !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header button > span,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-header button svg {
  margin: 0 !important; padding: 0 !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
}
#Desktop_LeftSidebar_Id .main-yourLibraryX-header button:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; }

#Desktop_LeftSidebar_Id [role="listitem"], #Desktop_LeftSidebar_Id li.main-yourLibraryX-listItem {
  position: relative; background-color: var(--fds-card-background-default) !important; border: 1px solid var(--fds-card-stroke-default) !important;
  border-radius: var(--fds-card-corner-radius) !important; margin: 4px 2px !important; box-sizing: border-box !important; box-shadow: var(--fds-card-shadow);
}
#Desktop_LeftSidebar_Id [role="listitem"]::before, #Desktop_LeftSidebar_Id li.main-yourLibraryX-listItem::before {
  content: ""; position: absolute; left: 0; top: 50%; width: 3px; height: 20px; border-radius: 999px; background-color: var(--fds-accent-default);
  transform-origin: center; transform: translateY(-50%) scaleY(0); opacity: 0; z-index: 3;
  transition: transform 180ms var(--fds-motion-decel), opacity var(--fds-motion-fast) linear;
}
#Desktop_LeftSidebar_Id [role="listitem"]:hover, #Desktop_LeftSidebar_Id [role="listitem"][data-fluent-active="true"] { background-color: var(--fds-card-background-hover) !important; border-color: var(--fds-card-stroke-hover) !important; }
#Desktop_LeftSidebar_Id [role="listitem"][data-fluent-active="true"]::before { transform: translateY(-50%) scaleY(1); opacity: 1; }

/* Lock collapsed Library cards & artwork dead-center on the rail axis */
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-library,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-libraryContainer,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id .main-yourLibraryX-libraryRootlist,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-overlayscrollbars-viewport],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-overlayscrollbars-contents],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id ul,
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="list"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="grid"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="rowgroup"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="row"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="gridcell"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="presentation"] {
  padding-inline: 0 !important;
  margin-inline: 0 !important;
  box-sizing: border-box !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="row"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="gridcell"] {
  width: 100% !important;
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="listitem"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id li.main-yourLibraryX-listItem {
  left: 0 !important; right: 0 !important;
  width: 64px !important; max-width: 64px !important;
  padding: 0 !important; margin: 4px auto !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] {
  width: 64px !important;
  min-width: 64px !important;
  max-width: 64px !important;
  margin: 2px auto !important;
  padding: 8px !important;
  display: grid !important;
  grid-template-columns: 48px !important;
  justify-content: center !important;
  justify-items: center !important;
  align-items: center !important;
  gap: 0 !important;
  border-radius: var(--fds-card-corner-radius) !important;
  box-sizing: border-box !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [role="listitem"] [data-encore-id="listRow"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id li.main-yourLibraryX-listItem [data-encore-id="listRow"] {
  margin: 0 !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] > div:not([class*="on-click"]) {
  grid-column: 1 !important;
  grid-row: 1 !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] > div:has([data-encore-id="listRowTitle"]):not(:has(img, svg)),
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] [data-encore-id="listRowTitle"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] [data-encore-id="listRowSubtitle"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] [class*="list-row__trailing"],
body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id [data-encore-id="listRow"] [class*="list-row__content"] {
  display: none !important;
}

.LayoutResizer__resize-bar::after { background-color: transparent !important; width: 2px !important; border-radius: 999px; transition: background-color 120ms ease; }
.LayoutResizer__resize-bar:hover::after, .LayoutResizer__resize-bar--resizing::after { background-color: var(--fds-control-strong-stroke-default) !important; }

/* 7. Main View & Right Sidebar (NPV vs Panel Mode + Unclipped Resizer + Subtle Ambience) */
.Root__main-view {
  position: relative !important;
  background-color: var(--fds-layer-background-default) !important;
  border-top: 1px solid var(--fds-layer-stroke-default) !important;
  border-left: 1px solid var(--fds-layer-stroke-default) !important;
  border-right: none !important; border-bottom: none !important; box-shadow: none !important;
  border-radius: var(--fds-overlay-corner-radius) 0 0 0 !important;
  overflow: hidden !important; contain: layout style;
}

.Root__main-view::after,
.Root__right-sidebar[data-fluent-rs-open="true"]::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 6px;
  pointer-events: none; z-index: 9;
  background: linear-gradient(to bottom, transparent, var(--fds-bottom-fade-color));
}

.Root__right-sidebar-fauxMainViewEnd, .Root__right-sidebar-fauxMainViewEnd > * { display: none !important; }
/* Remove Spotify's ::after rounded-corner cutout mask inside the right sidebar - this was super annoying to fix.*/
.Root__right-sidebar aside#Desktop_PanelContainer_Id > div::after {
  content: none !important;
  display: none !important;
}
/* Keep outer right-sidebar overflow visible so the -8px left resize handle stays grabbable */
.Root__right-sidebar { position: relative !important; background: transparent !important; border: none !important; border-radius: 0 !important; box-shadow: none !important; overflow: visible !important; }
.Root__right-sidebar .Root__right-sidebar-peekContent { overflow: hidden !important; }
.Root__right-sidebar > .LayoutResizer__resize-bar { z-index: 12 !important; pointer-events: auto !important; }
.Root__right-sidebar[data-fluent-rs-open="true"] {
  background-color: var(--fds-layer-background-default) !important;
  border-top: 1px solid var(--fds-layer-stroke-default) !important;
  border-left: 1px solid var(--fds-layer-stroke-default) !important;
}

.Root__right-sidebar > div, .Root__right-sidebar > div > div, .Root__right-sidebar > div > div > div,
.Root__right-sidebar aside, .Root__right-sidebar aside > div, .Root__right-sidebar aside > div > div,
.Root__right-sidebar [class*="Root__right-sidebar"], .Root__right-sidebar [class*="nowPlayingView-container"],
.Root__right-sidebar [class*="nowPlayingView-mainContainer"], .Root__right-sidebar [class*="nowPlayingView-panel"],
.Root__right-sidebar [data-overlayscrollbars-initialize], .Root__right-sidebar [data-overlayscrollbars-viewport],
.Root__right-sidebar [data-testid="NPV_Panel_OpenDiv"], .Root__right-sidebar .NowPlayingView {
  background: transparent !important; background-color: transparent !important; border: none !important; border-radius: 0 !important; box-shadow: none !important;
}

/* 7A. Now Playing View (NPV Mode — Floating Translucent Header + Subtle 20px Ambience) */
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-mainContainer"] { grid-row: 1 / -1 !important; height: 100% !important; margin-top: 0 !important; padding-top: 0 !important; }
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-mainContainer"] > div,
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-mainContainer"] [data-overlayscrollbars-viewport],
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-panel"] > :first-child,
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="nowPlayingView-coverArt"] { margin-top: 0 !important; padding-top: 0 !important; }
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-panel"] { position: relative !important; isolation: isolate; padding: 54px 16px 24px 16px !important; margin-top: 0 !important; box-sizing: border-box !important; }

.Root__right-sidebar [class*="nowPlayingView-coverArtContainer"]::before { display: none; }
html.fluent-npv-ambience-enabled .Root__right-sidebar[data-fluent-rs-mode="npv"][data-fluent-ambience="true"] [class*="nowPlayingView-coverArtContainer"]::before {
  display: block; content: ""; position: absolute; top: 0; left: 0; right: 0;
  height: var(--npv-ambience-width, 280px); pointer-events: none; background-image: var(--npv-ambience-img);
  background-position: center; background-size: cover; background-repeat: no-repeat;
  z-index: -1; filter: blur(20px) saturate(1.55); opacity: var(--npv-ambience-opacity, 0);
  margin-top: 12px; transition: opacity 240ms ease;
}
html[data-fluent-theme="light"].fluent-npv-ambience-enabled .Root__right-sidebar[data-fluent-rs-mode="npv"][data-fluent-ambience="true"] [class*="nowPlayingView-coverArtContainer"]::before {
  filter: blur(22px) saturate(1.25) brightness(1.16); opacity: calc(var(--npv-ambience-opacity, 0) * 0.42);
}
.Root__right-sidebar [class*="nowPlayingView-gradient"] { background: none !important; }

.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-headerContainer"] {
  position: absolute !important; top: 0 !important; left: 0 !important; right: 0 !important;
  height: 48px !important; min-height: 48px !important; padding: 0 14px !important; z-index: 5 !important;
  background: transparent !important; border: none !important;
}
.Root__right-sidebar[data-fluent-rs-mode="npv"] [class*="main-nowPlayingView-headerContainer"]::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-color: var(--fds-sticky-header-bg); border-bottom: 1px solid var(--fds-divider-stroke-default);
  opacity: 0; transition: opacity var(--fds-motion-normal) var(--fds-motion-decel);
}
.Root__right-sidebar[data-fluent-rs-mode="npv"][data-fluent-rs-scrolled="true"] [class*="main-nowPlayingView-headerContainer"]::before { opacity: 1; }

/* 7B. Other Right-Sidebar Panes (Listening Activity, Queue / History, Add to Playlist) */
.Root__right-sidebar[data-fluent-rs-mode="panel"] [class*="main-nowPlayingView-headerContainer"] {
  position: relative !important; top: auto !important; left: auto !important; right: auto !important;
  height: auto !important; min-height: 48px !important; padding: 10px 14px !important; z-index: 5 !important;
  flex-shrink: 0 !important; box-sizing: border-box !important;
  background-color: transparent !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important;
}
.Root__right-sidebar[data-fluent-rs-mode="panel"][data-fluent-rs-scrolled="true"] [class*="main-nowPlayingView-headerContainer"] { background-color: var(--fds-sticky-header-bg) !important; }
.Root__right-sidebar[data-fluent-rs-mode="panel"] [class*="main-nowPlayingView-mainContainer"] { grid-row: auto !important; min-height: 0 !important; padding-top: 0 !important; margin-top: 0 !important; }
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[type="search"],
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[type="text"],
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[role="searchbox"] {
  background-color: var(--fds-control-fill-default) !important; border: 1px solid var(--fds-control-stroke-default) !important;
  border-bottom: 1px solid var(--fds-control-strong-stroke-default) !important; border-radius: 6px !important; color: var(--fds-text-primary) !important;
}
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[type="search"]:focus,
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[type="text"]:focus,
.Root__right-sidebar[data-fluent-rs-mode="panel"] input[role="searchbox"]:focus {
  background-color: var(--fds-control-fill-input-active) !important; border-bottom: 2px solid var(--fds-accent-default) !important;
}

.Root__right-sidebar .main-nowPlayingView-contextItemInfo { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; min-width: 0 !important; padding-inline: 2px !important; margin-top: 10px !important; overflow: hidden !important; }
.Root__right-sidebar .main-nowPlayingView-contextItemInfo > div:first-child { min-width: 0 !important; flex: 1 1 auto !important; overflow: hidden !important; }
.Root__right-sidebar .main-nowPlayingView-contextItemInfo::before { display: none !important; }

/* Unified Right Sidebar NPV Cards */
.Root__right-sidebar .main-nowPlayingView-section,
.Root__right-sidebar [class*="nowPlayingView-section"],
.Root__right-sidebar [class*="main-nowPlayingView-panel"] section,
.Root__right-sidebar [class*="main-nowPlayingView-panel"] [data-encore-id="card"] {
  --background-base: transparent !important; --background-elevated-base: transparent !important; --background-tinted-base: transparent !important;
  background-color: var(--fds-card-background-default) !important; background-image: none !important;
  border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important;
  box-shadow: var(--fds-card-shadow) !important; overflow: hidden !important;
}
.Root__right-sidebar .main-nowPlayingView-section:hover,
.Root__right-sidebar [class*="nowPlayingView-section"]:hover,
.Root__right-sidebar [class*="main-nowPlayingView-panel"] section:hover,
.Root__right-sidebar [class*="main-nowPlayingView-panel"] [data-encore-id="card"]:hover {
  background-color: var(--fds-card-background-hover) !important; border-color: var(--fds-card-stroke-hover) !important; box-shadow: var(--fds-card-shadow-hover) !important;
}
.Root__right-sidebar .main-nowPlayingView-section div:not([role="button"]),
.Root__right-sidebar [class*="nowPlayingView-section"] div:not([role="button"]),
.Root__right-sidebar [class*="main-nowPlayingView-panel"] section div:not([role="button"]),
.Root__right-sidebar .main-nowPlayingView-section header {
  background-color: transparent !important; background-image: none !important; border-color: transparent !important; box-shadow: none !important;
}
.Root__right-sidebar .main-nowPlayingView-section [role="listitem"] { border-radius: var(--fds-card-corner-radius) !important; }
.Root__right-sidebar .main-nowPlayingView-section [role="listitem"]:hover { background-color: var(--fds-subtle-fill-secondary) !important; }
.Root__right-sidebar button[data-encore-id="buttonSecondary"] { min-height: 30px !important; height: 30px !important; padding: 0 12px !important; font-size: 12.5px !important; border-radius: var(--fds-control-corner-radius) !important; }

[data-testid="overscroll-background"],
.playlist-playlist-actionBarBackground-background,
.main-actionBarBackground-background,
[class*="actionBarBackground-background"],
.main-entityHeader-backgroundColor,
.main-topBar-overlay { display: none !important; background: none !important; background-image: none !important; }

.playlist-playlist-playlistContent, .main-home-homeHeader { background: transparent !important; background-image: none !important; }
.hide-home-header .main-home-homeHeader { display: none !important; }
.Root__main-view .contentSpacing { padding-inline: 28px !important; }

/* Hide unwanted horizontal scrollbars in playlist, album & artist views */
.Root__main-view .main-view-container__scroll-node > [data-overlayscrollbars-viewport] {
  overflow-x: hidden !important;
}
.Root__main-view .main-view-container__scroll-node > [data-overlayscrollbars-viewport] > [data-overlayscrollbars-contents],
.Root__main-view [data-testid="playlist-page"],
.Root__main-view [data-testid="album-page"],
.Root__main-view [data-testid="artist-page"] {
  overflow-x: clip !important;
}
.Root__main-view .main-view-container__scroll-node > .os-scrollbar-horizontal,
.Root__main-view .main-actionBar-ActionBarContainer > .os-scrollbar-horizontal,
.Root__main-view [data-testid="playlist-page"] .os-scrollbar-horizontal,
.Root__main-view [data-testid="album-page"] .os-scrollbar-horizontal,
.Root__main-view [data-testid="artist-page"] .os-scrollbar-horizontal {
  display: none !important;
}

/* 8. Dynamic Scroll Headers (Reliable on Albums, Public Playlists, Artists) + Home & Marketplace */
[data-fluent-topbar-host="true"] { position: relative !important; padding-top: 52px !important; box-sizing: border-box !important; height: 100% !important; }
body[data-fluent-entity-page="true"] [data-fluent-topbar-host="true"],
body.at-disco [data-fluent-topbar-host="true"] { padding-top: 0 !important; }

body[data-fluent-route="marketplace"] .Root__main-view .main-view-container { position: relative !important; padding-top: 52px !important; box-sizing: border-box !important; height: 100% !important; }
body[data-fluent-route="marketplace"] .Root__main-view[data-fluent-topbar-host="true"] .main-view-container { padding-top: 0 !important; }

.Root__main-view header.main-topBar-container,
.Root__main-view [data-testid="topbar"] {
  position: absolute !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: auto !important;
  width: 100% !important; height: 52px !important; min-height: 52px !important; z-index: 10 !important;
  display: flex !important; align-items: center !important;
  background: transparent !important; border: none !important; border-radius: 0 !important; box-sizing: border-box !important;
}
.Root__main-view header.main-topBar-container::before,
.Root__main-view [data-testid="topbar"]::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-color: var(--fds-sticky-header-bg); border-bottom: 1px solid var(--fds-divider-stroke-default);
  opacity: 0; transition: opacity var(--fds-motion-normal) var(--fds-motion-decel);
}
.Root__main-view header.main-topBar-container[data-fluent-past-header="true"]::before,
.Root__main-view [data-testid="topbar"][data-fluent-past-header="true"]::before,
.Root__main-view[data-fluent-past-header="true"] header.main-topBar-container::before,
.Root__main-view[data-fluent-past-header="true"] [data-testid="topbar"]::before {
  opacity: 1 !important;
}
body[data-fluent-route="marketplace"] .Root__main-view header.main-topBar-container {
  background-color: var(--fds-sticky-header-bg) !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important;
}
html[data-fluent-switching="true"] .Root__main-view header.main-topBar-container::before,
html[data-fluent-switching="true"] .Root__main-view [data-testid="topbar"]::before,
html[data-fluent-switching="true"] .main-trackList-trackListHeader::before { transition: none !important; opacity: 0 !important; }

[data-fluent-topbar-host="true"] > .main-view-container__scroll-node,
[data-fluent-topbar-host="true"] > .main-view-container { position: relative !important; top: auto !important; inset: auto !important; height: 100% !important; min-height: 0 !important; }
.Root__main-view header.main-topBar-container .main-topBar-background,
.Root__main-view header.main-topBar-container .main-topBar-background::after { background: transparent !important; background-image: none !important; border: none !important; }

.Root__main-view header.main-topBar-container .main-entityHeader-topbarContent { opacity: 0 !important; transform: translateY(4px); pointer-events: none !important; transition: opacity var(--fds-motion-normal) var(--fds-motion-decel), transform var(--fds-motion-normal) var(--fds-motion-decel); }
.Root__main-view header.main-topBar-container[data-fluent-past-header="true"] .main-entityHeader-topbarContent,
.Root__main-view[data-fluent-past-header="true"] header.main-topBar-container .main-entityHeader-topbarContent,
.Root__main-view header.main-topBar-container .main-entityHeader-topbarContent.main-entityHeader-topbarContentFadeIn { opacity: 1 !important; transform: translateY(0) !important; pointer-events: auto !important; }

.Root__main-view .main-topBar-topbarContent .main-playButton-PlayButton,
.Root__main-view .main-topBar-topbarContent .main-playButton-PlayButton button,
.Root__main-view .main-topBar-topbarContent .main-playButton-PlayButton button > span { width: 34px !important; height: 34px !important; min-width: 34px !important; min-height: 34px !important; border-radius: var(--fds-card-corner-radius) !important; }
.Root__main-view .main-topBar-topbarContent .main-playButton-PlayButton svg { width: 15px !important; height: 15px !important; }

/* Home Fixed Filter Chips */
body[data-fluent-route="home"] .Root__main-view .main-view-container__scroll-node,
body[data-fluent-route="home"] .Root__main-view [data-overlayscrollbars-viewport] { height: 100% !important; overflow: hidden !important; }
body[data-fluent-route="home"] .Root__main-view .main-view-container__scroll-node > .os-scrollbar { display: none !important; }
body[data-fluent-route="home"] .Root__main-view main,
body[data-fluent-route="home"] .Root__main-view main > div { height: 100% !important; min-height: 0 !important; display: flex !important; flex-direction: column !important; overflow: hidden !important; }
.Root__main-view .main-home-filterChipsContainer { position: relative !important; top: auto !important; flex: 0 0 auto !important; width: 100% !important; min-height: 52px !important; padding: 6px 28px !important; display: flex !important; align-items: center !important; background: transparent !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important; box-sizing: border-box !important; z-index: 3 !important; }
.Root__main-view .main-home-filterChipsSection, .Root__main-view .main-home-filterChipsSection::after { display: none !important; }
.Root__main-view section[data-testid="home-page"] { flex: 1 1 0 !important; min-height: 0 !important; overflow-y: auto !important; overflow-x: hidden !important; padding: 16px 0 32px 0 !important; box-sizing: border-box !important; contain: layout style; }
.Root__main-view .main-home-content { padding-top: 0 !important; padding-bottom: 24px !important; gap: 24px !important; }

/* Marketplace */
body[data-fluent-route="marketplace"] .Root__main-view .main-view-container__scroll-node,
body[data-fluent-route="marketplace"] .Root__main-view [data-overlayscrollbars-viewport] { height: 100% !important; overflow: hidden !important; }
body[data-fluent-route="marketplace"] .Root__main-view .main-view-container__scroll-node > .os-scrollbar { display: none !important; }
body[data-fluent-route="marketplace"] .Root__main-view main { height: 100% !important; min-height: 0 !important; display: block !important; overflow: hidden !important; }
body[data-fluent-route="marketplace"] .Root__main-view main > section.contentSpacing { height: 100% !important; min-height: 0 !important; display: block !important; overflow-y: auto !important; overflow-x: hidden !important; padding: 0 28px 28px 28px !important; margin: 0 !important; box-sizing: border-box !important; }

.Root__main-view .marketplace-header {
  position: sticky !important; top: 0 !important; margin: 0 -28px 14px -28px !important; padding: 10px 28px !important;
  background-color: var(--fds-sticky-header-bg) !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important;
  display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 12px !important; z-index: 6 !important;
}
.Root__main-view .marketplace-header__left, .Root__main-view .marketplace-header__right { display: flex !important; align-items: center !important; gap: 10px !important; }
.Root__main-view .marketplace-header__label { font-size: 13px !important; font-weight: 500 !important; color: var(--fds-text-secondary) !important; white-space: nowrap !important; }
.Root__main-view .marketplace-content { display: block !important; height: auto !important; overflow: visible !important; margin: 0 !important; padding: 0 0 20px 0 !important; }
.Root__main-view .marketplace-card-type-heading { margin: 16px 0 10px 0 !important; font-size: 18px !important; font-weight: 600 !important; color: var(--fds-text-primary) !important; }
.Root__main-view .marketplace-footer { width: 100% !important; margin: 16px 0 0 0 !important; padding: 14px 0 4px 0 !important; border-top: 1px solid var(--fds-divider-stroke-default) !important; display: flex !important; justify-content: center !important; }
.Root__main-view .marketplace-footer button { margin-top: 0 !important; }

.Root__main-view .marketplace-tabBar ul { display: flex !important; align-items: center !important; gap: 6px !important; }
.Root__main-view .marketplace-tabBar a, .Root__main-view .marketplace-tabBar button, .Root__main-view .marketplace-tabBar-headerItemLink {
  background-color: transparent !important; border: 1px solid transparent !important; border-radius: var(--fds-control-corner-radius) !important;
  padding: 6px 14px !important; white-space: nowrap !important; color: var(--fds-text-secondary) !important;
  font-size: 13.5px !important; font-weight: 500 !important; text-decoration: none !important; cursor: pointer !important;
}
.Root__main-view .marketplace-tabBar a:hover, .Root__main-view .marketplace-tabBar button:hover, .Root__main-view .marketplace-tabBar-headerItemLink:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; }
.Root__main-view .marketplace-tabBar .marketplace-tabBar-active,
.Root__main-view .marketplace-tabBar li.marketplace-tabBar-active > a,
.Root__main-view .marketplace-tabBar li.marketplace-tabBar-active > button { background-color: var(--fds-accent-default) !important; border-color: var(--fds-accent-default) !important; color: var(--fds-text-on-accent-primary) !important; }
.Root__main-view .marketplace-tabBar .marketplace-tabBar-active * { color: var(--fds-text-on-accent-primary) !important; }
.Root__main-view .marketplace-tabBar a::after, .Root__main-view .marketplace-tabBar button::after { content: none !important; display: none !important; }

.marketplace-sortBox { position: relative !important; z-index: 25 !important; }
.marketplace-sortBox .Dropdown-control, .marketplace-sortBox > div > div:first-child { background-color: var(--fds-dropdown-bg) !important; color: var(--fds-text-primary) !important; border: 1px solid var(--fds-control-stroke-secondary) !important; border-radius: var(--fds-control-corner-radius) !important; }
.marketplace-sortBox .Dropdown-menu, .marketplace-sortBox [class*="menu"], .marketplace-sortBox [class*="Menu"], .marketplace-sortBox ul, .marketplace-sortBox [role="listbox"] {
  background-color: var(--fds-dropdown-menu-bg) !important; border: 1px solid var(--fds-surface-stroke-default) !important;
  border-radius: var(--fds-card-corner-radius) !important; box-shadow: var(--fds-flyout-shadow) !important; padding: 4px !important; color: var(--fds-text-primary) !important;
  transform-origin: top center; animation: fluentMenuOpen 150ms var(--fds-motion-entrance);
}
.marketplace-sortBox .Dropdown-option, .marketplace-sortBox li, .marketplace-sortBox [role="option"] { background-color: transparent !important; color: var(--fds-text-primary) !important; border-radius: var(--fds-control-corner-radius) !important; padding: 7px 10px !important; }
.marketplace-sortBox .Dropdown-option:hover, .marketplace-sortBox li:hover, .marketplace-sortBox [role="option"]:hover { background-color: var(--fds-dropdown-hover-bg) !important; color: var(--fds-text-primary) !important; }
.marketplace-sortBox .Dropdown-option.is-selected, .marketplace-sortBox [aria-selected="true"], .marketplace-sortBox .selected { background-color: var(--fds-dropdown-selected-bg) !important; color: var(--fds-text-primary) !important; font-weight: 500 !important; }

select, .marketplace-sortBox select, select.main-dropDown-dropDown { background-color: var(--fds-dropdown-bg) !important; color: var(--fds-text-primary) !important; border: 1px solid var(--fds-control-stroke-secondary) !important; border-radius: var(--fds-control-corner-radius) !important; padding: 5px 10px !important; }
select option, select optgroup { background-color: var(--fds-dropdown-menu-bg) !important; color: var(--fds-text-primary) !important; }
select option:checked, select option:hover { background-color: var(--fds-dropdown-selected-bg) !important; color: var(--fds-text-primary) !important; }
.Root__main-view .searchbar--bar__wrapper input { height: 34px !important; background-color: var(--fds-control-fill-default) !important; border: 1px solid var(--fds-control-stroke-default) !important; border-bottom: 1px solid var(--fds-control-strong-stroke-default) !important; border-radius: 6px !important; color: var(--fds-text-primary) !important; padding: 0 12px !important; }

/* 9. Entity Headers — Playlist, Album, Profile, Isolated Artist & Public Playlist Banners + Discography */
.page-cover-hidden .main-entityHeader-imageContainer, .page-cover-hidden .main-entityHeader-imageContainerNew { display: none !important; }
.page-cover-as-bg .main-entityHeader-container { position: relative !important; min-height: 248px !important; padding: 62px 0 22px 0 !important; box-sizing: border-box !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important; overflow: hidden !important; }
.page-cover-as-bg .main-entityHeader-container::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(16,16,16,0.16) 0%, rgba(16,16,16,0.58) 100%); pointer-events: none; z-index: 0; }
.page-cover-as-bg [data-testid="playlist-page"] .main-entityHeader-imageContainer,
.page-cover-as-bg [data-testid="album-page"] .main-entityHeader-imageContainer,
.page-cover-as-bg body[data-fluent-route="user"] .main-entityHeader-imageContainer,
.page-cover-as-bg .main-entityHeader-imageContainerNew { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; overflow: hidden; z-index: 0; pointer-events: none; }
.page-cover-as-bg [data-testid="playlist-page"] .main-entityHeader-image,
.page-cover-as-bg [data-testid="album-page"] .main-entityHeader-image,
.page-cover-as-bg .main-entityHeader-imageContainerNew .main-entityHeader-image,
.page-cover-as-bg [data-testid="user-image"] img { width: 100%; height: 100%; object-fit: cover; filter: blur(10px) brightness(0.74) saturate(1.1); transform: scale(1.06); opacity: 0.94; border-radius: 0 !important; }
.page-cover-as-bg .main-entityHeader-headerText { position: relative; z-index: 1; text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55); }
.page-cover-as-bg .main-entityHeader-title h1, .page-cover-hidden .main-entityHeader-title h1 { font-size: 2.4rem !important; font-weight: 600 !important; }

/* Remove ALL behind-page color/banner layers on Artist, Public Playlist & Album pages */
body[data-fluent-route="artist"] .Root__main-view .under-main-view,
body[data-fluent-route="artist"] .Root__main-view [data-testid="background-image"],
body[data-fluent-route="artist"] .Root__main-view [data-testid="background-image"] + div,
body[data-fluent-route="playlist"] .Root__main-view .under-main-view,
body[data-fluent-route="playlist"] .Root__main-view [data-testid="background-image"],
body[data-fluent-route="playlist"] .Root__main-view [data-testid="background-image"] + div,
body[data-fluent-route="album"] .Root__main-view .under-main-view,
body[data-fluent-route="album"] .Root__main-view [data-testid="background-image"],
body[data-fluent-route="album"] .Root__main-view [data-testid="background-image"] + div,
.Root__main-view [data-testid="overscroll-background"] {
  display: none !important; background: none !important; background-image: none !important;
}

/* Artist & Public Playlist Isolated Banner Headers — strictly docked inside [data-testid="entity-header"] */
[data-testid="artist-page"] [data-testid="entity-header"],
[data-testid="artist-page"] .main-entityHeader-container,
[data-testid="artist-page"] .main-entityHeader-withBackgroundImage,
[data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"],
[data-testid="playlist-page"] .main-entityHeader-container[data-fluent-playlist-banner="true"],
[data-testid="playlist-page"] .main-entityHeader-withBackgroundImage {
  position: relative !important; min-height: 290px !important; padding: 64px 0 24px 0 !important; box-sizing: border-box !important;
  background: transparent !important; background-color: transparent !important; background-image: none !important;
  border-bottom: 1px solid var(--fds-divider-stroke-default) !important; overflow: hidden !important;
}
[data-testid="artist-page"] [data-testid="entity-header"][data-fluent-artist-banner="true"]::before,
[data-testid="artist-page"] .main-entityHeader-container[data-fluent-artist-banner="true"]::before {
  content: ""; position: absolute; inset: 0; background-image: var(--fluent-entity-banner, var(--fluent-artist-banner));
  background-size: cover; background-position: center 20%; background-repeat: no-repeat; pointer-events: none; z-index: 0;
}
[data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"]::before,
[data-testid="playlist-page"] .main-entityHeader-container[data-fluent-playlist-banner="true"]::before {
  content: ""; position: absolute; inset: 0; background-image: var(--fluent-entity-banner);
  background-size: cover; background-position: center 25%; background-repeat: no-repeat; pointer-events: none; z-index: 0;
}
/* Avoid double-layering inline cover art over a docked public playlist banner */
[data-testid="playlist-page"] [data-fluent-playlist-banner="true"] .main-entityHeader-imageContainer,
[data-testid="playlist-page"] [data-fluent-playlist-banner="true"] .main-entityHeader-imageContainerNew {
  display: none !important;
}
[data-testid="artist-page"] [data-testid="entity-header"]::after,
[data-testid="artist-page"] .main-entityHeader-container::after,
[data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"]::after,
[data-testid="playlist-page"] .main-entityHeader-container[data-fluent-playlist-banner="true"]::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(16, 16, 16, 0.12) 0%, rgba(16, 16, 16, 0.34) 55%, rgba(16, 16, 16, 0.68) 100%) !important;
  pointer-events: none; z-index: 0;
}
[data-testid="artist-page"] [data-testid="entity-header"] > *,
[data-testid="artist-page"] .main-entityHeader-container > *,
[data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"] > *,
[data-testid="playlist-page"] .main-entityHeader-container[data-fluent-playlist-banner="true"] > * { position: relative; z-index: 1; }
[data-testid="artist-page"] [data-testid="entity-header"] + div,
[data-testid="artist-page"] .main-entityHeader-container + div,
[data-testid="playlist-page"] [data-testid="entity-header"] + div,
[data-testid="playlist-page"] .main-entityHeader-container + div {
  background: transparent !important; background-color: transparent !important; background-image: none !important; border-top: none !important;
}
[data-testid="artist-page"] .main-trackList-trackList { height: auto !important; max-height: none !important; overflow: visible !important; }
[data-testid="artist-page"] div.main-trackList-trackListRow { min-height: 56px !important; height: 56px !important; }
[data-testid="artist-page"] div.main-trackList-trackListRow img.main-trackList-rowImage { width: 40px !important; height: 40px !important; border-radius: var(--fds-card-corner-radius) !important; }

/* Artist Discography Page — Clean Opaque Sticky Header & Properly Offset Grid */
body.at-disco .Root__main-view header.main-topBar-container,
body[data-fluent-discography="true"] .Root__main-view header.main-topBar-container { display: none !important; }

body.at-disco .artist-artistDiscography-topBar,
body[data-fluent-discography="true"] .artist-artistDiscography-topBar {
  position: sticky !important; top: 0 !important; left: 0 !important; right: 0 !important; z-index: 8 !important;
  height: 56px !important; min-height: 56px !important; padding: 0 28px !important; margin: 0 !important;
  background-color: var(--fds-sticky-header-bg) !important;
  border-bottom: 1px solid var(--fds-divider-stroke-default) !important;
  box-shadow: none !important;
  display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important;
  box-sizing: border-box !important;
}
body.at-disco .artist-artistDiscography-topBar > :first-child { flex: 1 1 auto !important; min-width: 0 !important; }
body.at-disco .artist-artistDiscography-topBar .x-sortBox-sortDropdown,
body.at-disco .artist-artistDiscography-topBar button[role="combobox"] {
  background-color: var(--fds-control-fill-default) !important;
  border: 1px solid var(--fds-control-stroke-default) !important;
  border-radius: var(--fds-control-corner-radius) !important;
  color: var(--fds-text-primary) !important;
  height: 32px !important;
}
body.at-disco .artist-artistDiscography-topBar .x-sortBox-sortDropdown:hover,
body.at-disco .artist-artistDiscography-topBar button[role="combobox"]:hover {
  background-color: var(--fds-control-fill-secondary) !important;
  border-color: var(--fds-control-stroke-secondary) !important;
}
body.at-disco .artist-artistDiscography-cardGrid,
body[data-fluent-discography="true"] .artist-artistDiscography-cardGrid {
  margin: 20px 0 24px 0 !important;
  padding: 0 !important;
}

/* 10. What's New & Recents */
body[data-fluent-route="content-feed"] .Root__main-view main > section.contentSpacing,
body[data-fluent-route="recents"] .Root__main-view main > section.contentSpacing { width: 100% !important; max-width: 1120px !important; margin: 0 auto !important; padding: 20px 28px 36px 28px !important; box-sizing: border-box !important; }
body[data-fluent-route="content-feed"] .Root__main-view h1, body[data-fluent-route="recents"] .Root__main-view h1 { font-size: 28px !important; font-weight: 600 !important; }
body[data-fluent-route="content-feed"] ul[role="treegrid"] > div > div { position: relative !important; z-index: 0 !important; border: none !important; padding: 12px 16px !important; box-sizing: border-box !important; }
body[data-fluent-route="content-feed"] ul[role="treegrid"] > div > div::before { content: ""; position: absolute; inset: 4px 0; border-radius: var(--fds-overlay-corner-radius); background-color: var(--fds-card-background-default); border: 1px solid var(--fds-card-stroke-default); box-shadow: var(--fds-card-shadow); z-index: -1; }
body[data-fluent-route="content-feed"] ul[role="treegrid"] > div > div:hover::before { background-color: var(--fds-card-background-hover); border-color: var(--fds-card-stroke-hover); box-shadow: var(--fds-card-shadow-hover); }
body[data-fluent-route="recents"] .Root__main-view [role="grid"] { background-color: var(--fds-card-background-secondary) !important; border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important; overflow: hidden !important; }
body[data-fluent-route="recents"] .Root__main-view [role="grid"] [role="row"] { background: transparent !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important; }
body[data-fluent-route="recents"] .Root__main-view [role="grid"] [role="row"]:hover { background-color: var(--fds-subtle-fill-secondary) !important; }

/* 11. Lyrics / Cinema View */
body[data-fluent-cinema-open="true"] .Root__right-sidebar { display: none !important; }
.Root__cinema-view {
  grid-column: 1 / -1 !important; grid-row: 3 !important; position: relative !important;
  width: 100% !important; height: calc(100% - 8px) !important; margin-top: 8px !important; padding: 0 !important;
  border: none !important; border-top: 1px solid var(--fds-layer-stroke-default) !important;
  border-radius: var(--fds-overlay-corner-radius) var(--fds-overlay-corner-radius) 0 0 !important;
  box-shadow: none !important; background-color: var(--fds-layer-background-default) !important;
  overflow: hidden !important; z-index: 6 !important; animation: fluentFadeIn 150ms var(--fds-motion-entrance);
}
.Root__cinema-view > div, .Root__cinema-view [data-fluent-clear-bg="true"], .Root__cinema-view .lyrics-lyrics-background, .Root__cinema-view [class*="lyrics-lyrics"], .Root__cinema-view [style*="--lyrics-color-background"] { background: transparent !important; background-color: transparent !important; background-image: none !important; border: none !important; box-shadow: none !important; }
.Root__cinema-view header, .Root__cinema-view [role="banner"] { background: transparent !important; border-bottom: 1px solid var(--fds-divider-stroke-default) !important; opacity: 1 !important; visibility: visible !important; }
.Root__cinema-view [data-testid="fullscreen-lyric"], .Root__cinema-view [class*="lyrics-lyricsContent-lyric"], .Root__cinema-view .lyrics-lyricsContent-text { color: var(--lyrics-color-inactive) !important; }
.Root__cinema-view [class*="lyrics-lyricsContent-passed"], .Root__cinema-view .lyrics-lyricsContent-unsynced { color: var(--lyrics-color-passed) !important; }
.Root__cinema-view [class*="lyrics-lyricsContent-active"], .Root__cinema-view [data-testid="fullscreen-lyric"][aria-current="true"] { color: var(--lyrics-color-active) !important; }

/* 12. Cards, Shelf "Show all" Alignment, Shortcuts & Marketplace Button Fix */
.Root__main-view .main-home-content section { padding: 0 !important; background: transparent !important; border: none !important; }

/* Align section "Show all" links cleanly with shelf headings */
.Root__main-view .main-shelf-header,
.Root__main-view .main-shelf-topRow {
  align-items: flex-end !important;
}
.Root__main-view .main-shelf-seeAll,
.Root__main-view [data-testid="component-shelf"] > div:first-child a[href*="/section/"],
.Root__main-view [data-testid="component-shelf"] > div:first-child a[href*="/discography"],
.Root__main-view [data-testid="component-shelf"] > div:first-child a[href*="/related"],
.Root__main-view [data-testid="component-shelf"] > div:first-child > a {
  align-self: flex-end !important;
  margin-bottom: 5px !important;
  padding: 3px 8px !important;
  border-radius: var(--fds-control-corner-radius) !important;
  line-height: 1.25 !important;
  transition: background-color 100ms ease, color 100ms ease !important;
}
.Root__main-view .main-shelf-seeAll:hover,
.Root__main-view [data-testid="component-shelf"] > div:first-child > a:hover {
  background-color: var(--fds-subtle-fill-secondary) !important;
  text-decoration: none !important;
}

.view-homeShortcutsGrid-shortcuts { display: block !important; margin-bottom: 4px !important; }
.view-homeShortcutsGrid-grid { display: grid !important; grid-template-rows: none !important; grid-auto-rows: 56px !important; gap: 12px !important; }
.view-homeShortcutsGrid-shortcut { height: 56px !important; background-color: var(--fds-card-background-default) !important; border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-card-corner-radius) !important; box-shadow: var(--fds-card-shadow); overflow: hidden; contain: layout style; }
.view-homeShortcutsGrid-shortcut:hover { background-color: var(--fds-card-background-hover) !important; border-color: var(--fds-card-stroke-hover) !important; box-shadow: var(--fds-card-shadow-hover); }
.view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageHolder,
.view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageContainer,
.view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageWrapper { width: 56px !important; height: 56px !important; min-width: 56px !important; }
.view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-PlayButtonContainer { opacity: 0 !important; pointer-events: none; transition: opacity 120ms ease; }
.view-homeShortcutsGrid-shortcut:hover .view-homeShortcutsGrid-PlayButtonContainer,
.view-homeShortcutsGrid-shortcut:focus-within .view-homeShortcutsGrid-PlayButtonContainer { opacity: 1 !important; pointer-events: auto; }

.Root__main-view .search-searchCategory-contentArea { margin-inline: -28px !important; }
.Root__main-view .search-searchCategory-categoryGrid [role="grid"] { padding-inline: 28px !important; gap: var(--home-card-gap, 12px) !important; }
.main-shelf-shelfGrid, .main-gridContainer-gridContainer, .Root__main-view [data-testid="grid-container"] { --grid-gap: var(--home-card-gap, 12px) !important; --column-gap: var(--home-card-gap, 12px) !important; gap: var(--home-card-gap, 12px) !important; margin-inline: 0 !important; }

.main-card-card, .Root__main-view [data-encore-id="card"] { background-color: var(--fds-card-background-default) !important; border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important; box-shadow: var(--fds-card-shadow); padding: 12px !important; margin: 0 !important; box-sizing: border-box !important; contain: layout style; }
.main-card-card:hover, .Root__main-view [data-encore-id="card"]:hover { background-color: var(--fds-card-background-hover) !important; border-color: var(--fds-card-stroke-hover) !important; box-shadow: var(--fds-card-shadow-hover); }
.main-card-card .main-card-cardContainer, .main-card-card::after, [data-encore-id="card"]::after { background: transparent !important; border: none !important; box-shadow: none !important; }
[data-testid="artist-pick-with-background-container"] { border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important; }
.search-searchCategory-carouselButton { background-color: var(--fds-acrylic-background-default) !important; border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-control-corner-radius) !important; box-shadow: var(--fds-flyout-shadow) !important; color: var(--fds-text-primary) !important; }

body[data-fluent-route="marketplace"] .marketplace-content button,
body[data-fluent-route="marketplace"] .marketplace-footer button,
.marketplace-content .main-card-card button,
.marketplace-card--extension button,
.marketplace-card button,
.marketplace-install-button,
.marketplace-header-icon-button,
button.marketplace-button,
.marketplace-card__bottom-meta button {
  background-color: var(--fds-control-fill-default) !important; border: 1px solid var(--fds-control-stroke-secondary) !important;
  color: var(--fds-text-primary) !important; border-radius: var(--fds-card-corner-radius) !important; box-shadow: none !important;
}
body[data-fluent-route="marketplace"] .marketplace-content button *,
body[data-fluent-route="marketplace"] .marketplace-footer button *,
.marketplace-card button *, .marketplace-install-button * { color: var(--fds-text-primary) !important; }
body[data-fluent-route="marketplace"] .marketplace-content button:hover,
body[data-fluent-route="marketplace"] .marketplace-footer button:hover,
.marketplace-content .main-card-card button:hover, .marketplace-card button:hover,
.marketplace-install-button:hover, .marketplace-header-icon-button:hover, button.marketplace-button:hover {
  background-color: var(--fds-control-fill-secondary) !important; border-color: var(--fds-control-strong-stroke-default) !important; color: var(--fds-text-primary) !important;
}
.marketplace-content button svg, .marketplace-content button svg path:not([fill="none"]),
.marketplace-header-icon-button svg, .marketplace-header-icon-button svg path:not([fill="none"]) { fill: currentColor !important; color: currentColor !important; }

/* 13. Grouped TrackList (Zero-:has() Virtualized Rows + 36px Centered # Column) */
.main-actionBar-ActionBarRow { align-items: center !important; gap: 18px !important; }
.main-actionBar-ActionBarRow .main-playButton-PlayButton,
.main-actionBar-ActionBarRow .main-playButton-PlayButton button,
.main-actionBar-ActionBarRow .main-playButton-PlayButton button > span { width: 48px !important; height: 48px !important; min-width: 48px !important; min-height: 48px !important; border-radius: 10px !important; }
.main-actionBar-ActionBarRow .main-playButton-PlayButton svg { width: 20px !important; height: 20px !important; }
.main-actionBar-ActionBarRow button[class*="button-tertiary"] { min-width: 40px !important; height: 40px !important; padding: 0 8px !important; border-radius: var(--fds-card-corner-radius) !important; color: var(--fds-text-secondary) !important; }
.main-actionBar-ActionBarRow button[class*="button-tertiary"]:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; }

.main-trackList-trackList {
  background-color: var(--fds-card-background-secondary) !important;
  border: 1px solid var(--fds-card-stroke-default) !important;
  border-radius: var(--fds-overlay-corner-radius) !important;
  padding: 0 !important; overflow: visible !important;
}
.main-trackList-trackListHeader {
  position: sticky !important; top: 0 !important; z-index: 4 !important;
  background-color: var(--fds-card-background-secondary) !important;
  border-bottom: 1px solid var(--fds-divider-stroke-default) !important;
  border-radius: var(--fds-overlay-corner-radius) var(--fds-overlay-corner-radius) 0 0 !important;
  margin: 0 !important; padding: 0 !important; box-shadow: none !important;
}
body[data-fluent-route="playlist"] .main-trackList-trackListHeader,
body[data-fluent-route="album"] .main-trackList-trackListHeader,
body[data-fluent-route="user"] .main-trackList-trackListHeader { top: 52px !important; }

.main-trackList-trackListHeader[data-fluent-stuck="true"],
.main-trackList-trackListHeader.main-trackList-trackListHeaderStuck { background-color: transparent !important; border-bottom-color: transparent !important; border-radius: 0 !important; }
.main-trackList-trackListHeader::before {
  content: ""; position: absolute; top: 0; bottom: 0; left: -28px; right: -28px;
  background-color: var(--fds-sticky-header-bg); border-bottom: 1px solid var(--fds-divider-stroke-default);
  z-index: -1; pointer-events: none; opacity: 0; transition: opacity var(--fds-motion-normal) var(--fds-motion-decel);
}
.main-trackList-trackListHeader[data-fluent-stuck="true"]::before,
.main-trackList-trackListHeader.main-trackList-trackListHeaderStuck::before { opacity: 1; }
.main-trackList-trackListHeaderRow { color: var(--fds-text-tertiary) !important; font-size: 12px !important; font-weight: 500 !important; border-bottom: none !important; }

div.main-trackList-trackListRow,
[data-testid="tracklist-row"] {
  position: relative !important; background-color: transparent !important; border: none !important;
  border-bottom: 1px solid var(--fds-divider-stroke-default) !important; border-radius: 0 !important; margin: 0 !important; box-shadow: none !important;
}
div.main-trackList-trackListRow:hover, [data-testid="tracklist-row"]:hover { background-color: var(--fds-subtle-fill-secondary) !important; border-radius: 0 !important; }
div.main-trackList-trackListRow[aria-selected="true"], [data-testid="tracklist-row"][aria-selected="true"] { background-color: var(--fds-card-background-hover) !important; border-radius: 0 !important; box-shadow: none !important; }
div.main-trackList-trackListRow[aria-selected="true"]::before, [data-testid="tracklist-row"][aria-selected="true"]::before {
  content: ""; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
  width: 3px; height: 24px; border-radius: 999px; background-color: var(--fds-accent-default);
}
div.main-trackList-trackListRow .main-trackList-rowMainContentTitle { color: var(--fds-text-primary) !important; font-weight: 500 !important; font-size: 14px !important; }
div.main-trackList-trackListRow .main-trackList-rowMainContentSubTitle, div.main-trackList-trackListRow .main-trackList-rowSectionVariable,
div.main-trackList-trackListRow .main-trackList-duration, div.main-trackList-trackListRow .main-trackList-number { color: var(--fds-text-secondary) !important; font-size: 12.5px !important; }

/* Wider 36px, dead-center # numbering column (zero :has() overhead on virtualized scroll) */
.main-trackList-trackList.main-trackList-indexable[aria-colcount="2"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="2"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] 1fr !important;
}
.main-trackList-trackList.main-trackList-indexable[aria-colcount="3"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="3"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] minmax(120px, 4fr) [last] minmax(120px, 1fr) !important;
}
.main-trackList-trackList.main-trackList-indexable[aria-colcount="4"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="4"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] minmax(120px, 4fr) [var1] minmax(120px, 2fr) [last] minmax(120px, 1fr) !important;
}
.main-trackList-trackList.main-trackList-indexable[aria-colcount="5"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="5"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] minmax(120px, 4fr) [var1] minmax(120px, 2fr) [var2] minmax(120px, 2fr) [last] minmax(120px, 1fr) !important;
}
.main-trackList-trackList.main-trackList-indexable[aria-colcount="6"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="6"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] minmax(120px, 6fr) [var1] minmax(120px, 4fr) [var2] minmax(120px, 3fr) [var3] minmax(120px, 2fr) [last] minmax(120px, 1fr) !important;
}
.main-trackList-trackList.main-trackList-indexable[aria-colcount="7"] .main-trackList-trackListRowGrid,
[data-testid="artist-page"] .main-trackList-trackList[aria-colcount="7"] .main-trackList-trackListRowGrid {
  grid-template-columns: [index] 36px [first] minmax(120px, 6fr) [var1] minmax(120px, 3fr) [var2] minmax(120px, 3fr) [var3] minmax(120px, 2fr) [var4] minmax(120px, 2fr) [last] minmax(120px, 1fr) !important;
}

.main-trackList-trackList.main-trackList-indexable .main-trackList-trackListHeaderRow > :first-child,
[data-testid="artist-page"] .main-trackList-trackList .main-trackList-trackListHeaderRow > :first-child,
.main-trackList-rowSectionIndex {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  text-align: center !important;
}
.main-trackList-rowSectionIndex .main-trackList-rowMarker {
  position: relative !important;
  width: 100% !important;
  height: 100% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
.main-trackList-rowSectionIndex .main-trackList-number,
.main-trackList-rowSectionIndex .main-trackList-rowMarker > span,
.main-trackList-rowSectionIndex .main-trackList-rowMarker > button,
.main-trackList-rowSectionIndex .main-trackList-rowMarker > img {
  position: absolute !important;
  top: 50% !important;
  left: 50% !important;
  right: auto !important;
  bottom: auto !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  line-height: 1 !important;
  text-align: center !important;
  font-variant-numeric: tabular-nums !important;
}

/* 14. Now Playing Bar (74px | Native Icons | 56px Art-Only -> Album | 15px Left Pad to Match Rail) */
.Root__now-playing-bar {
  background-color: var(--fds-footer-tint) !important;
  border-top: 1px solid var(--fds-layer-stroke-default) !important;
  border-radius: 0 !important; margin: 0 !important; padding: 0 0 var(--player-padding-bottom, 4px) 0 !important;
  width: 100% !important; height: var(--player-height, 74px) !important; min-height: var(--player-height, 74px) !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  box-sizing: border-box !important; overflow: hidden !important; z-index: 8 !important;
  opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; transform: none !important;
}
.Root__now-playing-bar aside[data-testid="now-playing-bar"], .main-nowPlayingBar-container {
  background: transparent !important; border: none !important; box-shadow: none !important;
  height: 100% !important; width: 100% !important; padding: 0 !important; margin: 0 !important;
  display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: center !important; opacity: 1 !important; visibility: visible !important;
}
.main-nowPlayingBar-nowPlayingBar {
  background: transparent !important; border: none !important; box-shadow: none !important;
  height: 100% !important; width: 100% !important; padding: 0 12px 0 13px !important; margin: 0 !important;
  display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 14px !important; box-sizing: border-box !important;
}

.player-compact .Root__now-playing-bar { --cover-art-size: calc(var(--player-height, 74px) - 18px); }
.player-compact .Root__now-playing-bar .main-nowPlayingWidget-coverArt,
.player-compact .Root__now-playing-bar .cover-art,
.player-compact .Root__now-playing-bar .main-coverSlotCollapsed-container,
.player-compact .Root__now-playing-bar .cover-art-image { width: var(--cover-art-size) !important; height: var(--cover-art-size) !important; border-radius: var(--player-image-radius, 6px) !important; margin: 0 !important; cursor: pointer !important; }
.player-compact .Root__now-playing-bar .main-nowPlayingBar-left .cover-art-image { transition: transform var(--fds-motion-fast) var(--fds-motion-decel), filter var(--fds-motion-fast) ease; }
.player-compact .Root__now-playing-bar .main-nowPlayingBar-left:hover .cover-art-image { transform: scale(1.04); filter: brightness(1.06); }

.player-compact .Root__now-playing-bar .main-nowPlayingBar-left {
  flex: 0 0 var(--cover-art-size) !important; width: var(--cover-art-size) !important; min-width: var(--cover-art-size) !important; max-width: var(--cover-art-size) !important;
  height: var(--cover-art-size) !important; padding: 0 !important; margin: 0 6px 0 0 !important;
  display: flex !important; align-items: center !important; overflow: hidden !important; border-radius: var(--player-image-radius, 6px) !important; box-sizing: border-box !important;
}
.player-compact .Root__now-playing-bar [data-testid="now-playing-widget"],
.player-compact .Root__now-playing-bar .main-nowPlayingWidget-nowPlaying {
  display: flex !important; align-items: center !important; gap: 0 !important;
  width: var(--cover-art-size) !important; min-width: var(--cover-art-size) !important; max-width: var(--cover-art-size) !important;
  margin: 0 !important; padding: 0 !important; overflow: hidden !important;
}
.player-compact .Root__now-playing-bar .main-nowPlayingWidget-nowPlaying > :first-child { flex: 0 0 var(--cover-art-size) !important; width: var(--cover-art-size) !important; height: var(--cover-art-size) !important; margin: 0 !important; }
.player-compact .Root__now-playing-bar .main-nowPlayingWidget-trackInfo,
.player-compact .Root__now-playing-bar .main-trackInfo-container,
.player-compact .Root__now-playing-bar .main-trackInfo-name,
.player-compact .Root__now-playing-bar .main-trackInfo-artists,
.player-compact .Root__now-playing-bar [data-testid="context-item-info-title"],
.player-compact .Root__now-playing-bar [data-testid="context-item-info-subtitles"],
.player-compact .Root__now-playing-bar .main-nowPlayingBar-left [data-testid="add-button"],
.player-compact .Root__now-playing-bar .main-nowPlayingBar-left button:not([data-testid="cover-art-button"]):not([class*="expand"]),
.player-compact .Root__now-playing-bar [data-testid="now-playing-widget"] > :nth-child(n+2),
.player-compact .Root__now-playing-bar .main-nowPlayingWidget-nowPlaying > :nth-child(n+2) { display: none !important; }

.player-compact .Root__now-playing-bar .main-nowPlayingBar-center { flex: 1 1 auto !important; width: auto !important; max-width: none !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important; display: flex !important; align-items: center !important; }
.player-compact .Root__now-playing-bar .main-nowPlayingBar-center .player-controls { width: 100% !important; max-width: none !important; display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: flex-start !important; gap: 12px !important; margin: 0 !important; }
.player-compact .Root__now-playing-bar .player-controls__buttons { width: fit-content !important; margin: 0 !important; padding: 0 !important; gap: 4px !important; align-items: center !important; flex-shrink: 0 !important; }
.player-compact .Root__now-playing-bar .player-controls__left, .player-compact .Root__now-playing-bar .player-controls__right { gap: 4px !important; margin: 0 !important; padding: 0 !important; }

.Root__now-playing-bar .player-controls__buttons button:not([data-testid="control-button-playpause"]),
.Root__now-playing-bar .main-nowPlayingBar-extraControls button:not([data-testid="pip-toggle-button"]):not([data-testid="fullscreen-mode-button"]) {
  width: 34px !important; height: 34px !important; min-width: 34px !important; min-height: 34px !important; padding: 0 !important; margin: 0 !important;
  border-radius: var(--fds-control-corner-radius) !important; background-color: transparent !important; border: 1px solid transparent !important;
  color: var(--fds-text-secondary) !important; box-shadow: none !important; display: inline-flex !important; align-items: center !important; justify-content: center !important;
}
.Root__now-playing-bar .player-controls__buttons button:not([data-testid="control-button-playpause"]):hover,
.Root__now-playing-bar .main-nowPlayingBar-extraControls button:hover { background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important; transform: none !important; }

.Root__now-playing-bar .player-controls__buttons button:not([data-testid="control-button-playpause"]) > span,
.Root__now-playing-bar .player-controls__buttons button:not([data-testid="control-button-playpause"]):hover > span,
.Root__now-playing-bar [data-testid="control-button-repeat"] > span,
.Root__now-playing-bar [data-testid="control-button-repeat"]:hover > span,
.Root__now-playing-bar [data-testid="control-button-repeat"][aria-checked="true"] > span,
.Root__now-playing-bar [data-testid="control-button-repeat"][aria-checked="mixed"] > span,
.Root__now-playing-bar .main-nowPlayingBar-extraControls button > span {
  background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; color: inherit !important;
}

.Root__now-playing-bar [data-testid="control-button-playpause"] {
  width: 40px !important; height: 40px !important; min-width: 40px !important; min-height: 40px !important;
  padding: 0 !important; margin: 0 2px !important; border-radius: 50% !important; border: 3px solid transparent !important;
  background: linear-gradient(var(--fds-play-center), var(--fds-play-center)) padding-box, var(--fds-play-ring) border-box !important;
  color: var(--fds-play-icon) !important; box-shadow: var(--fds-npb-play-shadow) !important;
  display: inline-flex !important; align-items: center !important; justify-content: center !important;
  transition: transform var(--fds-motion-fast) var(--fds-motion-decel) !important;
}
.Root__now-playing-bar [data-testid="control-button-playpause"]:hover { background: linear-gradient(var(--fds-play-center-hover), var(--fds-play-center-hover)) padding-box, var(--fds-play-ring-hover) border-box !important; transform: scale(1.04) !important; }
.Root__now-playing-bar [data-testid="control-button-playpause"]:active { transform: scale(0.95) !important; }
.Root__now-playing-bar [data-testid="control-button-playpause"] > span { background: transparent !important; color: var(--fds-play-icon) !important; border: none !important; box-shadow: none !important; width: 100% !important; height: 100% !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }
.Root__now-playing-bar [data-testid="control-button-playpause"] svg { width: 16px !important; height: 16px !important; }
.Root__now-playing-bar [data-testid="control-button-playpause"] svg, .Root__now-playing-bar [data-testid="control-button-playpause"] svg path { fill: var(--fds-play-icon) !important; }

.Root__now-playing-bar .main-genericButton-buttonActive, .Root__now-playing-bar button[aria-checked="true"], .Root__now-playing-bar button[aria-checked="mixed"], .Root__now-playing-bar button[aria-pressed="true"] { color: var(--fds-accent-default) !important; }
.Root__now-playing-bar .main-genericButton-buttonActiveDot::after { background-color: var(--fds-accent-default) !important; }

.player-compact .Root__now-playing-bar .playback-bar { flex: 1 1 auto !important; width: 100% !important; max-width: none !important; min-width: 220px !important; gap: 8px !important; align-items: center !important; }
.player-compact .Root__now-playing-bar .playback-bar .playback-progressbar, .player-compact .Root__now-playing-bar .playback-bar .progress-bar { flex: 1 1 auto !important; width: 100% !important; max-width: none !important; }
.player-compact .Root__now-playing-bar .playback-bar__progress-time-elapsed, .player-compact .Root__now-playing-bar [data-testid="playback-duration"] { min-width: 34px !important; }

.player-compact .Root__now-playing-bar .main-nowPlayingBar-right { flex: 0 0 auto !important; width: auto !important; min-width: 0 !important; display: flex !important; align-items: center !important; justify-content: flex-end !important; }
.Root__now-playing-bar .main-nowPlayingBar-extraControls { display: flex !important; align-items: center !important; gap: 2px !important; }
.Root__now-playing-bar .main-nowPlayingBar-volumeBar, .Root__now-playing-bar [data-testid="volume-bar"] { display: flex !important; align-items: center !important; gap: 6px !important; min-width: 0 !important; width: auto !important; flex: 0 0 auto !important; }
.Root__now-playing-bar .volume-bar__slider-container, .Root__now-playing-bar [data-testid="volume-bar"] > div:not(.fluent-external-vol-pct),
.Root__now-playing-bar .main-nowPlayingBar-volumeBar .progress-bar, .Root__now-playing-bar [data-testid="volume-bar"] [data-testid="progress-bar"] { min-width: 96px !important; width: 96px !important; max-width: 96px !important; flex: 0 0 96px !important; }

.Root__now-playing-bar .progress-bar { --progress-bar-height: var(--slider-height, 6px) !important; --progress-bar-radius: 999px !important; --bg-color: var(--fds-slider-track) !important; --fg-color: var(--fds-accent-default) !important; --is-active-fg-color: var(--fds-accent-default) !important; }
.Root__now-playing-bar .progress-bar .x-progressBar-progressBarBg, .Root__now-playing-bar .progress-bar .x-progressBar-fillColor { height: var(--slider-height, 6px) !important; border-radius: 999px !important; }
.Root__now-playing-bar .progress-bar-slider, .Root__now-playing-bar .progress-bar__slider { width: 18px !important; height: 18px !important; background-color: var(--fds-slider-knob) !important; border: 1px solid var(--fds-control-stroke-secondary) !important; box-shadow: var(--fds-knob-shadow) !important; border-radius: 50% !important; display: flex !important; align-items: center !important; justify-content: center !important; }
.Root__now-playing-bar .progress-bar-slider::before, .Root__now-playing-bar .progress-bar__slider::before { content: ""; display: block; width: 9px; height: 9px; border-radius: 50%; background-color: var(--fds-accent-default); transition: transform var(--fds-motion-fast) var(--fds-motion-decel); }
.Root__now-playing-bar .progress-bar:hover .progress-bar-slider::before, .Root__now-playing-bar .progress-bar:hover .progress-bar__slider::before { transform: scale(1.2); }
.Root__now-playing-bar .progress-bar:active .progress-bar-slider::before, .Root__now-playing-bar .progress-bar:active .progress-bar__slider::before { transform: scale(0.85); }

#fluent-volume-percent, .Root__now-playing-bar .fluent-external-vol-pct { display: inline-block !important; min-width: 36px !important; margin-left: 8px !important; text-align: right !important; font-size: 12.5px !important; font-variant-numeric: tabular-nums !important; color: var(--fds-text-secondary) !important; flex-shrink: 0 !important; user-select: none; }
.main-connectBar-connectBar { background-color: var(--fds-sticky-header-bg) !important; color: var(--fds-text-primary) !important; border-top: 1px solid var(--fds-divider-stroke-default); font-weight: 500; }

/* 15. Single-Layer WinUI Menus, Background Flyout, Tooltips, Aligned Icons & Safe Modals */
#fluent-bg-menu {
  position: fixed;
  z-index: 99999;
  min-width: 196px;
  padding: 5px;
  background-color: var(--fds-acrylic-background-default);
  border: 1px solid var(--fds-surface-stroke-default);
  border-radius: var(--fds-overlay-corner-radius);
  box-shadow: var(--fds-flyout-shadow);
  color: var(--fds-text-primary);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transform-origin: top right;
  animation: fluentMenuOpen 150ms var(--fds-motion-entrance);
  user-select: none;
}
.fluent-bg-menu-heading {
  padding: 6px 10px 4px 10px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fds-text-secondary);
}
.fluent-bg-menu-item {
  width: 100%;
  min-height: 34px;
  padding: 6px 10px;
  border: none;
  border-radius: var(--fds-control-corner-radius);
  background: transparent;
  color: var(--fds-text-primary);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}
.fluent-bg-menu-item:hover { background-color: var(--fds-subtle-fill-secondary); }
.fluent-bg-menu-item:active { background-color: var(--fds-subtle-fill-tertiary); }
.fluent-bg-menu-icon { font-size: 15px; width: 16px; color: var(--fds-text-secondary); flex-shrink: 0; }
.fluent-bg-menu-item:hover .fluent-bg-menu-icon,
.fluent-bg-menu-item[aria-checked="true"] .fluent-bg-menu-icon { color: var(--fds-text-primary); }
.fluent-bg-menu-label { flex: 1 1 auto; white-space: nowrap; }
.fluent-bg-menu-check {
  font-size: 12px;
  width: 14px;
  color: var(--fds-accent-default);
  opacity: 0;
  flex-shrink: 0;
  transition: opacity var(--fds-motion-fast) ease;
}
.fluent-bg-menu-item[aria-checked="true"] .fluent-bg-menu-check { opacity: 1; }

#context-menu, [data-tippy-root] #context-menu, [data-tippy-root] > div, [data-tippy-root] > div > div, [data-tippy-root] > div > div > div,
[data-tippy-root] .tippy-box, [data-tippy-root] .tippy-content, [data-tippy-root] [data-encore-id="tooltip"], [data-tippy-root] [data-encore-id="popover"],
.main-contextMenu-subMenu, .main-contextMenu-subMenu > div {
  background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important;
}
[data-tippy-root] .tippy-arrow { display: none !important; }

[data-tippy-root] [data-encore-id="menu"],
[data-tippy-root] ul.main-contextMenu-menu:not(:has([data-encore-id="menu"])),
[data-tippy-root] [role="listbox"],
#context-menu > [data-encore-id="menu"] {
  background-color: var(--fds-acrylic-background-default) !important;
  border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important;
  padding: 5px !important; box-shadow: var(--fds-flyout-shadow) !important;
  width: max-content !important; min-width: 210px !important; max-width: min(320px, 90vw) !important;
  overflow-x: hidden !important; overflow-y: auto !important; box-sizing: border-box !important;
  transform-origin: top center;
  animation: fluentMenuOpen 150ms var(--fds-motion-entrance);
}
.main-contextMenu-subMenu > [data-encore-id="menu"],
.main-contextMenu-subMenu > ul.main-contextMenu-menu {
  background-color: var(--fds-acrylic-background-default) !important;
  border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-overlay-corner-radius) !important;
  padding: 5px !important; box-shadow: var(--fds-flyout-shadow) !important;
  width: max-content !important; min-width: 204px !important; max-width: min(320px, 90vw) !important;
  overflow-x: hidden !important; overflow-y: auto !important; box-sizing: border-box !important;
  transform-origin: top left;
  animation: fluentSubmenuIn 130ms var(--fds-motion-entrance);
}
[data-encore-id="menu"] > ul.main-contextMenu-menu,
[data-encore-id="menu"] > [role="menu"] { background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; min-width: 0 !important; width: 100% !important; }

[data-tippy-root] hr, [data-tippy-root] [role="separator"],
#context-menu hr, #context-menu [role="separator"] {
  border: none !important; border-top: 1px solid var(--fds-divider-stroke-default) !important;
  margin: 4px 6px !important; height: 0 !important;
}

/* Hide Profile menu "Your Updates" section & trailing divider */
[data-fluent-hidden-updates="true"] { display: none !important; }
[data-fluent-last-row="true"], [data-fluent-last-row="true"]::after { border-bottom: none !important; box-shadow: none !important; }

[data-tippy-root] [role="tooltip"] {
  display: inline-flex !important; align-items: center !important; gap: 8px !important;
  width: max-content !important; max-width: min(360px, 90vw) !important;
  background-color: var(--fds-tooltip-bg) !important; color: var(--fds-text-primary) !important;
  border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-card-corner-radius) !important;
  box-shadow: var(--fds-flyout-shadow) !important; padding: 6px 10px !important;
  font-size: 12px !important; line-height: 1.35 !important; box-sizing: border-box !important;
  animation: fluentTooltipIn 100ms var(--fds-motion-entrance);
}
[data-tippy-root] [role="tooltip"] * { background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; color: var(--fds-text-primary) !important; }
[data-tippy-root] [role="tooltip"] img { border-radius: 4px !important; flex-shrink: 0 !important; }

[data-encore-id="menuRow"],
[data-tippy-root] [role="menuitem"],
[data-tippy-root] [role="menuitemradio"],
[data-tippy-root] [role="menuitemcheckbox"],
[data-tippy-root] [role="option"],
[data-tippy-root] [role="menu"] .main-contextMenu-menuItemButton,
#context-menu [role="menuitem"],
#context-menu [role="menuitemradio"],
#context-menu [role="menuitemcheckbox"],
#context-menu .main-contextMenu-menuItemButton,
.main-contextMenu-menuItemButton {
  position: relative !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important;
  min-height: 36px !important; padding: 7px 12px !important; margin: 1px 0 !important; gap: 12px !important;
  border-radius: var(--fds-control-corner-radius) !important; color: var(--fds-text-primary) !important;
}
[data-encore-id="menuRow"]:hover,
[data-tippy-root] [role="menuitem"]:hover,
[data-tippy-root] [role="menuitemradio"]:hover,
[data-tippy-root] [role="menuitemcheckbox"]:hover,
[data-tippy-root] [role="option"]:hover,
[data-tippy-root] [role="menu"] .main-contextMenu-menuItemButton:hover,
#context-menu [role="menuitem"]:hover,
#context-menu [role="menuitemradio"]:hover,
#context-menu [role="menuitemcheckbox"]:hover,
#context-menu .main-contextMenu-menuItemButton:hover,
.main-contextMenu-menuItemButton:hover {
  background-color: var(--fds-subtle-fill-secondary) !important; color: var(--fds-text-primary) !important;
}
[data-tippy-root] .main-contextMenu-menuHeading,
[data-tippy-root] [data-encore-id="menuHeader"],
#context-menu .main-contextMenu-menuHeading,
#context-menu [data-encore-id="menuHeader"],
[data-tippy-root] [role="menu"] > li > span:first-child:last-child,
#context-menu [role="menu"] > li > span:first-child:last-child {
  display: block !important;
  padding: 8px 12px 4px 12px !important;
  margin: 0 !important;
  color: var(--fds-text-secondary) !important;
}
[data-tippy-root] kbd, #context-menu kbd, [data-tippy-root] [class*="shortcut" i], #context-menu [class*="shortcut" i],
[data-tippy-root] [class*="keybind" i], #context-menu [class*="keybind" i], .main-contextMenu-menuItemLabel ~ span:not(:has(svg)) { display: none !important; }

/* Aligned Context, Playlist & Profile Menu Icons */
[data-tippy-root] [role="menu"] [data-fluent-menu-icon][data-fluent-menu-pad="true"],
[data-tippy-root] [data-encore-id="menu"] [data-fluent-menu-icon][data-fluent-menu-pad="true"],
#context-menu [data-fluent-menu-icon][data-fluent-menu-pad="true"] { padding-left: 40px !important; }

[data-fluent-menu-icon]::before {
  font-family: var(--fds-font-family-icons) !important;
  font-style: normal !important; font-weight: 400 !important; font-size: 16px; line-height: 1;
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center;
  color: var(--fds-text-secondary); pointer-events: none; -webkit-font-smoothing: antialiased;
}
[data-fluent-menu-icon]:hover::before { color: var(--fds-text-primary); }
[data-fluent-menu-icon="delete"]::before { content: "\E74D"; }
[data-fluent-menu-icon="hide"]::before { content: "\ED1A"; }
[data-fluent-menu-icon="block"]::before { content: "\F140"; }
[data-fluent-menu-icon="globe"]::before { content: "\E774"; }
[data-fluent-menu-icon="add-friend"]::before { content: "\E8FA"; }
[data-fluent-menu-icon="clock"]::before { content: "\E917"; }
[data-fluent-menu-icon="radio"]::before { content: "\E704"; }
[data-fluent-menu-icon="artist"]::before { content: "\E77B"; }
[data-fluent-menu-icon="album"]::before { content: "\E93C"; }
[data-fluent-menu-icon="info"]::before { content: "\E946"; }
[data-fluent-menu-icon="storage"]::before { content: "\EDA2"; }
[data-fluent-menu-icon="account"]::before { content: "\E748"; }
[data-fluent-menu-icon="profile"]::before { content: "\E77B"; }
[data-fluent-menu-icon="history"]::before { content: "\E81C"; }
[data-fluent-menu-icon="premium"]::before { content: "\E734"; }
[data-fluent-menu-icon="help"]::before { content: "\E897"; }
[data-fluent-menu-icon="private"]::before { content: "\E727"; }
[data-fluent-menu-icon="settings"]::before { content: "\E713"; }
[data-fluent-menu-icon="logout"]::before { content: "\F3B1"; }
[data-fluent-menu-icon="link"]::before { content: "\E71B"; }
[data-fluent-menu-icon="pin"]::before { content: "\E718"; }
[data-fluent-menu-icon="edit"]::before { content: "\E70F"; }
[data-fluent-menu-icon="download"]::before { content: "\E896"; }
[data-fluent-menu-icon="report"]::before { content: "\E7C1"; }
[data-fluent-menu-icon="folder"]::before { content: "\E8B7"; }
[data-fluent-menu-icon="play"]::before { content: "\E768"; }
[data-fluent-menu-icon="share"]::before { content: "\E72D"; }
[data-fluent-menu-icon="queue"]::before { content: "\E8FD"; }
[data-fluent-menu-icon="add"]::before { content: "\E710"; }

.Root__main-view [data-testid="play-button"] > span, .Root__main-view .main-playButton-PlayButton button > span {
  border-radius: var(--fds-overlay-corner-radius) !important; background-color: var(--fds-action-play-bg) !important;
  color: var(--fds-action-play-fg) !important; border: 1px solid rgba(0, 0, 0, 0.12) !important; box-shadow: var(--fds-play-btn-shadow) !important;
}
.Root__main-view [data-testid="play-button"]:hover > span, .Root__main-view .main-playButton-PlayButton button:hover > span { background-color: var(--fds-action-play-bg-hover) !important; transform: none !important; }
.Root__main-view [data-testid="play-button"] svg, .Root__main-view [data-testid="play-button"] svg path:not([fill="none"]),
.Root__main-view .main-playButton-PlayButton button svg, .Root__main-view .main-playButton-PlayButton button svg path:not([fill="none"]) { fill: var(--fds-action-play-fg) !important; color: var(--fds-action-play-fg) !important; }

button[data-encore-id="buttonSecondary"], .x-settings-button { min-height: 34px !important; border-radius: var(--fds-card-corner-radius) !important; background-color: var(--fds-control-fill-default) !important; border: 1px solid var(--fds-control-stroke-default) !important; color: var(--fds-text-primary) !important; }
button[data-encore-id="buttonSecondary"]:hover, .x-settings-button:hover { background-color: var(--fds-control-fill-secondary) !important; border-color: var(--fds-control-stroke-secondary) !important; color: var(--fds-text-primary) !important; transform: none !important; }

button[data-encore-id="chip"] > span, .ChipInnerComponent-sm, .Root__main-view [role="checkbox"] > span { border-radius: var(--fds-control-corner-radius) !important; border: 1px solid var(--fds-control-stroke-default) !important; background-color: var(--fds-control-fill-default) !important; color: var(--fds-text-primary) !important; }
button[data-encore-id="chip"]:hover > span, .ChipInnerComponent-sm:hover, .Root__main-view [role="checkbox"]:hover > span { background-color: var(--fds-control-fill-secondary) !important; color: var(--fds-text-primary) !important; }
button[data-encore-id="chip"][aria-checked="true"] > span, button[data-encore-id="chip"][class*="chip--selected"] > span, .ChipInnerComponent-sm-selected, .Root__main-view [role="checkbox"][aria-checked="true"] > span { background-color: var(--fds-accent-default) !important; border-color: var(--fds-accent-default) !important; color: var(--fds-text-on-accent-primary) !important; }

.x-settings-row { background-color: var(--fds-card-background-default) !important; border: 1px solid var(--fds-card-stroke-default) !important; border-radius: var(--fds-card-corner-radius) !important; box-shadow: var(--fds-card-shadow); padding: 14px 18px !important; margin-bottom: 6px; }
.x-toggle-indicatorWrapper { border-radius: 999px !important; border: 1px solid var(--fds-control-strong-stroke-default) !important; background-color: var(--fds-control-alt-fill-secondary) !important; }
input:checked ~ .x-toggle-indicatorWrapper { background-color: var(--fds-accent-default) !important; border-color: var(--fds-accent-default) !important; }
input:checked ~ .x-toggle-indicatorWrapper .x-toggle-indicator { background-color: var(--fds-text-on-accent-primary) !important; }

/* Dialogs — WinUI 3 ContentDialog scale-in & scoped action buttons (never breaks modal checkboxes) */
.GenericModal__overlay { background-color: rgba(0, 0, 0, 0.36) !important; animation: fluentFadeIn 120ms ease; }
.GenericModal__overlay > div[role="dialog"], .GenericModal__overlay > div[aria-modal="true"], .main-trackCreditsModal-container, .main-embedWidgetGenerator-container {
  background-color: var(--fds-acrylic-background-default) !important; border: 1px solid var(--fds-surface-stroke-default) !important;
  border-radius: var(--fds-overlay-corner-radius) !important; box-shadow: var(--fds-dialog-shadow) !important;
  animation: fluentDialogIn var(--fds-motion-normal) var(--fds-motion-entrance);
}
.main-confirmDialog-buttonContainer button,
.GenericModal__overlay button[data-encore-id="buttonSecondary"],
.GenericModal__overlay .marketplace-modal button {
  background-color: var(--fds-control-fill-default) !important; border: 1px solid var(--fds-control-stroke-secondary) !important;
  border-radius: var(--fds-card-corner-radius) !important; color: var(--fds-text-primary) !important; padding: 6px 14px !important; box-shadow: none !important;
}
.main-confirmDialog-buttonContainer button:hover,
.GenericModal__overlay button[data-encore-id="buttonSecondary"]:hover,
.GenericModal__overlay .marketplace-modal button:hover {
  background-color: var(--fds-control-fill-secondary) !important; border-color: var(--fds-control-strong-stroke-default) !important; color: var(--fds-text-primary) !important;
}
.GenericModal__overlay button[data-encore-id="buttonPrimary"],
.GenericModal__overlay button[data-encore-id="buttonPrimary"] > span,
.main-confirmDialog-buttonContainer button.main-buttons-button {
  background-color: var(--fds-accent-default) !important; border-color: var(--fds-accent-default) !important; color: var(--fds-text-on-accent-primary) !important;
}
.GenericModal__overlay button[data-encore-id="buttonPrimary"] *,
.main-confirmDialog-buttonContainer button.main-buttons-button * { color: var(--fds-text-on-accent-primary) !important; }

.notistack-SnackbarContainer { bottom: calc(var(--npb-height, 74px) + 14px) !important; }
.notistack-Snackbar > div { background-color: var(--fds-acrylic-background-default) !important; border: 1px solid var(--fds-surface-stroke-default) !important; border-radius: var(--fds-card-corner-radius) !important; box-shadow: var(--fds-flyout-shadow) !important; color: var(--fds-text-primary) !important; animation: fluentMenuOpen 150ms var(--fds-motion-entrance); }

/* 16. Scoped Light Mode Text & Utility Icon Reset + Dark-Surface Exceptions */
html[data-fluent-theme="light"] .Root__top-container,
html[data-fluent-theme="light"] .Root__main-view,
html[data-fluent-theme="light"] .Root__nav-bar,
html[data-fluent-theme="light"] .Root__right-sidebar,
html[data-fluent-theme="light"] .Root__now-playing-bar,
html[data-fluent-theme="light"] [data-tippy-root],
html[data-fluent-theme="light"] .GenericModal__overlay > div { color: var(--fds-text-primary); }

/* Primary text, shelf headings, and card titles */
html[data-fluent-theme="light"] [data-encore-id="text"],
html[data-fluent-theme="light"] [data-encore-id="listRowTitle"],
html[data-fluent-theme="light"] [data-encore-id="menuRow"],
html[data-fluent-theme="light"] [data-encore-id="cardTitle"],
html[data-fluent-theme="light"] .encore-internal-color-text-base,
html[data-fluent-theme="light"] .view-homeShortcutsGrid-shortcut span,
html[data-fluent-theme="light"] .main-cardHeader-text,
html[data-fluent-theme="light"] .main-cardHeader-link,
html[data-fluent-theme="light"] .main-shelf-title,
html[data-fluent-theme="light"] .main-entityHeader-title h1,
html[data-fluent-theme="light"] .Root__main-view :is(h1, h2, h3, h4),
html[data-fluent-theme="light"] .Root__main-view :is(h1, h2, h3, h4) a,
html[data-fluent-theme="light"] .Root__main-view [data-testid="component-shelf"] > div:first-child :is(a, span),
html[data-fluent-theme="light"] .Root__main-view [data-encore-id="card"] a,
html[data-fluent-theme="light"] .Root__main-view .main-card-card a,
html[data-fluent-theme="light"] .Root__right-sidebar a,
html[data-fluent-theme="light"] .GenericModal__overlay :is(h1, h2, h3, p, a) { color: var(--fds-text-primary) !important; }

/* Inline tracklist # column play/pause button (light row surface only) */
html[data-fluent-theme="light"] .main-trackList-rowSectionIndex button,
html[data-fluent-theme="light"] .main-trackList-rowPlayPauseButton {
  color: var(--fds-text-primary) !important;
}
html[data-fluent-theme="light"] .main-trackList-rowSectionIndex button svg,
html[data-fluent-theme="light"] .main-trackList-rowPlayPauseButton svg {
  color: var(--fds-text-primary) !important;
  fill: currentColor !important;
}

/* Search, filter, sort & tracklist utility icons + input placeholders */
html[data-fluent-theme="light"] .x-filterBox-expandButton,
html[data-fluent-theme="light"] .x-filterBox-searchIcon,
html[data-fluent-theme="light"] .x-filterBox-clearButton,
html[data-fluent-theme="light"] .x-sortBox-sortDropdown,
html[data-fluent-theme="light"] .playlist-playlist-searchBoxContainer button,
html[data-fluent-theme="light"] .Root__main-view button[role="combobox"],
html[data-fluent-theme="light"] .Root__main-view .x-searchInput-searchInputSearchIcon,
html[data-fluent-theme="light"] .Root__main-view .x-searchInput-searchInputClearIcon,
html[data-fluent-theme="light"] .main-trackList-trackListHeader button,
html[data-fluent-theme="light"] .main-trackList-rowMoreButton {
  color: var(--fds-text-secondary) !important;
}
html[data-fluent-theme="light"] .x-filterBox-filterInputContainer svg,
html[data-fluent-theme="light"] .x-sortBox-sortDropdown svg,
html[data-fluent-theme="light"] .playlist-playlist-searchBoxContainer svg,
html[data-fluent-theme="light"] .Root__main-view button[role="combobox"] svg,
html[data-fluent-theme="light"] .Root__main-view .x-searchInput-searchInputSearchIcon svg,
html[data-fluent-theme="light"] .Root__main-view .x-searchInput-searchInputClearIcon svg,
html[data-fluent-theme="light"] .main-trackList-trackListHeaderRow svg,
html[data-fluent-theme="light"] .main-trackList-trackListHeader button svg,
html[data-fluent-theme="light"] .main-trackList-rowMoreButton svg,
html[data-fluent-theme="light"] #Desktop_LeftSidebar_Id .x-filterBox-expandButton svg,
html[data-fluent-theme="light"] #Desktop_LeftSidebar_Id .x-filterBox-searchIcon,
html[data-fluent-theme="light"] #Desktop_LeftSidebar_Id .x-sortBox-sortDropdown svg {
  color: var(--fds-text-secondary) !important;
  fill: currentColor !important;
}
html[data-fluent-theme="light"] .x-filterBox-expandButton:hover,
html[data-fluent-theme="light"] .x-filterBox-clearButton:hover,
html[data-fluent-theme="light"] .x-sortBox-sortDropdown:hover,
html[data-fluent-theme="light"] .playlist-playlist-searchBoxContainer button:hover,
html[data-fluent-theme="light"] .Root__main-view button[role="combobox"]:hover,
html[data-fluent-theme="light"] .main-trackList-trackListHeader button:hover,
html[data-fluent-theme="light"] .main-trackList-rowMoreButton:hover,
html[data-fluent-theme="light"] .x-filterBox-expandButton:hover svg,
html[data-fluent-theme="light"] .x-sortBox-sortDropdown:hover svg,
html[data-fluent-theme="light"] .playlist-playlist-searchBoxContainer button:hover svg,
html[data-fluent-theme="light"] .Root__main-view button[role="combobox"]:hover svg,
html[data-fluent-theme="light"] .main-trackList-trackListHeader button:hover svg,
html[data-fluent-theme="light"] .main-trackList-rowMoreButton:hover svg {
  color: var(--fds-text-primary) !important;
}
html[data-fluent-theme="light"] input::placeholder,
html[data-fluent-theme="light"] textarea::placeholder {
  color: var(--fds-text-secondary) !important;
  opacity: 1 !important;
}

/* Subdued secondary text (placed after card link rules so card subtitles stay secondary) */
html[data-fluent-theme="light"] .encore-internal-color-text-subdued,
html[data-fluent-theme="light"] .main-cardSubHeader-root,
html[data-fluent-theme="light"] .main-cardSubHeader-root a,
html[data-fluent-theme="light"] .Root__main-view [data-encore-id="card"] .main-cardSubHeader-root a,
html[data-fluent-theme="light"] [data-encore-id="listRowSubtitle"],
html[data-fluent-theme="light"] .main-trackList-rowMainContentSubTitle,
html[data-fluent-theme="light"] .main-trackList-rowMainContentSubTitle a,
html[data-fluent-theme="light"] .main-trackList-rowSectionVariable,
html[data-fluent-theme="light"] .main-trackList-rowSectionVariable a,
html[data-fluent-theme="light"] .main-trackList-duration,
html[data-fluent-theme="light"] .main-trackList-number,
html[data-fluent-theme="light"] .playback-bar__progress-time-elapsed,
html[data-fluent-theme="light"] [data-testid="playback-duration"] { color: var(--fds-text-secondary) !important; }

html[data-fluent-theme="light"] [data-encore-id="text"]:hover,
html[data-fluent-theme="light"] [data-encore-id="menuRow"]:hover,
html[data-fluent-theme="light"] .main-trackList-rowMainContentSubTitle a:hover,
html[data-fluent-theme="light"] .main-cardSubHeader-root a:hover,
html[data-fluent-theme="light"] .Root__main-view [data-encore-id="card"] .main-cardSubHeader-root a:hover { color: var(--fds-text-primary) !important; }

/* Dark-surface white-text & icon exceptions (MUST remain after Light Mode overrides) */
html[data-fluent-theme="light"] .page-cover-as-bg .main-entityHeader-headerText,
html[data-fluent-theme="light"] .page-cover-as-bg .main-entityHeader-headerText *,
html[data-fluent-theme="light"] .page-cover-as-bg .main-entityHeader-headerText a:hover,
html[data-fluent-theme="light"] [data-testid="artist-page"] [data-testid="entity-header"],
html[data-fluent-theme="light"] [data-testid="artist-page"] [data-testid="entity-header"] *,
html[data-fluent-theme="light"] [data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"],
html[data-fluent-theme="light"] [data-testid="playlist-page"] [data-testid="entity-header"][data-fluent-playlist-banner="true"] *,
html[data-fluent-theme="light"] [data-testid="artist-pick-with-background-container"] a,
html[data-fluent-theme="light"] [data-testid="artist-pick-with-background-container"] span,
html[data-fluent-theme="light"] .x-categoryCard-CategoryCard,
html[data-fluent-theme="light"] .x-categoryCard-CategoryCard *,
html[data-fluent-theme="light"] button[data-encore-id="chip"][aria-checked="true"] > span,
html[data-fluent-theme="light"] button[data-encore-id="chip"][aria-checked="true"]:hover > span,
html[data-fluent-theme="light"] button[data-encore-id="chip"][class*="chip--selected"] > span,
html[data-fluent-theme="light"] button[data-encore-id="chip"][class*="chip--selected"]:hover > span,
html[data-fluent-theme="light"] .ChipInnerComponent-sm-selected,
html[data-fluent-theme="light"] .Root__main-view [role="checkbox"][aria-checked="true"] > span,
html[data-fluent-theme="light"] .Root__main-view .marketplace-tabBar .marketplace-tabBar-active,
html[data-fluent-theme="light"] .Root__main-view .marketplace-tabBar .marketplace-tabBar-active *,
html[data-fluent-theme="light"] .Root__main-view .marketplace-tabBar .marketplace-tabBar-active:hover,
html[data-fluent-theme="light"] .Root__main-view [data-testid="play-button"] > span,
html[data-fluent-theme="light"] .Root__main-view [data-testid="play-button"]:hover > span,
html[data-fluent-theme="light"] .Root__main-view [data-testid="play-button"] svg,
html[data-fluent-theme="light"] .Root__main-view .main-playButton-PlayButton button > span,
html[data-fluent-theme="light"] .Root__main-view .main-playButton-PlayButton button:hover > span,
html[data-fluent-theme="light"] .Root__main-view .main-playButton-PlayButton button svg,
html[data-fluent-theme="light"] .GenericModal__overlay button[data-encore-id="buttonPrimary"],
html[data-fluent-theme="light"] .GenericModal__overlay button[data-encore-id="buttonPrimary"]:hover,
html[data-fluent-theme="light"] .GenericModal__overlay button[data-encore-id="buttonPrimary"] *,
html[data-fluent-theme="light"] .main-confirmDialog-buttonContainer button.main-buttons-button,
html[data-fluent-theme="light"] .main-confirmDialog-buttonContainer button.main-buttons-button:hover,
html[data-fluent-theme="light"] .main-confirmDialog-buttonContainer button.main-buttons-button * { color: #ffffff !important; }

html[data-fluent-theme="light"] [data-testid="artist-pick-with-background-container"] section:first-of-type span { color: #1a1a1a !important; }

/* 17. High-Priority Cleanup (MUST STAY LAST) */
html body .Root__now-playing-bar [data-testid="pip-toggle-button"],
html body .Root__now-playing-bar [data-testid="fullscreen-mode-button"],
html body .Root__now-playing-bar button[aria-label="Open Miniplayer"],
html body .Root__now-playing-bar button[aria-label="Enter Full screen"] {
  display: none !important; width: 0 !important; height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; pointer-events: none !important;
}

html.fluent-hide-tooltips [data-tippy-root]:has([role="tooltip"]):not(:has(#context-menu, [data-encore-id="menu"], [role="menu"], [role="listbox"])) { display: none !important; }
[data-testid="test-ref-div"], [data-testid="home-ads-container"], .main-leaderboardComponent-container { display: none !important; }
