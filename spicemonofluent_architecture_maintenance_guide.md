# SpiceMonoFluent v1.0.0 — Architecture & Maintenance Guide

> **Author:** Nimai-HK | **Target:** Spotify Desktop `1.3.14+` / Spicetify `2.47.0+` (Windows 11)
> **Credits:** Based on **Lucid** (Sachu), **Fluent** (Williamckha), **Mica** (AliCool), and **Scannables** & **NPV Ambience** (OhItsTom).
>
> **Purpose of this document:** Complete technical reference for **SpiceMonoFluent**, structured so a developer or AI coding agent can immediately understand every subsystem, DOM anchor, CSS/JS contract, performance guardrail, and update/repair workflow after Spotify updates.

---

## 1. What Has Been Built (v1.0.0 Feature Set)

SpiceMonoFluent transforms Spotify Desktop into a monochrome Windows 11 **Fluent Design System (WinUI 3)** application with native Mica/Acrylic transparency, optional solid-backdrop fallback, low-RAM GPU compositing, and flicker-free motion.

### Shell, Transparency & Theming
* **Native Windows 11 Mica Frame + Solid Fallback:** Strips opaque backgrounds from the outer shell (`html`, `body`, `#main`, `.Root__top-container`, `#global-nav-bar`, `#Desktop_LeftSidebar_Id`) so Windhawk (**CEF/Spotify Tweaks** + **Win32 UI Modernizer** / **Translucent Windows**) or MicaForEveryone renders native transparency across the entire client. Setting `fluent.mica: false` cleanly switches to opaque Windows 11 dark/light tones (`#202020`/`#272727` dark, `#f3f3f3`/`#fafafa` light) for machines without a transparency injector.
* **Dual-Mode Token System (Dark & Experimental Light):** Driven by `--fds-*` design tokens and Encore variable mappings. Dark mode cards use `rgba(223, 223, 223, 0.070)` with matched secondary (`0.048`), hover (`0.136`), and press (`0.056`) surfaces. Toggled live via `#fluent-theme-toggle` (Sun/Moon button before **What's New**).
* **50px Topbar (`#global-nav-bar`):** Syncs native Windows caption controls via `ControlMessageAPI._updateUiClient.updateTitlebarHeight({ height })`. Injects `#fluent-app-title` (Spotify brand button), which triggers a full reload & RAM flush on **Double-Click** or **`Ctrl+Click`** (single clicks ignored to prevent accidental reloads on window focus).
* **80px Centered Left Navigation Rail (`#Desktop_LeftSidebar_Id`):**
  * Injects `#fluent-sidebar-nav` (**Home** + auto-detected **Marketplace** when listed in `Spicetify.Config.custom_apps`).
  * Collapsed rail width (`80px`) puts every rail icon, Library button, and `64px` artwork card dead-center on `x = 40px`—aligned directly with the `56px` bottom-bar album art (`12px` left padding + `28px` radius = `40px`).
  * Avoids hard CSS `width` locks on the collapsed container so drag-resizing and expand/collapse always work reliably.
* **74px Compact Art-Only Now Playing Bar (`.Root__now-playing-bar`):**
  * Displays only the `56px` album art on the left (title, artist, and tick button hidden when `player.compact: true`), freeing horizontal width for the centered scrubber bar. Clicking the cover art navigates directly to the current track's album/show page.
  * Styled with a `3px` gradient-ring circular Play/Pause button, zero-polling volume percentage readout (`#fluent-volume-percent` — automatically yields to external volume-percent extensions), visible **Queue** button, and hidden **Miniplayer** (`pip-toggle-button`) and **Fullscreen** (`fullscreen-mode-button`) buttons.

### Selective Iconography, Menus & Dialogs
* **Selective Segoe Fluent Icons:** Applies native Windows 11 `Segoe Fluent Icons` glyphs (`data-fluent-icon`) to Topbar navigation, search, clear, browse, What's New (`ringer` with filled SVG mask when active), Friend Activity (`people` with filled SVG mask when active), and Right Sidebar header controls (`close`, `more`). **Bottom Now Playing Bar, Left Library, and Playlist/Album action bars intentionally keep native Spotify icons.**
* **Batched Context, Playlist & Profile Menu Icons:** `syncMenuIcons()` fills missing leading icons in context, playlist, submenu, and profile menus using two-pass read→write batching (preventing layout thrashing). Explicitly skips Sort/View radio menus (`isSortOrFilterMenu()`) while preserving Profile menu rows (even though *Private session* uses `role="menuitemcheckbox"`).
* **Profile Menu Cleanup:** Automatically strips Spotify's bottom **"Your Updates"** section and its preceding divider (`hideProfileUpdatesSection()`).
* **Scoped Modal Styling:** Dialog action button rules target only confirm/primary/secondary dialog buttons so native checkboxes inside overlays (e.g., *Experimental features*) never get stuck visually.

### Page-Specific Layouts & Isolation
* **Isolated Artist & Public Playlist Banners:** Hides `.under-main-view`, `[data-testid="background-image"]`, and `[data-testid="overscroll-background"]` on artist, playlist, and album routes so colored page washes never bleed behind tracklists. `syncEntityBanner()` extracts the hero banner URL and docks it strictly inside `[data-testid="entity-header"]`.
* **Self-Healing Sticky Headers:** Uses `IntersectionObserver` + once-per-route cached integer scroll thresholds (`cachedHeaderPastY`, `cachedListStuckY`) on the actual `[data-overlayscrollbars-viewport]` scroller so scrolled topbars and sticky tracklist headers transition smoothly across Playlists, Albums, and Artists without per-frame reflows.
* **Artist Discography Page (`body.at-disco`):** Excluded from entity-banner rules; hides Spotify's empty `52px` `.main-topBar-container`, docks `.artist-artistDiscography-topBar` at `top: 0` with an opaque sticky backdrop, and clears card overlap.
* **Home & Marketplace:** Home pins `.main-home-filterChipsContainer` above an independently scrolling `section[data-testid="home-page"]`. Marketplace fixes first-load topbar alignment, sticky `.marketplace-header`, dropdown contrast, and button contrast.
* **Grouped Tracklist & 36px Centered `#` Column:** Widens the `[index]` column to `36px` across `aria-colcount="2"` through `"7"` (zero `:has()` selectors), dead-centers track numbers/equalizers/play buttons, aligns shelf **"Show all"** links onto heading baselines, and suppresses horizontal scrollbars via `overflow-x: hidden` / `overflow-x: clip`.
* **Dual-Mode Right Sidebar (`npv` vs `panel`) + Unclipped Resizer:**
  * `data-fluent-rs-mode="npv"`: Floating `48px` translucent header over cover art + soft `blur(20px)` **NPV Ambience** at `0.52` opacity (bitmap URL evicted from CSS when closed/switched to free VRAM).
  * `data-fluent-rs-mode="panel"`: Non-overlapping bordered header for **Queue / Recently played**, **Listening activity**, and **Add to playlist**.
  * Outer `.Root__right-sidebar` uses `overflow: visible` so Spotify's `-8px` `.LayoutResizer__resize-bar` remains grabbable while `.Root__right-sidebar-peekContent` clips inner content.
* **Full-Width Cinema / Lyrics View:** Hides `.Root__right-sidebar` when `.Root__cinema-view` is active and clears opaque inner wrappers while leaving Spotify's rapidly changing lyrics internals untouched.

### WinUI 3 Motion Engine
* **Commit-Synced Directional Page Entrances:** Zero blank-out flicker (no `opacity: 0` out phase). A one-shot `MutationObserver` on `#main-view main` (capped at `100ms`) triggers compositor-only entrances (`fluentPageEnter` vertical drill-in for nav clicks, `fluentPageBack`/`fluentPageForward` horizontal glides for history Back/Forward, `fluentHomeEnter` opacity fade on Home) using WinUI's `cubic-bezier(0, 0, 0, 1)` curve.
* **Pane, Flyout & Drag Polish:** Right-sidebar pane switches glide in (`fluentPanelIn`), menus/submenus/tooltips/dialogs use WinUI entrance keyframes (`fluentMenuOpen`, `fluentSubmenuIn`, `fluentTooltipIn`, `fluentDialogIn`), and drag-resizing sets `html[data-fluent-resizing="true"]` to temporarily disable all transitions for 1:1 cursor tracking.

---

## 2. System Architecture & Module Map

### File Structure
```text
%APPDATA%\spicetify\Themes\SpiceMonoFluent\
├── theme.js     # State stamping, observers, scroll anchors, banner extraction, menus & modules
├── user.css     # All visual tokens (Dark/Light/Fallback), Encore overrides, layout & animations
├── color.ini    # Spicetify base color definitions (prevents pre-boot green flash)
└── README.md    # End-user installation & Windhawk setup guide
```

### Design Contract Between `theme.js` and `user.css`
* **CSS owns visuals; JS owns DOM state & metrics.** `theme.js` never writes color values inline (only image URLs for `--npv-ambience-img` and `--fluent-entity-banner` / `--fluent-artist-banner` plus numeric layout CSS variables). Instead, JS stamps `data-fluent-*` attributes and `user.css` responds declaratively.
* **Public Runtime API:** Exposed on `window.SpiceMonoFluent` (with `window.FluentTheme` kept as a backward-compatible alias):
  * `.config` — live merged configuration object
  * `.setTheme("dark" | "light")` / `.toggleTheme()` — switches and persists scheme
  * `.set(section, key, val)` — updates config, saves to `localStorage` (`spicemonofluent:config:v1`), and re-syncs
  * `.reload()` — clears texture variables, runs `destroy()`, and reloads Spotify to flush CEF RAM
  * `.reset()` — clears `localStorage` key and restores `DEFAULT_CONFIG`
  * `.destroy()` — disconnects all observers, removes all listeners/timers/injected elements (hot-reload safe)

### `DEFAULT_CONFIG` Schema (`spicemonofluent:config:v1`)
```javascript
{
  layout:     { titlebarHeight: 50, collapsedSidebarWidth: 80, homeCardGap: 12, hideHomeHeader: true, pageCoverMode: "as-bg" },
  player:     { compact: true, height: 74, sliderHeight: 6, coverArtRadius: 6, paddingX: 14, paddingBottom: 4, showVolumePercent: true },
  modules:    { npvAmbience: true, npvAmbienceOpacity: 0.52, scannables: true },
  animations: { enabled: true, pageTransitions: true },
  fluent:     { colorScheme: "dark", mica: true, showAppTitle: true, appTitleText: "Spotify", sidebarNavLinks: true, hideHoverTooltips: false }
}
```

### Codebase Section Map

| Section | `theme.js` Responsibility | `user.css` Responsibility |
| :---: | :--- | :--- |
| **1** | Pre-boot layout tokens, motion flags, color scheme, `mica` flag, drag-resize listener | Dark mode tokens (`#09DFDFDF` cards), Light mode tokens, `data-fluent-mica="false"` solid fallback, Encore theme variable overrides |
| **2** | Wait for Spicetify Core APIs (`platformLoaded`, `History`, `Player`), `hasMarketplace()`, `reloadAndClearRam()` | WinUI 3 `@keyframes`, directional page entrances, right-sidebar pane glide, `data-fluent-resizing` suppression, reduced-motion |
| **3** | Windows caption control height sync (`updateTitlebarHeight`) | Native Mica outer frame transparency & root viewport overflow lock |
| **4** | `MENU_ICON_RULES`, `isSortOrFilterMenu()`, `hideProfileUpdatesSection()`, batched `syncMenuIcons()`, `syncFluentIcons()` | Typography (`Segoe UI Variable`), `.fluent-glyph`, `[data-fluent-icon]` glyphs, thin scrollbars, rounded artwork rules |
| **5** | Right-sidebar mode/panel detection (`npv` vs `panel`), VRAM-evicting `clearNpvAmbienceTexture()`, fast resize path `onRightSidebarResize()` | `50px` Topbar layout, `#fluent-app-title`, active SVG mask icons, Fluent search box, search dropdown flyout |
| **6** | Scannables context menu (`Show Spotify Code`) with live `unregisterScannables()` toggle | Left Sidebar (`80px` collapsed rail centering on `x = 40px`, Encore `listRow` centering, expanded header, resizer bar) |
| **7** | `syncRoute()`, `syncSidebarNav()`, `syncTopBarHost()`, `syncEntityBanner()` (Artist + Public Playlist), `syncCinemaView()` | `.Root__main-view` layer, unclipped `.Root__right-sidebar` resizer, NPV vs Panel mode, `20px` soft ambience, horizontal scrollbar kill |
| **8** | `syncCollapsedSidebarWidth()`, `syncGlobalNav()` (double-click/`Ctrl+Click` brand, Back/Forward direction tracking, theme toggle), `syncActiveIndicators()` | Dynamic sticky topbar (`::before` opacity fade), Home fixed filter chips, Marketplace sticky header & dropdowns |
| **9** | Playback state attributes & zero-polling `#fluent-volume-percent` badge | Entity headers (blurred cover-as-bg), isolated Artist & Public Playlist banners, Artist Discography sticky header & grid |
| **10** | Self-healing scroll anchors (`getMainScrollViewport()`, `IntersectionObserver`, cached integer thresholds) & commit-synced `triggerPageTransition()` | What's New (`content-feed`) & Recents (`recents`) page cards and grids |
| **11** | `ResizeObserver`, shallow `portalObserver` (`subtree: false`), delegated scroll/click/album-art handlers, `History.listen`, `window.SpiceMonoFluent` API | Full-width Lyrics / Cinema view (`.Root__cinema-view`) |
| **12–17** | *(CSS-only styling layers)* | **12:** Cards, shelf "Show all" alignment, shortcuts, Marketplace buttons. **13:** Tracklist container, sticky header, `36px` centered `#` column. **14:** `74px` compact Now Playing bar & sliders. **15:** Single-layer menus, submenus, tooltips, menu icons, `"Your Updates"` hide, scoped modal buttons. **16:** Scoped Light Mode text/icon overrides + dark-surface white-text exceptions. **17:** High-priority cleanup (hidden PiP/Fullscreen/ads). |

### State Attributes Stamped by `theme.js`

| Target Element | Attribute / Class | Meaning |
| :--- | :--- | :--- |
| `<html>` | `data-fluent-theme="dark\|light"` | Active color scheme |
| `<html>` | `data-fluent-mica="true\|false"` | Native Mica transparency vs solid Windows 11 fallback |
| `<html>` | `data-fluent-focused="true\|false"` | Window focus state (dims topbar controls when unfocused) |
| `<html>` | `data-fluent-switching="true"` | Active for `120ms` during route switches to prevent sticky header border flashes |
| `<html>` | `data-fluent-resizing="true"` | Active while dragging `.LayoutResizer__resize-bar` (suppresses transitions) |
| `<body>` | `is-at-root`, `.at-disco`, `data-fluent-discography="true"` | Home root flag and Artist Discography layout flag |
| `<body>` | `data-fluent-route="<segment>"` | First URL path segment (`home`, `playlist`, `album`, `artist`, `marketplace`, `content-feed`, `recents`, `user`, etc.) |
| `<body>` | `data-fluent-entity-page="true"` | Set on entity-banner routes (`playlist`, `album`, `artist`, `user`, `collection`), explicitly cleared on `home`, `marketplace`, and `discography` |
| `<body>` | `data-fluent-sidebar="collapsed\|expanded"` | Driven by `ResizeObserver` (`width <= 104px` → `collapsed`) |
| `<body>` | `data-fluent-cinema-open="true"` | Set when `.Root__cinema-view` is mounted and visible |
| `<body>` | `data-fluent-playing`, `data-fluent-repeat`, `data-fluent-shuffle`, `data-fluent-muted` | Playback state flags |
| `#main-view` | `data-fluent-scrolled="true"` | Main scroll viewport `scrollTop > 4` |
| `#main-view` & `<header>` | `data-fluent-past-header="true"` | Entity header scrolled past `52px` topbar (`+14px` buffer) |
| `#main-view` | `data-fluent-page-phase="in"`, `data-fluent-page-dir="nav\|back\|forward"` | Active commit-synced WinUI page entrance animation |
| TopBar parent | `data-fluent-topbar-host="true"` | Marks the layout container hosting `header.main-topBar-container` |
| `[data-testid="entity-header"]` | `data-fluent-artist-banner="true"`, `data-fluent-playlist-banner="true"` + `--fluent-entity-banner` | Isolated hero banner docked strictly inside the entity header |
| `.main-trackList-trackListHeader` | `data-fluent-stuck="true"` | Tracklist column header pinned to sticky top offset |
| `.Root__right-sidebar` | `data-fluent-rs-open`, `data-fluent-rs-mode="npv\|panel"`, `data-fluent-rs-panel="npv\|queue\|friends\|other"`, `data-fluent-rs-scrolled`, `data-fluent-rs-enter`, `data-fluent-ambience` | Right-sidebar open state, layout mode, active pane, scroll state, enter glide, and ambience toggle |
| Topbar / Right Header buttons | `data-fluent-icon="<name>"`, `data-fluent-icon-active="true"` | Selective Segoe Fluent glyph replacement & active fill state |
| Context / Profile menu rows | `data-fluent-menu-icon="<name>"`, `data-fluent-menu-pad="true"`, `data-fluent-hidden-updates="true"`, `data-fluent-last-row="true"` | Batched menu icon injection & Profile `"Your Updates"` removal |
| Cinema inner divs | `data-fluent-clear-bg="true"` | Opaque/gradient wrappers inside `.Root__cinema-view` cleared for transparency |

---

## 3. DOM Trees & Layout Anchors

### A. Outer Shell & Topbar
```text
html.no-bg-all.fluent-mono[data-fluent-theme][data-fluent-mica]
└── body[data-fluent-route][data-fluent-sidebar]
    └── #main > .Root > .Root__top-container                        [CSS Grid: 80px | 1fr | RS]
        ├── #global-nav-bar (.Root__globalNav)                      [Height: 50px]
        │   ├── .main-globalNav-historyButtonsContainer
        │   │   └── .main-globalNav-historyButtonsWrapper
        │   │       ├── .main-globalNav-historyButtonsSpacer        [calc(var(--fluent-rail-width) - 16px)]
        │   │       ├── button#fluent-app-title                     [Injected: DblClick/Ctrl+Click reload]
        │   │       └── .main-globalNav-historyButtons              [data-fluent-icon="back|forward"]
        │   ├── form[role="search"]
        │   │   ├── [class*="form-input-icon__icon--leading"] button[data-fluent-icon="search"]
        │   │   ├── input.main-topBar-searchBar / .x-searchInput-searchInputInput
        │   │   └── [class*="form-input-icon__icon--trailing"]
        │   │       ├── .x-searchInput-searchInputClearIcon[data-fluent-icon="close"]
        │   │       └── .main-globalNav-browseButtonWrapper button[data-fluent-icon="browse"]
        │   └── .main-globalNav-contentRight
        │       ├── .main-actionButtons
        │       │   ├── button#fluent-theme-toggle                  [Injected before What's New]
        │       │   ├── [data-testid="whats-new-feed-button"]       [data-fluent-icon="ringer"]
        │       │   └── [data-testid="friend-activity-button"]      [data-fluent-icon="people"]
        │       └── .main-userWidget-box / [data-testid="user-widget-link"]
```

### B. Left Sidebar (80px Collapsed Rail & Expandable Library)
```text
#Desktop_LeftSidebar_Id (.Root__nav-bar)                            [min-width: 80px, no hard width lock]
├── #fluent-sidebar-nav                                             [Injected: Home + Marketplace (if installed)]
└── nav.main-navBar-mainNav
    └── .main-yourLibraryX-entryPoints
        └── .main-yourLibraryX-libraryContainer
            ├── .main-yourLibraryX-header / .main-yourLibraryX-headerContent
            └── [data-overlayscrollbars-viewport]
                └── [role="list|grid"] > [role="listitem"] / [data-encore-id="listRow"]   [64px centered on x=40px]
```

### C. Main View, Scroll Viewport & Page Variants
```text
#main-view (.Root__main-view)                                       [contain: layout style; 6px ::after fade]
└── [data-fluent-topbar-host="true"]                                [padding-top: 52px except entity & at-disco]
    ├── header.main-topBar-container ([data-testid="topbar"])       [52px absolute; ::before opaque on scroll]
    │   └── .main-entityHeader-topbarContent
    ├── .under-main-view / [data-testid="background-image"]         [Hidden on artist/playlist/album; URL read by JS]
    ├── [data-testid="overscroll-background"]                       [Hidden globally]
    └── .main-view-container__scroll-node                           [overflow-x hidden; .os-scrollbar-horizontal hidden]
        └── [data-overlayscrollbars-viewport]                       [ACTUAL scroll container observed by JS]
            └── main
                ├── Home: .main-home-filterChipsContainer (fixed) + section[data-testid="home-page"] (scrolls)
                ├── Marketplace: section.contentSpacing (scrolls) > .marketplace-header (sticky)
                ├── Discography (body.at-disco): .artist-artistDiscography-topBar (sticky top:0) + .artist-artistDiscography-cardGrid
                └── Entity Pages ([data-testid="playlist-page|album-page|artist-page"]):
                    ├── [data-testid="entity-header"]               [Docked ::before banner; IO target]
                    ├── .main-actionBar-ActionBarRow
                    └── .main-trackList-trackList.main-trackList-indexable
                        ├── .main-trackList-trackListHeader         [Sticky + -28px ::before wings]
                        └── [data-testid="tracklist-row"]           [36px centered [index] column]
```

### D. Right Sidebar (`npv` vs `panel` & Unclipped Resizer)
```text
.Root__right-sidebar[data-fluent-rs-open="true"]                    [overflow: visible so -8px resizer works]
├── .Root__right-sidebar-peek > .Root__right-sidebar-overlayWrapper
│   ├── .Root__right-sidebar-fauxMainViewEnd                        [Hidden: removes black corner triangles]
│   └── .Root__right-sidebar-peekContent                            [overflow: hidden]
│       └── .main-nowPlayingView-container > aside#Desktop_PanelContainer_Id
│           ├── [class*="main-nowPlayingView-headerContainer"]      [npv: absolute 48px | panel: relative]
│           └── [class*="main-nowPlayingView-mainContainer"]
│               └── [data-overlayscrollbars-viewport]
│                   └── [class*="main-nowPlayingView-panel"]
│                       ├── [class*="nowPlayingView-coverArtContainer"]::before   [20px blur ambience]
│                       └── .main-nowPlayingView-section / [data-encore-id="card"]
└── .LayoutResizer__resize-bar.LayoutResizer__inline-start          [left: -8px; z-index: 12]
```

### E. Now Playing Bar (74px Compact Footer)
```text
.Root__now-playing-bar                                              [Height: 74px]
└── aside[data-testid="now-playing-bar"] > .main-nowPlayingBar-nowPlayingBar   [padding: 0 12px]
    ├── .main-nowPlayingBar-left                                    [56x56 art-only -> x center = 40px]
    │   └── [data-testid="now-playing-widget"] > :first-child       [Click -> navigate to album/show]
    ├── .main-nowPlayingBar-center
    │   └── .player-controls (row)
    │       ├── .player-controls__buttons                           [Play/Pause: 40px gradient ring]
    │       └── .playback-bar > .progress-bar
    └── .main-nowPlayingBar-right
        ├── .main-nowPlayingBar-extraControls                       [Lyrics, Queue, Connect; PiP & Fullscreen hidden]
        └── .main-nowPlayingBar-volumeBar
            ├── .volume-bar                                         [96px fixed slider]
            └── #fluent-volume-percent                              [Injected; yields to external extensions]
```

### F. Portals, Menus, Tooltips & Modals
* **Context/Profile/Sort Menus:** `[data-tippy-root] [data-encore-id="menu"]`, `#context-menu > [data-encore-id="menu"]`, `.main-contextMenu-subMenu > [data-encore-id="menu"]`. Outer Tippy wrappers stripped to transparent for single-layer WinUI acrylic.
* **Tooltips:** `[data-tippy-root] [role="tooltip"]` (`.tippy-arrow` hidden).
* **Modals:** `.GenericModal__overlay > div[role="dialog" | aria-modal="true"]`. Button overrides strictly scoped to `.main-confirmDialog-buttonContainer button`, `button[data-encore-id="buttonPrimary|buttonSecondary"]`, and `.marketplace-modal button`.

---

## 4. Performance, Memory & Rendering Guardrails (CRITICAL)

This theme is tuned for low-RAM stability (~120–140 MB JS heap before visiting Marketplace) and high-refresh-rate fluidity. **Any future edit must uphold these 9 rules:**

1. **NEVER attach a `subtree: true` `MutationObserver` to `#main`, `.Root`, or `document.body`.** Use `S.Platform.History.listen`, `ResizeObserver`, delegated click/contextmenu events, or shallow (`subtree: false`) observers on `document.body`, `.Root__top-container`, `#Desktop_PanelContainer_Id`, and one-shot `#main-view main`.
2. **NEVER attach a document-wide `pointerover` / `mousemove` listener.** Submenu hover listeners are attached *only* to open menu portals (`[data-tippy-root]`, `#context-menu`).
3. **NEVER call `getBoundingClientRect()` or `querySelector()` on every scroll frame.** Measure entity-header and sticky-tracklist thresholds once in `bindScrollAnchors()`, observe headers with `IntersectionObserver`, and compare integer `scrollTop` only inside `syncScrollState()`.
4. **ALWAYS batch DOM reads before writes** (e.g., `syncMenuIcons()` reads all rects in Pass 1 and applies `setAttribute()` in Pass 2 to eliminate forced synchronous layout thrashing).
5. **NEVER subscribe to `Spicetify.Player`'s `onprogress` event** or add `setInterval` polling loops.
6. **NEVER use `:has()` on virtualized scroll containers** (especially `.main-trackList-trackList`), or bare tag selectors (`p`, `a`, `button:hover`) in global Light Mode rules—Blink evaluates selectors right-to-left on every node in Dark Mode too.
7. **NEVER use CSS `mask-image` on scrolling viewports** or permanent `will-change` properties. Use the `6px` `::after` gradient overlay for bottom fades and short `transform`/`opacity` keyframes (`100ms–180ms`) cleaned up on `animationend`.
8. **Keep NPV Ambience VRAM-light:** Use low-res `image_small_url` / `image_url`, keep blur at `20px`, and call `clearNpvAmbienceTexture()` (removing `--npv-ambience-img`) whenever NPV closes or switches to another right-sidebar panel.
9. **Keep `onRightSidebarResize()` decoupled from DOM/icon syncs** and keep `html[data-fluent-resizing="true"]` active during splitter drags so resizing stays locked at 1:1 with the cursor.

---

## 5. How to Update & Maintain the Theme

### Step 1: Always Update Spicetify First
```powershell
spicetify upgrade
spicetify backup apply
```
Spicetify maintains a classmap translating Spotify's hashed webpack classes into `.main-*`, `.x-*`, `.view-*`, and `.Root__*`. Most post-update issues resolve automatically once Spicetify updates its classmap.

### Step 2: Selector Priority Rules
When updating or adding selectors, strictly follow this hierarchy:
1. **`data-testid="..."`** (most stable — tied to Spotify's test suite)
2. **`data-encore-id="..."`** and **ARIA roles** (`[role="menu"]`, `[role="menuitemradio"]`, `[role="combobox"]`)
3. **Spicetify-mapped semantic classes** (`.main-*`, `.Root__*`, `.x-*`, `.view-*`)
4. **Attribute substring fallbacks** (`[class*="main-nowPlayingView-headerContainer"]`) for V2/V3 component bumps
5. **NEVER** commit raw obfuscated webpack hashes (e.g., `.qZ9OyFVx7vaTAzEyvVUU`) into `theme.js` or `user.css`.

### Step 3: How to Safely Extend the Theme
* **Adding a new configurable setting:**
  1. Add the key and default value to `DEFAULT_CONFIG` in `theme.js`.
  2. Apply its class, `data-fluent-*` attribute, or CSS custom property inside `applyThemeVarsAndClasses()` (and `mergeConfig()` if adding a new top-level section).
  3. Style the attribute in `user.css`. Users can then toggle it live with `SpiceMonoFluent.set(section, key, val)`.
* **Adding a missing context/profile menu icon:**
  1. Add a regex rule `[/your pattern/i, "icon-key"]` in `MENU_ICON_RULES` (`theme.js` Section 4 — place specific rules above general ones like `/play/i` or `/playlist/i`).
  2. Add the matching Segoe Fluent Unicode point `[data-fluent-menu-icon="icon-key"]::before { content: "\E..."; }` in `user.css` Section 15.
* **Fixing a new un-inverted Light Mode element:**
  1. Add the element's semantic class or `data-encore-id` to **Section 16** of `user.css` (primary text, utility icons, or subdued secondary text).
  2. If the element sits over album art, an entity banner, or an accent-filled button/chip, add it to the **Dark-surface white-text exceptions** block at the bottom of Section 16 so Light Mode text rules never turn it dark.

### Step 4: Troubleshooting Matrix (Symptom → Exact Code Location)

| Symptom After Spotify Update | Exact File & Section | What to Inspect & Fix |
| :--- | :--- | :--- |
| **Scrolled topbar stays transparent on Albums / Public Playlists** | `theme.js` Sec. 10 (`getMainScrollViewport`, `bindScrollAnchors`) & `user.css` Sec. 8 | Confirm the actual scrolling child is still `[data-overlayscrollbars-viewport]` inside `.main-view-container__scroll-node`, and that `[data-testid="entity-header"]` & `[data-testid="topbar"]` exist. |
| **Color wash or hero banner bleeds behind Artist / Public Playlist** | `theme.js` Sec. 7 (`syncEntityBanner`, `extractBackgroundLayerUrl`) & `user.css` Sec. 9 | Run `FluentInspect` or the Layer Stack Probe (`elementsFromPoint`) at `y = 360px` to find the new background container class/testid, hide it in Sec. 9, and point `extractBackgroundLayerUrl()` at it. |
| **Collapsed Left Sidebar icons or covers misaligned / won't expand** | `theme.js` Sec. 8 (`syncCollapsedSidebarWidth`) & `user.css` Sec. 6 | Never add `width: ... !important` to `body[data-fluent-sidebar="collapsed"] #Desktop_LeftSidebar_Id`. Run the Left-Rail Alignment Probe (Sec. 6C) to verify every wrapper spans `0..80` and `[data-encore-id="listRow"]` stays `64px` centered. |
| **Right-sidebar resize handle ungrabbable** | `user.css` Sec. 7 (`.Root__right-sidebar`) | Ensure `.Root__right-sidebar` keeps `overflow: visible !important` and its `.LayoutResizer__resize-bar` stays `z-index: 12 !important`. |
| **Horizontal scrollbar appears in Playlist / Album / Artist** | `user.css` Sec. 7 & Sec. 13 (`.main-trackList-trackListHeader::before`) | Ensure `left`/`right` negative offsets on `.main-trackList-trackListHeader::before` do not exceed `.contentSpacing` `padding-inline` (`28px`), and `.os-scrollbar-horizontal` stays hidden. |
| **Tracklist `#` column cramped or off-center** | `user.css` Sec. 13 (`[aria-colcount="..."]`) | Verify `.main-trackList-indexable` and `aria-colcount` still exist on `.main-trackList-trackList` (do not re-add `:has()`). |
| **Profile menu icons missing or `"Your Updates"` reappears** | `theme.js` Sec. 4 (`isSortOrFilterMenu`, `hideProfileUpdatesSection`, `syncMenuIcons`) | Check if Spotify renamed `"Your Updates"` text or changed menu row roles/containers. Never block `[role="menuitemcheckbox"]` in `isSortOrFilterMenu()`. |
| **Sort / View menu gets random icons or bad alignment** | `theme.js` Sec. 4 (`isSortOrFilterMenu`) & `user.css` Sec. 15 | Verify Sort/View rows still use `[role="menuitemradio"]` or heading text `"Sort by"` / `"View as"`. |
| **Artist Discography header overlaps album cards** | `theme.js` Sec. 7 (`syncRoute`, `syncTopBarHost`) & `user.css` Sec. 9 (`body.at-disco`) | Verify pathname regex `/\/artist\/[^/]+\/discography/i` and `.artist-artistDiscography-topBar` / `.artist-artistDiscography-cardGrid` classes. |
| **Modal checkboxes visually stuck** | `user.css` Sec. 15 (`Dialogs`) | Confirm generic `.GenericModal__overlay button` selectors were not re-introduced; modal styling must stay scoped to explicit primary/secondary/confirm buttons. |
| **Light Mode headings, card titles, or search/sort icons stay white** | `user.css` Sec. 16 | Inspect computed `color` / `fill` in DevTools and add the specific Encore/semantic selector to Section 16 (never add bare `a` or `button` tags). |
| **Titlebar / window controls misaligned** | `theme.js` Sec. 3 (`syncTitlebarHeight`) & `user.css` Sec. 5 | Verify `Spicetify.Platform.ControlMessageAPI._updateUiClient.updateTitlebarHeight` still exists and Windhawk **CEF/Spotify Tweaks** has `showframe: false` and `transparentcontrols: true`. |
| **Hidden Miniplayer / Fullscreen buttons reappear** | `user.css` Sec. 17 (`High-Priority Cleanup`) | Capture `playerButtons` with `FluentInspect` and update the `data-testid` / `aria-label` selectors in Section 17. |

---

## 6. Diagnostic & DOM Inspection Tools

Open Spotify DevTools (`Ctrl+Shift+I` → **Console**, requires `spicetify enable-devtools`) and run any of the tools below.

### A. Interactive Multi-View DOM & Style Inspector (`FluentInspect`)
Paste this entire script into the DevTools Console. It mounts a compact floating capture bar (`+ Capture View`, `Copy All`, `Download .json`, `Clear`) that snapshots the shell, scroll chain, topbar, entity header, action bar, tracklist, player buttons, right sidebar tree, and corner layer probes across multiple Spotify views into a single JSON dump ready to share with an AI agent.

```javascript
(() => {
  document.getElementById("fluent-inspector-ui")?.remove();

  const IGNORE_BG = new Set(["rgba(0, 0, 0, 0)", "transparent"]);

  const snapStyle = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const out = {
      tag: el.tagName.toLowerCase(),
      id: el.id || undefined,
      cls: typeof el.className === "string" && el.className.trim() ? el.className.trim() : undefined,
      testid: el.getAttribute("data-testid") || undefined,
      encore: el.getAttribute("data-encore-id") || undefined,
      role: el.getAttribute("role") || undefined,
      aria: el.getAttribute("aria-label") || undefined,
      rect: `${Math.round(r.width)}x${Math.round(r.height)} @ ${Math.round(r.left)},${Math.round(r.top)}`,
      display: cs.display,
      overflow:
        cs.overflowX !== "visible" || cs.overflowY !== "visible"
          ? `${cs.overflowX}/${cs.overflowY}`
          : undefined,
      pos:
        cs.position !== "static"
          ? `${cs.position} t:${cs.top} r:${cs.right} b:${cs.bottom} l:${cs.left} z:${cs.zIndex}`
          : undefined,
      pad: cs.padding !== "0px" ? cs.padding : undefined,
      mar: cs.margin !== "0px" ? cs.margin : undefined,
      gap: cs.gap !== "normal" && cs.gap !== "0px" ? cs.gap : undefined,
      bg: !IGNORE_BG.has(cs.backgroundColor) ? cs.backgroundColor : undefined,
      bgImg: cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 90) : undefined,
      border: cs.borderWidth !== "0px" ? `${cs.borderTop} | ${cs.borderBottom}` : undefined,
      radius: cs.borderRadius !== "0px" ? cs.borderRadius : undefined,
      shadow: cs.boxShadow !== "none" ? cs.boxShadow.slice(0, 80) : undefined,
      clip: cs.clipPath !== "none" ? cs.clipPath : undefined,
      flex: cs.display.includes("flex") ? `${cs.flexDirection} | ${cs.alignItems} | ${cs.justifyContent}` : undefined,
      grid: cs.display.includes("grid") ? `cols:${cs.gridTemplateColumns} rows:${cs.gridTemplateRows}` : undefined,
    };
    const bef = getComputedStyle(el, "::before");
    const aft = getComputedStyle(el, "::after");
    if (bef.content !== "none") {
      out.before = { bg: bef.backgroundColor, border: bef.borderTop, radius: bef.borderRadius, pos: bef.position, size: `${bef.width}x${bef.height}` };
    }
    if (aft.content !== "none") {
      out.after = { bg: aft.backgroundColor, border: aft.borderTop, radius: aft.borderRadius, pos: aft.position, size: `${aft.width}x${aft.height}` };
    }
    return out;
  };

  const tree = (el, depth = 3, maxKids = 8) => {
    if (!el) return null;
    const node = snapStyle(el);
    if (depth > 0) {
      const kids = Array.from(el.children)
        .filter((c) => c.id !== "fluent-inspector-ui")
        .slice(0, maxKids)
        .map((c) => tree(c, depth - 1, maxKids));
      if (kids.length) node.children = kids;
    }
    return node;
  };

  const probePoint = (x, y) =>
    document
      .elementsFromPoint(x, y)
      .filter((el) => !el.closest?.("#fluent-inspector-ui"))
      .slice(0, 8)
      .map((el) => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          el: `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}.${String(el.className || "").trim().split(/\s+/)[0] || ""}`,
          rect: `${Math.round(r.width)}x${Math.round(r.height)}@${Math.round(r.left)},${Math.round(r.top)}`,
          bg: cs.backgroundColor,
          radius: cs.borderRadius,
          overflow: `${cs.overflowX}/${cs.overflowY}`,
          z: cs.zIndex,
        };
      });

  const captureCurrentView = () => {
    const pathname = window.Spicetify?.Platform?.History?.location?.pathname || location.pathname || "/";
    const viewType = pathname === "/" ? "home" : pathname.split("/").filter(Boolean)[0] || "other";

    const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
    const rs = document.querySelector(".Root__right-sidebar");
    const npb = document.querySelector(".Root__now-playing-bar");

    // 1. Exact scroll hierarchy from #main-view down to the main content wrapper
    const scrollChain = [];
    const scroller = mainView?.querySelector(
      ".main-view-container__scroll-node [data-overlayscrollbars-viewport], .main-view-container__scroll-node, [data-overlayscrollbars-viewport]"
    );
    if (scroller) {
      let cur = scroller;
      while (cur && cur !== mainView.parentElement && scrollChain.length < 8) {
        scrollChain.unshift({
          ...snapStyle(cur),
          scrollMetrics: `scrollTop:${Math.round(cur.scrollTop)} scrollH:${cur.scrollHeight} clientH:${cur.clientHeight}`,
        });
        cur = cur.parentElement;
      }
    }

    // 2. Right Sidebar corner probes (catches black triangles at top-left & bottom-left)
    let rightSidebarCorners = null;
    if (rs) {
      const r = rs.getBoundingClientRect();
      if (r.width > 40 && r.height > 40) {
        rightSidebarCorners = {
          rect: `${Math.round(r.width)}x${Math.round(r.height)} @ ${Math.round(r.left)},${Math.round(r.top)}`,
          topLeftCorner: probePoint(Math.round(r.left) + 2, Math.round(r.top) + 2),
          bottomLeftCorner: probePoint(Math.round(r.left) + 2, Math.round(r.bottom) - 3),
          tree: tree(rs, 4, 8),
        };
      } else {
        rightSidebarCorners = { closed: true, rect: `${Math.round(r.width)}x${Math.round(r.height)}` };
      }
    }

    // 3. Every button inside Now Playing bar (exact selectors for miniplayer/fullscreen/queue)
    const playerButtons = npb
      ? Array.from(npb.querySelectorAll("button")).map((b) => {
          const r = b.getBoundingClientRect();
          return {
            testid: b.getAttribute("data-testid") || undefined,
            aria: b.getAttribute("aria-label") || undefined,
            cls: b.className || undefined,
            parentCls: b.parentElement?.className || undefined,
            rect: `${Math.round(r.width)}x${Math.round(r.height)} @ ${Math.round(r.left)},${Math.round(r.top)}`,
          };
        })
      : [];

    // 4. All view-relevant sections inside #main-view
    const topBar = mainView?.querySelector("header.main-topBar-container, header[data-testid='topbar']");
    const filterChips = mainView?.querySelector(".main-home-filterChipsContainer, .main-home-filterChipsSection");
    const entityHeader = mainView?.querySelector(
      ".main-entityHeader-container, [data-testid='artist-page'] > div:first-child, [data-testid='playlist-page'] > div:first-child"
    );
    const actionBar = mainView?.querySelector("[data-testid='action-bar-row'], .main-actionBar-ActionBarRow");
    const tracklist = mainView?.querySelector(".main-trackList-trackList, [data-testid='track-list'], [role='grid']");
    const tracklistHeader = mainView?.querySelector(".main-trackList-trackListHeader");
    const trackRows = Array.from(
      mainView?.querySelectorAll("[data-testid='tracklist-row'], .main-trackList-trackListRow") || []
    ).slice(0, 3);
    const artistSections = Array.from(
      mainView?.querySelectorAll("[data-testid='artist-page'] section, main section") || []
    ).slice(0, 5);

    return {
      capturedAt: new Date().toISOString(),
      spotifyVersion: window.Spicetify?.Platform?.version || "unknown",
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      pathname,
      viewType,
      shell: {
        topContainer: tree(document.querySelector(".Root__top-container"), 1, 10),
        globalNav: tree(document.getElementById("global-nav-bar") || document.querySelector(".Root__globalNav"), 3, 6),
        nowPlayingBar: tree(npb, 3, 6),
        playerButtons,
      },
      mainView: {
        scrollChain,
        mainElement: tree(mainView?.querySelector("main"), 2, 8),
        topBar: tree(topBar, 3, 6),
        filterChips: tree(filterChips, 3, 6),
        entityHeader: tree(entityHeader, 3, 6),
        actionBar: tree(actionBar, 3, 8),
        tracklistHeader: tree(tracklistHeader, 2, 6),
        tracklistContainer: tracklist ? snapStyle(tracklist) : null,
        sampleTrackRows: trackRows.map((row) => tree(row, 2, 6)),
        sections: artistSections.map((sec) => tree(sec, 3, 4)),
      },
      rightSidebar: rightSidebarCorners,
    };
  };

  // State shared across navigations
  const store = {
    views: {},
    order: [],
  };

  const copyText = async (text) => {
    try {
      if (window.Spicetify?.Platform?.ClipboardAPI?.copy) {
        await window.Spicetify.Platform.ClipboardAPI.copy(text);
        return true;
      }
    } catch {}
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
    return false;
  };

  const downloadJson = (filename, data) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Compact floating control bar
  const ui = document.createElement("div");
  ui.id = "fluent-inspector-ui";
  ui.style.cssText =
    "position:fixed;bottom:96px;left:96px;z-index:999999;background:#202020;color:#fff;border:1px solid rgba(255,255,255,.16);border-radius:8px;padding:10px 12px;font:12px 'Segoe UI',sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.6);min-width:340px";
  ui.innerHTML = `
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px">
      <button id="fi-cap">+ Capture View</button>
      <button id="fi-copy">Copy All (0)</button>
      <button id="fi-dl">Download .json</button>
      <button id="fi-clr">Clear</button>
      <button id="fi-x" style="margin-left:auto">×</button>
    </div>
    <div id="fi-status" style="color:#b8b8b8;font-size:11.5px">Navigate to any view and click "+ Capture View"</div>
  `;
  ui.querySelectorAll("button").forEach((b) => {
    b.style.cssText +=
      ";background:#333;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:4px 9px;cursor:pointer;font:12px 'Segoe UI',sans-serif";
  });
  document.body.appendChild(ui);

  const status = ui.querySelector("#fi-status");
  const copyBtn = ui.querySelector("#fi-copy");

  const updateCount = () => {
    copyBtn.textContent = `Copy All (${store.order.length})`;
  };

  const capture = async (customName) => {
    const snap = captureCurrentView();
    const baseKey = customName || `${snap.viewType}${snap.rightSidebar && !snap.rightSidebar.closed ? "_withRS" : ""}`;
    let key = baseKey;
    let i = 2;
    while (store.views[key]) key = `${baseKey}_${i++}`;

    store.views[key] = snap;
    store.order.push(key);
    updateCount();

    const ok = await copyText(JSON.stringify(store.views, null, 2));
    status.textContent = `Captured "${key}" (${store.order.join(", ")})${ok ? " — auto-copied!" : ""}`;
    return snap;
  };

  ui.querySelector("#fi-cap").onclick = () => capture();
  ui.querySelector("#fi-copy").onclick = async () => {
    const ok = await copyText(JSON.stringify(store.views, null, 2));
    status.textContent = ok
      ? `Copied ${store.order.length} view(s) to clipboard!`
      : "Copy blocked — click Download .json instead.";
  };
  ui.querySelector("#fi-dl").onclick = () => {
    downloadJson("spotify-views-dump.json", store.views);
    status.textContent = `Downloaded spotify-views-dump.json (${store.order.length} view(s)).`;
  };
  ui.querySelector("#fi-clr").onclick = () => {
    store.views = {};
    store.order = [];
    updateCount();
    status.textContent = "Cleared captures.";
  };
  ui.querySelector("#fi-x").onclick = () => ui.remove();

  // Also callable directly from Console: FluentInspect.capture("artist_scrolled")
  window.FluentInspect = {
    capture,
    views: () => store.views,
    download: () => downloadJson("spotify-views-dump.json", store.views),
    copy: () => copyText(JSON.stringify(store.views, null, 2)),
  };

  console.info("[FluentInspect] Ready! Use the floating bar or call FluentInspect.capture('label').");
})();
```

> **Tip:** To inspect transient overlays (e.g., scrolled states or modals), trigger the UI state first and call `FluentInspect.capture("playlist_scrolled")` directly in Console.

### B. Quick Health & JS Heap Snapshot
```javascript
console.log({
  theme: document.documentElement.getAttribute("data-fluent-theme"),
  mica: document.documentElement.getAttribute("data-fluent-mica"),
  route: document.body.getAttribute("data-fluent-route"),
  entityPage: document.body.getAttribute("data-fluent-entity-page"),
  discography: document.body.getAttribute("data-fluent-discography"),
  sidebar: document.body.getAttribute("data-fluent-sidebar"),
  rsMode: document.querySelector(".Root__right-sidebar")?.getAttribute("data-fluent-rs-mode"),
  pastHeader: document.getElementById("main-view")?.getAttribute("data-fluent-past-header"),
  jsHeapMB: +(performance.memory.usedJSHeapSize / 1048576).toFixed(1),
  domNodes: document.getElementsByTagName("*").length,
  config: window.SpiceMonoFluent?.config,
});
```

### C. Collapsed Left-Rail Alignment Chain Probe
```javascript
(() => {
  const sb = document.getElementById("Desktop_LeftSidebar_Id");
  const lr = sb?.querySelector('[data-encore-id="listRow"], img');
  let cur = lr;
  const chain = [];
  while (cur && cur !== sb?.parentElement) {
    const r = cur.getBoundingClientRect();
    const cs = getComputedStyle(cur);
    chain.push(
      `${cur.tagName}.${[...cur.classList].slice(0, 2).join(".")}[role=${cur.getAttribute("role")}][encore=${cur.getAttribute("data-encore-id")}] ${Math.round(r.left)}..${Math.round(r.right)} (w:${Math.round(r.width)}) pad:${cs.paddingLeft}/${cs.paddingRight} disp:${cs.display}`
    );
    cur = cur.parentElement;
  }
  console.log(chain.join("\n"));
})();
```

### D. Painted Layer Stack Probe (Finds Leaking Gradients / Backgrounds)
```javascript
(() => {
  const mv = document.getElementById("main-view");
  const r = mv.getBoundingClientRect();
  const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + 360).map((el) => {
    const cs = getComputedStyle(el);
    return {
      el: `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${el.className ? "." + String(el.className).trim().split(/\s+/).join(".") : ""}`,
      testid: el.getAttribute("data-testid"),
      bg: cs.backgroundColor,
      bgImg: cs.backgroundImage !== "none" ? cs.backgroundImage : undefined,
    };
  });
  console.table(stack);
})();
```

---

## 7. AI Agent Handoff Prompt Template

> *"I am maintaining **SpiceMonoFluent v1.0.0** (`theme.js` + `user.css`), a Windows 11 WinUI 3 Spicetify theme for Spotify Desktop. Attached are `spicemonofluent_architecture_maintenance_guide.md`, `theme.js`, `user.css`, and a `FluentInspect` JSON capture (plus screenshot) of **[describe what broke after a Spotify update]**. Please make a targeted fix while preserving all existing layout geometry, adhering to the selector-priority rules (`data-testid` / `data-encore-id` / ARIA / Spicetify semantic classes — zero raw webpack hashes), and obeying every performance/VRAM guardrail in Section 4 (no global `subtree: true` observers, no per-frame scroll `getBoundingClientRect()`, no `:has()` on virtualized tracklists, no `mask-image` on scrollports, and no permanent `will-change`)."*