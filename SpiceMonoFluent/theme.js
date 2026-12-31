/* ==========================================================================
   SpiceMonoFluent v1.0.0 | Fluent Design System for Spotify | Nimai-HK
   Pairs with user.css v1.0.0 | Spotify 1.3.14 | Spicetify 2.47.0
   Dark & Light[Exp] Modes + Native Mica & Solid Fallback | WinUI 3 Motion
   Performance: Zero-Polling Observers | Self-Healing Scroll | Low-RAM Cleanup
   Based on Lucid by Sachu, Fluent by Williamckha, Mica by AliCool & Scannables/NPV Ambience by OhItsTom
   ========================================================================== */
(async () => {
  "use strict";

  const prevDestroy = window.SpiceMonoFluent?.destroy || window.FluentTheme?.destroy;
  if (typeof prevDestroy === "function") {
    try { prevDestroy(); } catch {}
  }

  const STORAGE_KEY = "spicemonofluent:config:v1";
  const cleanups = [];

  const addListener = (target, type, fn, opts) => {
    if (!target) return;
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  const DEFAULT_CONFIG = {
    layout: {
      titlebarHeight: 50,
      collapsedSidebarWidth: 80,
      homeCardGap: 12,
      hideHomeHeader: true,
      pageCoverMode: "as-bg",
    },
    player: {
      compact: true,
      height: 74,
      sliderHeight: 6,
      coverArtRadius: 6,
      paddingX: 14,
      paddingBottom: 4,
      showVolumePercent: true,
    },
    modules: {
      npvAmbience: true,
      npvAmbienceOpacity: 0.52,
      scannables: true,
    },
    animations: {
      enabled: true,
      pageTransitions: true,
    },
    fluent: {
      colorScheme: "dark", // "dark" | "light"
      mica: true,          // true = No background (Mica/transparent) | false = Solid background
      showAppTitle: true,
      appTitleText: "Spotify",
      sidebarNavLinks: true,
      hideHoverTooltips: false,
    },
  };

  const mergeConfig = (base, override) => {
    if (!override || typeof override !== "object") return structuredClone(base);
    return {
      layout: { ...base.layout, ...override.layout },
      player: { ...base.player, ...override.player },
      modules: { ...base.modules, ...override.modules },
      animations: { ...base.animations, ...override.animations },
      fluent: { ...base.fluent, ...override.fluent },
    };
  };

  const loadConfig = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const cfg = raw ? mergeConfig(DEFAULT_CONFIG, JSON.parse(raw)) : structuredClone(DEFAULT_CONFIG);
      if (typeof cfg.modules.npvAmbienceOpacity !== "number" || Number.isNaN(cfg.modules.npvAmbienceOpacity)) {
        cfg.modules.npvAmbienceOpacity = DEFAULT_CONFIG.modules.npvAmbienceOpacity;
      }
      return cfg;
    } catch {
      return structuredClone(DEFAULT_CONFIG);
    }
  };

  const saveConfig = (cfg) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch {}
  };

  let CONFIG = loadConfig();

  const normalizeImgUrl = (url) => {
    const raw = String(url || "").trim();
    if (!raw) return "";
    return raw.startsWith("spotify:image:") ? `https://i.scdn.co/image/${raw.slice(14)}` : raw;
  };

  const extractUrlFromCssBg = (cssBg) => {
    if (!cssBg || cssBg === "none") return "";
    const m = String(cssBg).match(/url\(["']?([^"')]+)["']?\)/);
    return m ? m[1] : "";
  };

  const isRealImageUrl = (url) => !!url && !url.startsWith("data:image/svg");

  const setAttr = (el, name, value) => {
    if (!el) return;
    if (value === null || value === undefined || value === false) {
      if (el.hasAttribute(name)) el.removeAttribute(name);
    } else {
      const str = value === true ? "true" : String(value);
      if (el.getAttribute(name) !== str) el.setAttribute(name, str);
    }
  };

  const isOpaqueColor = (bg) => {
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return false;
    const m = bg.match(/rgba?\(([^)]+)\)/);
    if (!m) return false;
    const parts = m[1].split(",").map((x) => parseFloat(x.trim()));
    return parts.length === 4 ? parts[3] > 0.15 : true;
  };

  const pathnameToUriToken = (pathname) => {
    const parts = String(pathname || "").split("/").filter(Boolean);
    if (parts.length >= 2 && ["playlist", "album", "artist", "show", "episode", "user"].includes(parts[0])) {
      return `spotify:${parts[0]}:${parts[1]}`;
    }
    if (pathname === "/collection/tracks") return "spotify:collection:tracks";
    if (pathname === "/collection/your-episodes") return "spotify:collection:episodes";
    return "";
  };

  // Native Segoe Fluent Home + Marketplace bag icon (scaled in CSS to match Home)
  const ICONS = {
    homeOutline: `<span class="fluent-glyph fluent-icon-outline" aria-hidden="true">&#xE80F;</span>`,
    homeFilled: `<span class="fluent-glyph fluent-icon-filled" aria-hidden="true">&#xEA8A;</span>`,
    bagOutline: `<svg class="fluent-icon-outline" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.25 7.75V6.25a3.75 3.75 0 0 1 7.5 0v1.5"/><rect x="4.25" y="7.75" width="15.5" height="13" rx="2"/></svg>`,
    bagFilled: `<svg class="fluent-icon-filled" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M8 7.5V6a4 4 0 0 1 8 0v1.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><rect x="3.5" y="7.5" width="17" height="13.5" rx="2.25" fill="currentColor"/></svg>`,
    sun: `<span class="fluent-glyph" aria-hidden="true">&#xE706;</span>`,
    moon: `<span class="fluent-glyph" aria-hidden="true">&#xE708;</span>`,
    scannableIcon: `<svg data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16" class="Svg-img-icon-small-textSubdued"><rect x="0" y="4.065" width="1.5" height="7.87" rx="0.75" ry="0.75"></rect><rect x="2.9" y="0" width="1.5" height="16.00" rx="0.75" ry="0.75"></rect><rect x="5.8" y="2.89" width="1.5" height="10.22" rx="0.75" ry="0.75"></rect><rect x="8.7" y="5.92" width="1.5" height="4.16" rx="0.75" ry="0.75"></rect><rect x="11.5" y="1.465" width="1.5" height="13.07" rx="0.75" ry="0.75"></rect><rect x="14.5" y="4.065" width="1.5" height="7.87" rx="0.75" ry="0.75"></rect></svg>`,
  };

  // Prevent browser focus/scrollIntoView (e.g. Queue -> Recently played tab) from shifting the root shell
  const clampRootScroll = () => {
    if (document.documentElement.scrollLeft !== 0) document.documentElement.scrollLeft = 0;
    if (document.documentElement.scrollTop !== 0) document.documentElement.scrollTop = 0;
    if (document.body) {
      if (document.body.scrollLeft !== 0) document.body.scrollLeft = 0;
      if (document.body.scrollTop !== 0) document.body.scrollTop = 0;
    }
    const shell = document.querySelector(".Root__top-container");
    if (shell) {
      if (shell.scrollLeft !== 0) shell.scrollLeft = 0;
      if (shell.scrollTop !== 0) shell.scrollTop = 0;
    }
  };

  // ---------------------------------------------------------------------------
  // 1. Pre-Boot Layout Tokens, Motion Flags, Color Scheme & Background Menu
  // ---------------------------------------------------------------------------
  let bgMenuDismissCleanups = [];

  const closeBackgroundMenu = () => {
    while (bgMenuDismissCleanups.length) {
      try { bgMenuDismissCleanups.pop()(); } catch {}
    }
    document.getElementById("fluent-bg-menu")?.remove();
  };
  cleanups.push(closeBackgroundMenu);

  const applyThemeVarsAndClasses = () => {
    const root = document.documentElement;
    const body = document.body;
    const scheme = CONFIG.fluent.colorScheme === "light" ? "light" : "dark";
    const useMica = CONFIG.fluent.mica !== false;

    root.classList.add("no-bg-all", "fluent-mono");
    root.classList.toggle("fluent-hide-tooltips", !!CONFIG.fluent.hideHoverTooltips);
    root.classList.toggle("fluent-sidebar-nav-enabled", !!CONFIG.fluent.sidebarNavLinks);
    root.classList.toggle("fluent-npv-ambience-enabled", !!CONFIG.modules.npvAmbience);
    root.classList.toggle("fluent-custom-motion", !!CONFIG.animations.enabled);
    root.classList.toggle("fluent-page-motion", !!(CONFIG.animations.enabled && CONFIG.animations.pageTransitions));
    setAttr(root, "data-fluent-theme", scheme);
    setAttr(root, "data-fluent-mica", useMica ? "true" : "false");
    setAttr(root, "data-fluent-focused", document.hasFocus() ? "true" : "false");

    const vars = {
      "--window-control-height": `${CONFIG.layout.titlebarHeight}px`,
      "--global-nav-height": `${CONFIG.layout.titlebarHeight}px`,
      "--fluent-header-btn": `${Math.max(32, CONFIG.layout.titlebarHeight - 10)}px`,
      "--fluent-rail-width": `${CONFIG.layout.collapsedSidebarWidth}px`,
      "--home-card-gap": `${CONFIG.layout.homeCardGap}px`,
      "--player-height": `${CONFIG.player.height}px`,
      "--npb-height": `${CONFIG.player.height}px`,
      "--player-padding-bottom": `${CONFIG.player.paddingBottom}px`,
      "--slider-height": `${CONFIG.player.sliderHeight}px`,
      "--player-image-radius": `${CONFIG.player.coverArtRadius}px`,
      "--player-padding-x": `${CONFIG.player.paddingX}px`,
    };

    for (const [k, v] of Object.entries(vars)) {
      if (root.style.getPropertyValue(k) !== v) root.style.setProperty(k, v);
    }

    const toggleBtn = document.getElementById("fluent-theme-toggle");
    if (toggleBtn) {
      const nextLabel = scheme === "light" ? "Switch to Dark mode" : "Switch to Light mode";
      toggleBtn.innerHTML = scheme === "light" ? ICONS.moon : ICONS.sun;
      toggleBtn.title = `${nextLabel} (Right-click for background)`;
      toggleBtn.setAttribute("aria-label", nextLabel);
    }

    const bgMenu = document.getElementById("fluent-bg-menu");
    if (bgMenu) {
      for (const opt of bgMenu.querySelectorAll("[data-fluent-bg-mode]")) {
        const active = (opt.dataset.fluentBgMode === "transparent") === useMica;
        opt.setAttribute("aria-checked", active ? "true" : "false");
      }
    }

    if (!body) return;
    body.classList.toggle("hide-home-header", !!CONFIG.layout.hideHomeHeader);
    body.classList.remove("page-cover-as-bg", "page-cover-hidden");
    if (CONFIG.layout.pageCoverMode === "as-bg") body.classList.add("page-cover-as-bg");
    if (CONFIG.layout.pageCoverMode === "hidden") body.classList.add("page-cover-hidden");
    body.classList.toggle("player-compact", !!CONFIG.player.compact);
  };

  const openBackgroundMenu = (anchorBtn) => {
    const existing = document.getElementById("fluent-bg-menu");
    if (existing) {
      closeBackgroundMenu();
      return;
    }
    if (!anchorBtn || !document.body) return;

    const useMica = CONFIG.fluent.mica !== false;
    const menu = document.createElement("div");
    menu.id = "fluent-bg-menu";
    menu.className = "fluent-bg-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Window background");

    const heading = document.createElement("div");
    heading.className = "fluent-bg-menu-heading";
    heading.textContent = "Background";
    menu.appendChild(heading);

    const options = [
      { mode: "transparent", label: "No background", glyph: "&#xE81E;", mica: true },
      { mode: "solid", label: "Solid background", glyph: "&#xE790;", mica: false },
    ];

    for (const opt of options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fluent-bg-menu-item";
      btn.setAttribute("role", "menuitemradio");
      btn.dataset.fluentBgMode = opt.mode;
      btn.setAttribute("aria-checked", useMica === opt.mica ? "true" : "false");
      btn.innerHTML =
        `<span class="fluent-bg-menu-icon fluent-glyph" aria-hidden="true">${opt.glyph}</span>` +
        `<span class="fluent-bg-menu-label">${opt.label}</span>` +
        `<span class="fluent-bg-menu-check fluent-glyph" aria-hidden="true">&#xE73E;</span>`;
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        CONFIG.fluent.mica = opt.mica;
        saveConfig(CONFIG);
        applyThemeVarsAndClasses();
        closeBackgroundMenu();
      });
      menu.appendChild(btn);
    }

    const r = anchorBtn.getBoundingClientRect();
    menu.style.top = `${Math.round(r.bottom + 6)}px`;
    menu.style.right = `${Math.max(8, Math.round(window.innerWidth - r.right))}px`;
    document.body.appendChild(menu);

    const onPointerDown = (ev) => {
      if (!menu.contains(ev.target) && !anchorBtn.contains(ev.target)) closeBackgroundMenu();
    };
    const onContext = (ev) => {
      if (!menu.contains(ev.target) && !anchorBtn.contains(ev.target)) closeBackgroundMenu();
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") closeBackgroundMenu();
    };
    const onBlurOrResize = () => closeBackgroundMenu();

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("contextmenu", onContext, true);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("blur", onBlurOrResize);
    window.addEventListener("resize", onBlurOrResize, { passive: true });

    bgMenuDismissCleanups.push(
      () => document.removeEventListener("pointerdown", onPointerDown, true),
      () => document.removeEventListener("contextmenu", onContext, true),
      () => window.removeEventListener("keydown", onKey, true),
      () => window.removeEventListener("blur", onBlurOrResize),
      () => window.removeEventListener("resize", onBlurOrResize)
    );
  };

  applyThemeVarsAndClasses();
  addListener(window, "focus", () => setAttr(document.documentElement, "data-fluent-focused", "true"));
  addListener(window, "blur", () => {
    setAttr(document.documentElement, "data-fluent-focused", "false");
    setAttr(document.documentElement, "data-fluent-resizing", null);
  });
  addListener(window, "scroll", clampRootScroll, { passive: true });

  // Disable hover/layout transitions during sidebar drag-resizing (zero idle cost)
  addListener(document, "pointerdown", (e) => {
    if (!e.target?.closest?.(".LayoutResizer__resize-bar")) return;
    setAttr(document.documentElement, "data-fluent-resizing", "true");
    const stopResize = () => setAttr(document.documentElement, "data-fluent-resizing", null);
    window.addEventListener("pointerup", stopResize, { once: true, passive: true });
    window.addEventListener("pointercancel", stopResize, { once: true, passive: true });
  }, { capture: true, passive: true });

  // ---------------------------------------------------------------------------
  // 2. Wait for Spicetify Core APIs
  // ---------------------------------------------------------------------------
  const waitFor = (predicate, maxTries = 400) =>
    new Promise((resolve, reject) => {
      let tries = 0;
      const id = setInterval(() => {
        if (predicate()) { clearInterval(id); resolve(); }
        else if (++tries > maxTries) { clearInterval(id); reject(new Error("Timed out waiting for Spicetify")); }
      }, 50);
    });

  try {
    await waitFor(() => window.Spicetify);
    const S = window.Spicetify;

    if (S.Events?.platformLoaded?.on) {
      await new Promise((r) => S.Events.platformLoaded.on(r));
    }
    await waitFor(() => S.Platform?.History && S.Player && document.body);
    applyThemeVarsAndClasses();
    clampRootScroll();

    const getPathname = () => S.Platform.History.location?.pathname || "/";

    const hasMarketplace = () => {
      const apps = S.Config?.custom_apps;
      if (Array.isArray(apps)) return apps.some((a) => String(a).toLowerCase() === "marketplace");
      return !!document.querySelector('a[href="/marketplace"], [data-testid="marketplace-nav-item"]');
    };

    const reloadAndClearRam = () => {
      try {
        document.documentElement.style.removeProperty("--npv-ambience-img");
        for (const el of document.querySelectorAll("[data-fluent-artist-banner], [data-fluent-playlist-banner]")) {
          el.removeAttribute("data-fluent-artist-banner");
          el.removeAttribute("data-fluent-playlist-banner");
          el.style.removeProperty("--fluent-artist-banner");
          el.style.removeProperty("--fluent-entity-banner");
        }
        window.SpiceMonoFluent?.destroy?.();
      } catch {}
      window.location.reload();
    };

    // -------------------------------------------------------------------------
    // 3. Windows Caption Control Height Sync (Update-Safe Guard)
    // -------------------------------------------------------------------------
    const syncTitlebarHeight = () => {
      const height = Math.round(Number(CONFIG.layout.titlebarHeight) || 50);
      try {
        const uiClient = S.Platform?.ControlMessageAPI?._updateUiClient;
        if (typeof uiClient?.updateTitlebarHeight === "function") {
          uiClient.updateTitlebarHeight({ height });
        }
      } catch {}
    };
    syncTitlebarHeight();
    const tb1 = setTimeout(syncTitlebarHeight, 600);
    const tb2 = setTimeout(syncTitlebarHeight, 1800);
    cleanups.push(() => { clearTimeout(tb1); clearTimeout(tb2); });

    // -------------------------------------------------------------------------
    // 4. Selective Segoe Fluent Icons + Enforced Profile Menu Cleanup & Menu Sync
    //    (Bottom Now Playing Bar, Left Library & Playlist/Album views keep native icons)
    // -------------------------------------------------------------------------
    const MENU_ICON_RULES = [
      [/remove from profile|hide from profile/i, "hide"],
      [/exclude from|don't play|hide/i, "block"],
      [/remove from|delete|clear/i, "delete"],
      [/make public/i, "globe"],
      [/make private|private/i, "private"],
      [/invite|collaborat/i, "add-friend"],
      [/move to folder|folder/i, "folder"],
      [/radio/i, "radio"],
      [/go to artist|artist/i, "artist"],
      [/go to album|album/i, "album"],
      [/credit|about|recommend/i, "info"],
      [/cache/i, "storage"],
      [/account/i, "account"],
      [/profile/i, "profile"],
      [/recent|history/i, "history"],
      [/premium|upgrade/i, "premium"],
      [/support|help/i, "help"],
      [/setting|preferen/i, "settings"],
      [/log out|sign out/i, "logout"],
      [/sleep timer|timer/i, "clock"],
      [/copy|link|embed/i, "link"],
      [/pin/i, "pin"],
      [/edit|rename|details/i, "edit"],
      [/download/i, "download"],
      [/report/i, "report"],
      [/share/i, "share"],
      [/queue/i, "queue"],
      [/playlist|add to|save/i, "add"],
      [/play/i, "play"],
    ];

    const resolveMenuIcon = (text) => {
      const clean = String(text || "").trim();
      if (!clean) return null;
      for (const [rx, icon] of MENU_ICON_RULES) {
        if (rx.test(clean)) return icon;
      }
      return null;
    };

    // Only skip Sort By / View As radio menus — NEVER skip Profile menu (Private session uses menuitemcheckbox)
    const isSortOrFilterMenu = (menu) => {
      if (!menu) return false;
      if (menu.querySelector('[role="menuitemradio"]')) return true;
      for (const el of menu.querySelectorAll("span, div, p")) {
        if (el.children.length === 0) {
          const t = (el.textContent || "").trim().toLowerCase();
          if (t === "sort by" || t === "view as") return true;
        }
      }
      return false;
    };

    // Enforced synchronous removal of Spotify's "Your Updates" footer section from the Profile menu
    // (runs both on mount and synchronously inside the active portal's MutationObserver for first-click async hydration)
    const hideProfileUpdatesSection = (scope) => {
      const root = scope && scope.querySelectorAll ? scope : document;
      const portals = new Set();

      if (root.nodeType === 1 && (root.hasAttribute?.("data-tippy-root") || root.id === "context-menu")) {
        portals.add(root);
      }
      for (const el of root.querySelectorAll("[data-tippy-root], #context-menu")) {
        portals.add(el);
      }
      if (!portals.size) return;

      const hideEl = (node) => {
        if (!node || node.nodeType !== 1) return;
        setAttr(node, "data-fluent-hidden-updates", "true");
        if (node.style.getPropertyValue("display") !== "none") {
          node.style.setProperty("display", "none", "important");
        }
      };

      for (const portal of portals) {
        const portalText = (portal.textContent || "").toLowerCase();
        if (!portalText.includes("your updates")) continue;
        if (
          !(
            portalText.includes("log out") ||
            portalText.includes("sign out") ||
            (portalText.includes("settings") && portalText.includes("account"))
          )
        ) {
          continue;
        }

        let headingEl = null;
        for (const el of portal.querySelectorAll("span, div, p, h2, h3, button, a")) {
          if (el.children.length === 0 && (el.textContent || "").trim().toLowerCase() === "your updates") {
            headingEl = el;
            break;
          }
        }
        if (!headingEl) continue;

        const menuBox =
          headingEl.closest('[data-encore-id="menu"], [role="menu"], ul.main-contextMenu-menu') || portal;

        let block = headingEl;
        while (block.parentElement && block.parentElement !== portal) {
          const parentText = (block.parentElement.textContent || "").toLowerCase();
          if (parentText.includes("log out") || parentText.includes("sign out") || parentText.includes("settings")) {
            break;
          }
          if (block.parentElement === menuBox) break;
          block = block.parentElement;
        }

        const prev = block.previousElementSibling;
        if (prev) {
          const prevText = (prev.textContent || "").trim();
          if (
            prev.tagName === "HR" ||
            prev.getAttribute("role") === "separator" ||
            (!prevText && prev.offsetHeight <= 16)
          ) {
            hideEl(prev);
          } else {
            setAttr(prev, "data-fluent-last-row", "true");
          }
        }

        let cur = block;
        while (cur) {
          hideEl(cur);
          cur = cur.nextElementSibling;
        }
      }
    };

    const hasLeadingMenuIcon = (row, rowRect) => {
      const media = row.querySelectorAll("svg, img");
      if (!media.length || rowRect.width <= 0) return false;
      const leftCutoff = rowRect.left + Math.min(48, rowRect.width * 0.35);
      for (const m of media) {
        const r = m.getBoundingClientRect();
        if (r.width > 0 && r.left < leftCutoff) return true;
      }
      return false;
    };

    // Short-lived observers attached ONLY to active Tippy / context-menu portals (disconnected on unmount)
    const activePortalObservers = new Map();
    const boundMenuPortals = new WeakSet();
    let menuRaf = 0;
    let menuSettleTimer = 0;

    const unwatchMenuPortal = (portal) => {
      const obs = activePortalObservers.get(portal);
      if (obs) {
        obs.disconnect();
        activePortalObservers.delete(portal);
      }
    };

    const watchMenuPortal = (portal) => {
      if (!portal || portal.nodeType !== 1 || activePortalObservers.has(portal)) return;
      // ChildList-only observer: attribute/style hides never re-trigger this callback
      const obs = new MutationObserver(() => {
        if (!portal.isConnected) {
          unwatchMenuPortal(portal);
          return;
        }
        hideProfileUpdatesSection(portal);
        scheduleMenuIconSync(portal);
      });
      obs.observe(portal, { childList: true, subtree: true });
      activePortalObservers.set(portal, obs);
    };

    // Two-pass read -> write batching prevents forced layout thrashing when menus open
    const syncMenuIcons = (rootNode) => {
      const scope = rootNode && rootNode.querySelectorAll ? rootNode : document;
      hideProfileUpdatesSection(scope);

      const items = scope.querySelectorAll(
        '[data-tippy-root] [data-encore-id="menuRow"], [data-tippy-root] [role="menuitem"], [data-tippy-root] [role="menuitemcheckbox"], [data-tippy-root] .main-contextMenu-menuItemButton, #context-menu [data-encore-id="menuRow"], #context-menu [role="menuitem"], #context-menu [role="menuitemcheckbox"], #context-menu .main-contextMenu-menuItemButton, [role="menu"] [data-encore-id="menuRow"], [role="menu"] [role="menuitem"], [role="menu"] [role="menuitemcheckbox"]'
      );
      if (!items.length) return;

      const sortCache = new Map();
      const writes = [];

      for (const item of items) {
        if (item.closest("#fluent-bg-menu")) continue;
        if (item.hasAttribute("data-fluent-menu-icon")) continue;
        if (item.closest('[data-fluent-hidden-updates="true"]')) continue;
        if (item.matches('[role="menuitemradio"]')) continue;

        const menu = item.closest('[role="menu"], [data-encore-id="menu"], ul.main-contextMenu-menu');
        if (menu) {
          let isSort = sortCache.get(menu);
          if (isSort === undefined) {
            isSort = isSortOrFilterMenu(menu);
            sortCache.set(menu, isSort);
          }
          if (isSort) continue;
        }

        const portal = item.closest("[data-tippy-root], #context-menu");
        if (portal) {
          watchMenuPortal(portal);
          if (!boundMenuPortals.has(portal)) {
            boundMenuPortals.add(portal);
            const onSubHover = (e) => {
              if (e.target?.closest?.('[aria-haspopup], .main-contextMenu-menuItemButton')) {
                scheduleMenuIconSync(portal);
              }
            };
            portal.addEventListener("pointerover", onSubHover, { passive: true });
            if (portal.id === "context-menu") {
              cleanups.push(() => portal.removeEventListener("pointerover", onSubHover));
            }
          }
        }

        const rowRect = item.getBoundingClientRect();
        if (rowRect.width <= 0) continue;
        if (hasLeadingMenuIcon(item, rowRect)) continue;

        const labelEl =
          item.querySelector(".main-contextMenu-menuItemLabel, [data-encore-id='text']") ||
          item.querySelector("span");
        const label = labelEl?.textContent || item.textContent || "";
        const icon = resolveMenuIcon(label);
        if (!icon) continue;

        const labelRect = labelEl ? labelEl.getBoundingClientRect() : null;
        const needsPad = !!(labelRect && labelRect.left - rowRect.left < 30);
        writes.push([item, icon, needsPad]);
      }

      for (const [item, icon, needsPad] of writes) {
        setAttr(item, "data-fluent-menu-icon", icon);
        setAttr(item, "data-fluent-menu-pad", needsPad ? "true" : null);
      }
    };

    const scheduleMenuIconSync = (node = document) => {
      const target = node && node.querySelectorAll ? node : document;
      if (!menuRaf) {
        menuRaf = requestAnimationFrame(() => {
          menuRaf = 0;
          syncMenuIcons(target);
        });
      }
      clearTimeout(menuSettleTimer);
      menuSettleTimer = setTimeout(() => syncMenuIcons(document), 75);
    };

    const syncFluentIcons = () => {
      const p = getPathname();
      const rs = document.querySelector(".Root__right-sidebar");
      const friendsOpen = rs?.getAttribute("data-fluent-rs-panel") === "friends";

      // 4A. Global Topbar
      const nav = document.getElementById("global-nav-bar") || document.querySelector(".Root__globalNav");
      if (nav) {
        const backBtn = nav.querySelector('[data-testid="top-bar-back-button"], .main-globalNav-historyButtons button:first-child');
        const fwdBtn = nav.querySelector('[data-testid="top-bar-forward-button"], .main-globalNav-historyButtons button:last-child');
        if (backBtn) setAttr(backBtn, "data-fluent-icon", "back");
        if (fwdBtn && fwdBtn !== backBtn) setAttr(fwdBtn, "data-fluent-icon", "forward");

        const searchBtn = nav.querySelector('form[role="search"] [class*="form-input-icon__icon--leading"] button');
        if (searchBtn) setAttr(searchBtn, "data-fluent-icon", "search");

        const clearBtn = nav.querySelector('form[role="search"] .x-searchInput-searchInputClearIcon');
        if (clearBtn) setAttr(clearBtn, "data-fluent-icon", "close");

        const browseBtn = nav.querySelector('[data-testid="browse-button"], form[role="search"] .main-globalNav-browseButtonWrapper button');
        if (browseBtn) {
          setAttr(browseBtn, "data-fluent-icon", "browse");
          setAttr(browseBtn, "data-fluent-icon-active", p === "/search" ? "true" : null);
        }

        const whatsNew =
          nav.querySelector('[data-testid="whats-new-feed-button"]') ||
          nav.querySelector('button[aria-label*="What\'s New" i]');
        if (whatsNew) {
          const active =
            p === "/content-feed" ||
            p.startsWith("/content-feed/") ||
            whatsNew.getAttribute("aria-pressed") === "true" ||
            whatsNew.getAttribute("aria-expanded") === "true" ||
            whatsNew.getAttribute("aria-current") === "page";
          setAttr(whatsNew, "data-fluent-icon", "ringer");
          setAttr(whatsNew, "data-fluent-icon-active", active ? "true" : null);
        }

        const friendsBtn =
          nav.querySelector('[data-testid="friend-activity-button"]') ||
          nav.querySelector('button[aria-label*="Friend Activity" i]') ||
          nav.querySelector('button[aria-label*="Listening activity" i]');
        if (friendsBtn) {
          const active =
            friendsOpen ||
            friendsBtn.getAttribute("aria-pressed") === "true" ||
            friendsBtn.getAttribute("aria-expanded") === "true";
          setAttr(friendsBtn, "data-fluent-icon", "people");
          setAttr(friendsBtn, "data-fluent-icon-active", active ? "true" : null);
        }
      }

      // 4B. Right Sidebar Header Buttons (Close / More)
      if (rs) {
        for (const btn of rs.querySelectorAll('[class*="headerContainer"] button, [class*="headerWrapper"] button')) {
          const lbl = (btn.getAttribute("aria-label") || "").toLowerCase();
          if (lbl.includes("close")) setAttr(btn, "data-fluent-icon", "close");
          else if (lbl.includes("more options") || lbl.includes("more")) setAttr(btn, "data-fluent-icon", "more");
        }
      }
    };

    cleanups.push(() => {
      for (const obs of activePortalObservers.values()) obs.disconnect();
      activePortalObservers.clear();
      document.documentElement.removeAttribute("data-fluent-resizing");
      for (const el of document.querySelectorAll("[data-fluent-icon], [data-fluent-menu-icon], [data-fluent-menu-pad], [data-fluent-hidden-updates], [data-fluent-last-row]")) {
        el.removeAttribute("data-fluent-icon");
        el.removeAttribute("data-fluent-icon-active");
        el.removeAttribute("data-fluent-menu-icon");
        el.removeAttribute("data-fluent-menu-pad");
        if (el.hasAttribute("data-fluent-hidden-updates")) {
          el.removeAttribute("data-fluent-hidden-updates");
          el.style.removeProperty("display");
        }
        el.removeAttribute("data-fluent-last-row");
      }
    });

    // -------------------------------------------------------------------------
    // 5. Right Sidebar Panel Detection, Subtle VRAM-Aware Ambience & Smooth Glide
    // -------------------------------------------------------------------------
    let lastNpvImgUrl = "";
    let activePreload = null;
    let rsAnimTimer = 0;

    const clearNpvAmbienceTexture = () => {
      if (activePreload) {
        activePreload.onload = activePreload.onerror = null;
        activePreload = null;
      }
      const rootStyle = document.documentElement.style;
      if (rootStyle.getPropertyValue("--npv-ambience-opacity") !== "0") {
        rootStyle.setProperty("--npv-ambience-opacity", "0");
      }
      if (lastNpvImgUrl || rootStyle.getPropertyValue("--npv-ambience-img")) {
        rootStyle.removeProperty("--npv-ambience-img");
        lastNpvImgUrl = "";
      }
    };

    const getCurrentTrackArtUrl = () => {
      const meta = S.Player.data?.item?.metadata || S.Player.data?.track?.metadata || {};
      const raw =
        meta.image_small_url ||
        meta.image_url ||
        meta.image_large_url ||
        document.querySelector(".Root__now-playing-bar .cover-art-image")?.getAttribute("src") ||
        "";
      return normalizeImgUrl(raw);
    };

    const setNpvAmbienceImage = (preload = false) => {
      if (!CONFIG.modules.npvAmbience) return;
      const rs = document.querySelector(".Root__right-sidebar");
      if (!rs || rs.getAttribute("data-fluent-rs-mode") !== "npv") return;

      const url = getCurrentTrackArtUrl();
      if (!url || url === lastNpvImgUrl) return;
      lastNpvImgUrl = url;

      if (activePreload) {
        activePreload.onload = activePreload.onerror = null;
        activePreload = null;
      }

      const applyUrl = (src) => {
        document.documentElement.style.setProperty("--npv-ambience-img", `url("${src.replace(/"/g, '\\"')}")`);
      };

      if (preload) {
        const img = new Image();
        activePreload = img;
        const done = (src) => {
          if (activePreload === img) activePreload = null;
          img.onload = img.onerror = null;
          if (rs.getAttribute("data-fluent-rs-mode") === "npv") applyUrl(src);
        };
        img.onload = () => done(img.src);
        img.onerror = () => done(url);
        img.src = url;
      } else {
        applyUrl(url);
      }
    };

    cleanups.push(() => {
      clearNpvAmbienceTexture();
      clearTimeout(rsAnimTimer);
    });

    const detectRightSidebarState = (rs, isOpen) => {
      if (!isOpen || !rs) return { mode: null, panel: null };
      if (rs.querySelector("#queue-panel, #history-panel")) {
        return { mode: "panel", panel: "queue" };
      }
      const isNpv = !!rs.querySelector(
        '[data-testid="NPV_Panel_OpenDiv"], .NowPlayingView, [class*="nowPlayingView-coverArt"], [class*="nowPlayingView-panel"]'
      );
      if (isNpv) return { mode: "npv", panel: "npv" };

      const heading = (
        rs.querySelector('[class*="headerWrapper"] h1, [class*="headerContainer"] h1')?.textContent || ""
      ).toLowerCase();
      const panel = heading.includes("listening") || heading.includes("friend") ? "friends" : "other";
      return { mode: "panel", panel };
    };

    const triggerRightSidebarEnter = (rs) => {
      if (!CONFIG.animations.enabled || !rs) return;
      clearTimeout(rsAnimTimer);
      setAttr(rs, "data-fluent-rs-enter", null);
      requestAnimationFrame(() => {
        if (!rs.isConnected) return;
        setAttr(rs, "data-fluent-rs-enter", "true");
        rsAnimTimer = setTimeout(() => setAttr(rs, "data-fluent-rs-enter", null), 190);
      });
    };

    const syncNpvAmbience = (measuredWidth, measuredHeight) => {
      const rs = document.querySelector(".Root__right-sidebar");
      const rootStyle = document.documentElement.style;
      if (!rs) return;

      const width = typeof measuredWidth === "number" ? measuredWidth : rs.offsetWidth;
      const height = typeof measuredHeight === "number" ? measuredHeight : rs.offsetHeight;
      const isOpen = width > 40 && height > 40;
      const prevMode = rs.getAttribute("data-fluent-rs-mode");
      const prevPanel = rs.getAttribute("data-fluent-rs-panel");
      const { mode, panel } = detectRightSidebarState(rs, isOpen);

      setAttr(rs, "data-fluent-rs-open", isOpen ? "true" : null);
      setAttr(rs, "data-fluent-rs-mode", mode);
      setAttr(rs, "data-fluent-rs-panel", panel);

      if (prevMode !== mode || prevPanel !== panel) {
        setAttr(rs, "data-fluent-rs-scrolled", null);
        if (isOpen && (prevMode !== null || prevPanel !== null)) {
          triggerRightSidebarEnter(rs);
        }
      }

      clampRootScroll();
      syncFluentIcons();

      if (!CONFIG.modules.npvAmbience || mode !== "npv") {
        setAttr(rs, "data-fluent-ambience", null);
        clearNpvAmbienceTexture();
        return;
      }

      const wStr = `${Math.round(width)}px`;
      const targetOpacity = String(Math.max(0, Math.min(1, Number(CONFIG.modules.npvAmbienceOpacity) || 0.52)));
      if (rootStyle.getPropertyValue("--npv-ambience-width") !== wStr) {
        rootStyle.setProperty("--npv-ambience-width", wStr);
      }
      if (rootStyle.getPropertyValue("--npv-ambience-opacity") !== targetOpacity) {
        rootStyle.setProperty("--npv-ambience-opacity", targetOpacity);
      }
      setAttr(rs, "data-fluent-ambience", "true");
      setNpvAmbienceImage(false);
    };

    // Fast path for ResizeObserver: avoids re-syncing icons/DOM on every drag frame
    const onRightSidebarResize = (rs, width, height) => {
      const isOpen = width > 40 && height > 40;
      const wasOpen = rs.getAttribute("data-fluent-rs-open") === "true";
      if (isOpen !== wasOpen) {
        syncNpvAmbience(width, height);
        return;
      }
      if (isOpen && rs.getAttribute("data-fluent-ambience") === "true") {
        const wStr = `${Math.round(width)}px`;
        const rootStyle = document.documentElement.style;
        if (rootStyle.getPropertyValue("--npv-ambience-width") !== wStr) {
          rootStyle.setProperty("--npv-ambience-width", wStr);
        }
      }
    };

    const syncRightSidebarScroll = (target) => {
      const rs = document.querySelector(".Root__right-sidebar");
      if (!rs) return;
      const scroller =
        target && target.scrollHeight > target.clientHeight + 8
          ? target
          : rs.querySelector('[data-overlayscrollbars-viewport], [class*="nowPlayingView-panel"], .main-nowPlayingView-mainContainer > div');
      setAttr(rs, "data-fluent-rs-scrolled", scroller && scroller.scrollTop > 4 ? "true" : null);
    };

    // -------------------------------------------------------------------------
    // 6. Scannables (OhItsTom, Dark/Light Aware + Live Toggle Support)
    // -------------------------------------------------------------------------
    let scannablesItem = null;

    const unregisterScannables = () => {
      try { scannablesItem?.deregister?.(); } catch {}
      document.getElementById("fluent-scannable-overlay")?.remove();
      document.getElementById("fluent-scannable-style")?.remove();
      scannablesItem = null;
    };
    cleanups.push(unregisterScannables);

    const registerScannables = () => {
      if (!CONFIG.modules.scannables) {
        if (scannablesItem) unregisterScannables();
        return;
      }
      if (scannablesItem || !(S.Platform?.ClipboardAPI && S.URI && S.ContextMenu?.Item)) return;

      const showScannable = (uris) => {
        document.getElementById("fluent-scannable-overlay")?.remove();
        document.getElementById("fluent-scannable-style")?.remove();

        const style = document.createElement("style");
        style.id = "fluent-scannable-style";
        style.textContent = `
          #fluent-scannable-overlay { position:fixed; inset:0; z-index:99999; background:rgba(0,0,0,0.68); display:flex; align-items:center; justify-content:center; animation:fluentFadeIn 120ms cubic-bezier(0.1,0.9,0.2,1); }
          #fluent-scannable-card { position:relative; max-width:min(460px,85vw); border-radius:8px; overflow:hidden; border:1px solid var(--fds-surface-stroke-default,rgba(255,255,255,0.1)); box-shadow:var(--fds-dialog-shadow,0 24px 56px rgba(0,0,0,0.52)); cursor:pointer; }
          #fluent-scannable-image { display:block; width:100%; height:auto; transition:filter 0.16s ease; }
          #fluent-scannable-card:hover #fluent-scannable-image { filter:brightness(0.5); }
          #fluent-scannable-centered { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); opacity:0; transition:opacity 0.16s ease; pointer-events:none; }
          #fluent-scannable-card:hover #fluent-scannable-centered { opacity:1; }
        `;

        const overlay = document.createElement("div");
        overlay.id = "fluent-scannable-overlay";
        const card = document.createElement("div");
        card.id = "fluent-scannable-card";

        const image = document.createElement("img");
        image.id = "fluent-scannable-image";
        image.loading = "eager";
        image.draggable = false;
        image.alt = "Spotify Code";
        image.src = `https://scannables.scdn.co/uri/800/${uris[0]}`;

        const centered = document.createElement("div");
        centered.id = "fluent-scannable-centered";
        centered.innerHTML = `<svg width="48" height="48" viewBox="0 -960 960 960" style="fill:#fff;"><path d="M180-81q-24 0-42-18t-18-42v-603h60v603h474v60H180Zm120-120q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300Zm0-60h440v-560H300v560Zm0 0v-560 560Z"></path></svg>`;

        card.append(image, centered);
        overlay.appendChild(card);

        const close = () => {
          overlay.remove();
          style.remove();
          window.removeEventListener("keydown", onKey);
        };
        const onKey = (e) => { if (e.key === "Escape") close(); };

        overlay.addEventListener("click", (ev) => {
          if (ev.target === overlay) {
            close();
          } else {
            S.Platform.ClipboardAPI.copy(`https://scannables.scdn.co/uri/1638/${uris[0]}`);
            const svg = centered.querySelector("svg");
            if (svg) svg.innerHTML = `<path d="M378-246 154-470l43-43 181 181 384-384 43 43-427 427Z"/>`;
            S.showNotification?.("Copied Spotify Code link");
          }
        });

        window.addEventListener("keydown", onKey);
        document.head.appendChild(style);
        document.body.appendChild(overlay);
      };

      scannablesItem = new S.ContextMenu.Item(
        "Show Spotify Code",
        (uris) => showScannable(uris),
        (uris) => Array.isArray(uris) && uris.length === 1 && !S.URI.isCollection(uris[0]),
        ICONS.scannableIcon
      );
      scannablesItem.register();
    };

    // -------------------------------------------------------------------------
    // 7. Route, Sidebar Nav, TopBar Host, Isolated Artist/Playlist Banners & Cinema
    // -------------------------------------------------------------------------
    const getCurrentAlbumPath = () => {
      const item = S.Player.data?.item || S.Player.data?.track;
      const meta = item?.metadata || {};
      const uri =
        meta.album_uri ||
        item?.album?.uri ||
        meta.show_uri ||
        item?.show?.uri ||
        "";
      if (uri) {
        try {
          const parsed = S.URI?.fromString?.(uri);
          if (typeof parsed?.toURLPath === "function") return parsed.toURLPath(true);
        } catch {}
        const m = String(uri).match(/^spotify:(album|show|episode):([a-zA-Z0-9]+)$/);
        if (m) return `/${m[1]}/${m[2]}`;
      }
      const href = document
        .querySelector('.Root__now-playing-bar [data-testid="context-item-info-title"] a[href]')
        ?.getAttribute("href");
      if (href && /^\/(album|show|episode)\//.test(href)) return href;
      return "";
    };

    const getRouteSegment = (pathname = getPathname()) => {
      const p = String(pathname || "");
      return p === "/" || p === "" ? "home" : (p.split("/").filter(Boolean)[0] || "other");
    };

    const syncRoute = () => {
      const p = getPathname();
      const isRoot = p === "/" || p === "";
      const isDisco = /\/artist\/[^/]+\/discography/i.test(p);
      const segment = getRouteSegment(p);
      setAttr(document.body, "is-at-root", isRoot ? "" : null);
      document.body.classList.toggle("at-disco", isDisco);
      setAttr(document.body, "data-fluent-discography", isDisco ? "true" : null);
      setAttr(document.body, "data-fluent-route", segment);
      const isEntity = !isDisco && ["playlist", "album", "artist", "user", "collection"].includes(segment);
      setAttr(document.body, "data-fluent-entity-page", isEntity ? "true" : null);
    };

    const syncSidebarNav = () => {
      const sidebar = document.getElementById("Desktop_LeftSidebar_Id") || document.querySelector(".Root__nav-bar");
      if (!sidebar) return;
      let nav = document.getElementById("fluent-sidebar-nav");
      if (!CONFIG.fluent.sidebarNavLinks) { nav?.remove(); return; }

      if (!nav) {
        nav = document.createElement("div");
        nav.id = "fluent-sidebar-nav";
        nav.className = "fluent-sidebar-nav";
        nav.setAttribute("role", "navigation");
        nav.setAttribute("aria-label", "Primary");

        const navItems = [
          { key: "home", label: "Home", route: "/", o: ICONS.homeOutline, f: ICONS.homeFilled },
        ];
        if (hasMarketplace()) {
          navItems.push({ key: "marketplace", label: "Marketplace", route: "/marketplace", o: ICONS.bagOutline, f: ICONS.bagFilled });
        }

        for (const item of navItems) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "fluent-sidebar-nav-item";
          btn.dataset.fluentNavKey = item.key;
          btn.title = item.label;
          btn.setAttribute("aria-label", item.label);
          btn.innerHTML = `<span class="fluent-nav-icon" aria-hidden="true">${item.o}${item.f}</span><span class="fluent-nav-label">${item.label}</span>`;
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            S.Platform.History.push(item.route);
          });
          nav.appendChild(btn);
        }
        sidebar.prepend(nav);
        cleanups.push(() => document.getElementById("fluent-sidebar-nav")?.remove());
      }

      const p = getPathname();
      const homeOn = p === "/" || p === "";
      const marketOn = p === "/marketplace" || p.startsWith("/marketplace/");
      setAttr(nav.querySelector('[data-fluent-nav-key="home"]'), "data-fluent-active", homeOn ? "true" : null);
      setAttr(nav.querySelector('[data-fluent-nav-key="home"]'), "aria-current", homeOn ? "page" : null);
      setAttr(nav.querySelector('[data-fluent-nav-key="marketplace"]'), "data-fluent-active", marketOn ? "true" : null);
      setAttr(nav.querySelector('[data-fluent-nav-key="marketplace"]'), "aria-current", marketOn ? "page" : null);
    };

    const syncTopBarHost = () => {
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return false;

      const topBar = mainView.querySelector('[data-testid="topbar"], header.main-topBar-container');
      const scrollNode = mainView.querySelector(".main-view-container__scroll-node");

      let desired = null;
      if (topBar && scrollNode) {
        const parent = topBar.parentElement;
        if (parent && parent !== scrollNode && parent.contains(scrollNode)) desired = parent;
        else if (!scrollNode.contains(topBar)) desired = mainView;
      }

      for (const el of mainView.querySelectorAll("[data-fluent-topbar-host]")) {
        if (el !== desired) el.removeAttribute("data-fluent-topbar-host");
      }
      if (mainView !== desired && mainView.hasAttribute("data-fluent-topbar-host")) {
        mainView.removeAttribute("data-fluent-topbar-host");
      }
      if (desired) setAttr(desired, "data-fluent-topbar-host", "true");

      // Never flag Home, Marketplace, or Discography as entity-banner pages
      const route = document.body.getAttribute("data-fluent-route");
      const isDisco = document.body.classList.contains("at-disco");
      if (route === "marketplace" || route === "home" || isDisco) {
        setAttr(document.body, "data-fluent-entity-page", null);
      } else if (mainView.querySelector('[data-testid="entity-header"], .main-entityHeader-container')) {
        setAttr(document.body, "data-fluent-entity-page", "true");
      }
      return !!desired;
    };

    // Extracts Spotify's full-page background banner on BOTH Artist pages AND Public/Editorial Playlists
    // and docks it strictly inside [data-testid="entity-header"] so nothing bleeds behind the page.
    let lastBannerPath = "";
    let lastBannerUrl = "";
    let lastBannerKind = "";

    const clearEntityBanner = () => {
      for (const el of document.querySelectorAll("[data-fluent-artist-banner], [data-fluent-playlist-banner]")) {
        el.removeAttribute("data-fluent-artist-banner");
        el.removeAttribute("data-fluent-playlist-banner");
        el.style.removeProperty("--fluent-artist-banner");
        el.style.removeProperty("--fluent-entity-banner");
      }
      lastBannerPath = "";
      lastBannerUrl = "";
      lastBannerKind = "";
    };
    cleanups.push(clearEntityBanner);

    const extractBackgroundLayerUrl = (mainView) => {
      const bgEl = mainView.querySelector('[data-testid="background-image"]');
      if (bgEl) {
        const candidate =
          bgEl.querySelector("img")?.getAttribute("src") ||
          extractUrlFromCssBg(bgEl.style?.backgroundImage || bgEl.style?.background) ||
          "";
        if (isRealImageUrl(candidate)) return candidate;
      }

      const underMain = mainView.querySelector(".under-main-view");
      if (underMain) {
        for (const c of [underMain, ...underMain.querySelectorAll("div, img")]) {
          const imgSrc = c.tagName === "IMG" ? c.getAttribute("src") : "";
          if (isRealImageUrl(imgSrc)) return imgSrc;
          const u = extractUrlFromCssBg(c.style?.backgroundImage || c.style?.background);
          if (isRealImageUrl(u)) return u;
        }
      }
      return "";
    };

    const syncEntityBanner = () => {
      if (document.body.classList.contains("at-disco")) {
        if (lastBannerUrl) clearEntityBanner();
        return false;
      }
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return false;

      const artistPage = mainView.querySelector('[data-testid="artist-page"]');
      const playlistPage = !artistPage ? mainView.querySelector('[data-testid="playlist-page"]') : null;
      const pageEl = artistPage || playlistPage;
      if (!pageEl) {
        if (lastBannerUrl) clearEntityBanner();
        return false;
      }

      const kind = artistPage ? "artist" : "playlist";
      const hdr = pageEl.querySelector('[data-testid="entity-header"], .main-entityHeader-container');
      if (!hdr) return false;

      const path = getPathname();
      const attrName = kind === "artist" ? "data-fluent-artist-banner" : "data-fluent-playlist-banner";

      if (path === lastBannerPath && kind === lastBannerKind && lastBannerUrl) {
        if (hdr.getAttribute(attrName) !== "true") {
          const cssUrl = `url("${lastBannerUrl.replace(/"/g, '\\"')}")`;
          hdr.style.setProperty("--fluent-entity-banner", cssUrl);
          if (kind === "artist") hdr.style.setProperty("--fluent-artist-banner", cssUrl);
          setAttr(hdr, attrName, "true");
        }
        return true;
      }

      let heroUrl = extractBackgroundLayerUrl(mainView);

      if (!heroUrl) {
        const hdrBg = extractUrlFromCssBg(hdr.style?.backgroundImage || hdr.style?.background);
        if (isRealImageUrl(hdrBg)) {
          heroUrl = hdrBg;
        } else if (kind === "artist" || hdr.classList.contains("main-entityHeader-withBackgroundImage")) {
          const imgSrc = hdr.querySelector("img")?.getAttribute("src") || "";
          if (isRealImageUrl(imgSrc)) heroUrl = imgSrc;
        } else if (kind === "playlist") {
          const hasCoverBox = !!hdr.querySelector(".main-entityHeader-imageContainer img, .main-entityHeader-imageContainerNew img");
          if (!hasCoverBox) {
            const imgSrc = hdr.querySelector("img")?.getAttribute("src") || "";
            if (isRealImageUrl(imgSrc)) heroUrl = imgSrc;
          }
        }
      }

      if (heroUrl) {
        lastBannerPath = path;
        lastBannerUrl = heroUrl;
        lastBannerKind = kind;
        const cssUrl = `url("${heroUrl.replace(/"/g, '\\"')}")`;
        hdr.style.setProperty("--fluent-entity-banner", cssUrl);
        if (kind === "artist") hdr.style.setProperty("--fluent-artist-banner", cssUrl);
        setAttr(hdr, attrName, "true");
        return true;
      }

      if (hdr.hasAttribute(attrName)) {
        hdr.removeAttribute(attrName);
        hdr.style.removeProperty("--fluent-entity-banner");
        hdr.style.removeProperty("--fluent-artist-banner");
      }
      return false;
    };

    let lastCinemaKey = "";

    const syncCinemaView = () => {
      const cinema = document.querySelector(".Root__cinema-view");
      const open = !!(cinema && cinema.offsetWidth > 10 && cinema.offsetHeight > 10);
      setAttr(document.body, "data-fluent-cinema-open", open ? "true" : null);

      if (!open) { lastCinemaKey = "closed"; return; }
      const key = `open:${S.Player.data?.item?.uri || ""}`;
      if (key === lastCinemaKey) return;
      lastCinemaKey = key;

      for (const el of cinema.querySelectorAll("div, section, main")) {
        if (el.closest("button, [role='menu'], [data-encore-id='buttonPrimary'], [data-encore-id='buttonSecondary']")) continue;
        if (el.offsetWidth < 300 || el.offsetHeight < 120) continue;
        const cs = getComputedStyle(el);
        const bgImg = cs.backgroundImage || "";
        if (isOpaqueColor(cs.backgroundColor) || (bgImg.includes("gradient") && !bgImg.includes("url("))) {
          setAttr(el, "data-fluent-clear-bg", "true");
        }
      }
    };

    // -------------------------------------------------------------------------
    // 8. Topbar Brand (Double-Click / Ctrl+Click Reload), Theme Toggle & Rail Sync
    // -------------------------------------------------------------------------
    const syncCollapsedSidebarWidth = () => {
      const target = Number(CONFIG.layout.collapsedSidebarWidth) || 80;
      const top = document.querySelector(".Root__top-container");
      if (!top) return;
      const v = top.style.getPropertyValue("--left-sidebar-width").trim();
      const num = parseFloat(v);
      if (v && !Number.isNaN(num) && num > 0 && num <= 104 && Math.round(num) !== target) {
        top.style.setProperty("--left-sidebar-width", `${target}px`);
      }
    };

    let pendingNavDir = null;
    let pendingNavDirTimer = 0;

    const markNavDir = (dir) => {
      pendingNavDir = dir;
      clearTimeout(pendingNavDirTimer);
      pendingNavDirTimer = setTimeout(() => { pendingNavDir = null; }, 350);
    };
    cleanups.push(() => clearTimeout(pendingNavDirTimer));

    const syncGlobalNav = () => {
      const nav = document.getElementById("global-nav-bar") || document.querySelector(".Root__globalNav");
      if (!nav) return;

      const existingTitle = document.getElementById("fluent-app-title");
      if (!CONFIG.fluent.showAppTitle || !CONFIG.fluent.appTitleText) {
        existingTitle?.remove();
      } else if (!existingTitle || existingTitle.tagName !== "BUTTON") {
        existingTitle?.remove();
        const spacer = nav.querySelector(".main-globalNav-historyButtonsSpacer");
        const wrapper = nav.querySelector(".main-globalNav-historyButtonsWrapper");
        if (wrapper) {
          const brand = document.createElement("button");
          brand.id = "fluent-app-title";
          brand.type = "button";
          brand.className = "fluent-app-title";
          brand.title = "Double-click or Ctrl+Click to reload Spotify & clear cached RAM";
          brand.setAttribute("aria-label", "Double-click or Ctrl+Click to reload Spotify and clear cached RAM");
          brand.innerHTML = `<svg class="fluent-app-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.3-.56.39-.86.21-2.36-1.44-5.33-1.77-8.83-.97-.34.08-.68-.13-.75-.47-.08-.34.13-.68.47-.75 3.83-.87 7.11-.5 9.76 1.12.3.18.39.56.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.7-1.66-6.82-2.14-10.01-1.17-.42.13-.86-.11-.99-.53-.13-.42.11-.86.53-.99 3.65-1.11 8.19-.57 11.29 1.34.37.23.49.72.26 1.09zm.11-2.84C14.69 8.94 9.37 8.76 6.29 9.7c-.49.15-1.02-.13-1.17-.62-.15-.49.13-1.02.62-1.17 3.53-1.07 9.41-.86 13.12 1.34.44.26.59.84.33 1.28-.26.44-.84.59-1.27.33z"/></svg><span class="fluent-app-name"></span>`;
          brand.querySelector(".fluent-app-name").textContent = CONFIG.fluent.appTitleText;
          brand.addEventListener("click", (e) => {
            if (!e.ctrlKey && !e.metaKey) return;
            e.preventDefault();
            e.stopPropagation();
            reloadAndClearRam();
          });
          brand.addEventListener("dblclick", (e) => {
            e.preventDefault();
            e.stopPropagation();
            reloadAndClearRam();
          });
          if (spacer) spacer.insertAdjacentElement("afterend", brand);
          else wrapper.prepend(brand);
          cleanups.push(() => document.getElementById("fluent-app-title")?.remove());
        }
      } else {
        const lbl = existingTitle.querySelector(".fluent-app-name");
        if (lbl && lbl.textContent !== CONFIG.fluent.appTitleText) lbl.textContent = CONFIG.fluent.appTitleText;
      }

      const historyBtns = nav.querySelector(".main-globalNav-historyButtons");
      if (historyBtns && !historyBtns.dataset.fluentDirBound) {
        historyBtns.dataset.fluentDirBound = "true";
        addListener(historyBtns, "click", (e) => {
          const btn = e.target?.closest?.("button");
          if (!btn) return;
          if (btn.matches('[data-testid="top-bar-back-button"], :first-child')) markNavDir("back");
          else if (btn.matches('[data-testid="top-bar-forward-button"], :last-child')) markNavDir("forward");
        }, { capture: true, passive: true });
        cleanups.push(() => { delete historyBtns.dataset.fluentDirBound; });
      }

      const actionButtons = nav.querySelector(".main-actionButtons");
      if (actionButtons) {
        if (!actionButtons.dataset.fluentActionBound) {
          actionButtons.dataset.fluentActionBound = "true";
          addListener(actionButtons, "click", (e) => {
            if (!e.target?.closest?.("#fluent-theme-toggle")) scheduleRightSidebarSync(true);
          }, { capture: true, passive: true });
          cleanups.push(() => { delete actionButtons.dataset.fluentActionBound; });
        }

        if (!document.getElementById("fluent-theme-toggle")) {
          const scheme = CONFIG.fluent.colorScheme === "light" ? "light" : "dark";
          const btn = document.createElement("button");
          btn.id = "fluent-theme-toggle";
          btn.type = "button";
          btn.className = "main-actionButtons-button fluent-theme-toggle";
          btn.innerHTML = scheme === "light" ? ICONS.moon : ICONS.sun;
          const label = scheme === "light" ? "Switch to Dark mode" : "Switch to Light mode";
          btn.title = `${label} (Right-click for background)`;
          btn.setAttribute("aria-label", label);
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            closeBackgroundMenu();
            CONFIG.fluent.colorScheme = CONFIG.fluent.colorScheme === "light" ? "dark" : "light";
            saveConfig(CONFIG);
            applyThemeVarsAndClasses();
          });
          btn.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openBackgroundMenu(btn);
          });

          const whatsNew =
            actionButtons.querySelector('[data-testid="whats-new-feed-button"]') ||
            actionButtons.querySelector('button[aria-label*="What\'s New" i]');
          if (whatsNew) whatsNew.insertAdjacentElement("beforebegin", btn);
          else actionButtons.prepend(btn);
          cleanups.push(() => document.getElementById("fluent-theme-toggle")?.remove());
        }
      }

      syncFluentIcons();
    };

    const syncActiveIndicators = () => {
      const p = getPathname();
      const uriToken = pathnameToUriToken(p);
      const sidebar = document.getElementById("Desktop_LeftSidebar_Id") || document.querySelector(".Root__nav-bar");
      if (!sidebar) return;

      for (const row of sidebar.querySelectorAll('[role="listitem"], li.main-yourLibraryX-listItem')) {
        const href = row.querySelector("a[href]")?.getAttribute("href") || "";
        const aria =
          row.getAttribute("aria-selected") === "true" ||
          row.getAttribute("aria-current") === "page" ||
          !!row.querySelector('[aria-current="page"], [aria-selected="true"]');
        const route = !!href && (p === href || p.startsWith(`${href}/`));
        const uriMatch =
          !!uriToken &&
          (!!row.querySelector(`[aria-labelledby*="${uriToken}"], [id*="${uriToken}"]`) ||
            `${row.getAttribute("aria-labelledby") || ""} ${row.id || ""}`.includes(uriToken));
        setAttr(row, "data-fluent-active", aria || route || uriMatch ? "true" : null);
      }
    };

    // -------------------------------------------------------------------------
    // 9. Playback State & Zero-Polling Volume Readout
    // -------------------------------------------------------------------------
    const syncPlaybackState = () => {
      const r = S.Player.getRepeat?.() ?? 0;
      setAttr(document.body, "data-fluent-playing", S.Player.isPlaying?.() ? "true" : "false");
      setAttr(document.body, "data-fluent-repeat", r === 2 ? "track" : r === 1 ? "context" : "off");
      setAttr(document.body, "data-fluent-shuffle", S.Player.getShuffle?.() ? "on" : "off");
      setAttr(document.body, "data-fluent-muted", S.Player.getMute?.() ? "true" : "false");
    };

    const hasExternalVolPct = (container) => {
      if (!container) return false;
      for (const el of container.querySelectorAll("span, div, p")) {
        if (el.id === "fluent-volume-percent") continue;
        if (el.children.length === 0 && /^\d{1,3}%$/.test((el.textContent || "").trim())) {
          el.classList.add("fluent-external-vol-pct");
          return true;
        }
      }
      return false;
    };

    const updateVolumeText = () => {
      const badge = document.getElementById("fluent-volume-percent");
      if (!badge) return;
      const pct = S.Player.getMute?.() ? 0 : Math.round(Math.max(0, Math.min(1, S.Player.getVolume?.() ?? 1)) * 100);
      if (badge.textContent !== `${pct}%`) badge.textContent = `${pct}%`;
    };

    let volObserver = null;
    let volContainerObserver = null;

    const syncVolumeBadge = () => {
      const container = document.querySelector(".Root__now-playing-bar .main-nowPlayingBar-volumeBar");
      const bar = document.querySelector(".Root__now-playing-bar .volume-bar");
      const existing = document.getElementById("fluent-volume-percent");

      if (container && !container.dataset.fluentVolWatch) {
        container.dataset.fluentVolWatch = "true";
        volContainerObserver?.disconnect();
        volContainerObserver = new MutationObserver(() => {
          if (hasExternalVolPct(container)) {
            document.getElementById("fluent-volume-percent")?.remove();
          }
        });
        volContainerObserver.observe(container, { childList: true, subtree: true });
        cleanups.push(() => {
          volContainerObserver?.disconnect();
          delete container.dataset.fluentVolWatch;
        });
      }

      if (!CONFIG.player.showVolumePercent || hasExternalVolPct(container)) { existing?.remove(); return; }
      if (!bar) return;

      if (!existing) {
        const b = document.createElement("span");
        b.id = "fluent-volume-percent";
        b.className = "fluent-volume-percent";
        bar.insertAdjacentElement("afterend", b);
        cleanups.push(() => document.getElementById("fluent-volume-percent")?.remove());
      }

      if (!bar.dataset.fluentVolBound) {
        bar.dataset.fluentVolBound = "true";
        const ref = () => requestAnimationFrame(updateVolumeText);
        for (const ev of ["pointermove", "pointerup", "wheel", "click"]) addListener(bar, ev, ref, { passive: true });
        const muteBtn = container?.querySelector('[data-testid="volume-bar-toggle-mute-button"]');
        if (muteBtn) addListener(muteBtn, "click", () => setTimeout(updateVolumeText, 40), { passive: true });
        volObserver?.disconnect();
        volObserver = new MutationObserver(ref);
        volObserver.observe(bar, { attributes: true, subtree: true, attributeFilter: ["aria-valuenow"] });
        cleanups.push(() => {
          volObserver?.disconnect();
          delete bar.dataset.fluentVolBound;
        });
      }
      updateVolumeText();
    };

    // -------------------------------------------------------------------------
    // 10. Self-Healing Scroll Header Anchors & Commit-Synced WinUI Transitions
    // -------------------------------------------------------------------------
    let headerIO = null;
    let cachedTopBar = null;
    let cachedEntityHeader = null;
    let cachedHeaderPastY = Infinity;
    let cachedListHeader = null;
    let cachedListStuckY = Infinity;
    let cachedMainScroller = null;

    const getMainScrollViewport = (mainView) => {
      if (!mainView) return null;
      return (
        mainView.querySelector(".main-view-container__scroll-node > [data-overlayscrollbars-viewport]") ||
        mainView.querySelector(".main-view-container__scroll-node [data-overlayscrollbars-viewport]") ||
        mainView.querySelector(".main-view-container__scroll-node")
      );
    };

    const disconnectHeaderObserver = () => {
      if (headerIO) {
        headerIO.disconnect();
        headerIO = null;
      }
      cachedTopBar = null;
      cachedEntityHeader = null;
      cachedHeaderPastY = Infinity;
      cachedListHeader = null;
      cachedListStuckY = Infinity;
      cachedMainScroller = null;
    };
    cleanups.push(disconnectHeaderObserver);

    const setPastHeaderState = (mainView, past) => {
      setAttr(mainView, "data-fluent-past-header", past ? "true" : null);
      if (!cachedTopBar || !cachedTopBar.isConnected) {
        cachedTopBar = mainView.querySelector('[data-testid="topbar"], header.main-topBar-container');
      }
      if (cachedTopBar) setAttr(cachedTopBar, "data-fluent-past-header", past ? "true" : null);
    };

    const clearScrollHeadersImmediately = () => {
      disconnectHeaderObserver();
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return;
      setAttr(mainView, "data-fluent-scrolled", null);
      setAttr(mainView, "data-fluent-past-header", null);
      const topBar = mainView.querySelector('[data-testid="topbar"], header.main-topBar-container');
      if (topBar) setAttr(topBar, "data-fluent-past-header", null);
      const listHeader = mainView.querySelector(".main-trackList-trackListHeader");
      if (listHeader) setAttr(listHeader, "data-fluent-stuck", null);
    };

    const bindScrollAnchors = () => {
      disconnectHeaderObserver();
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return false;

      const route = document.body.getAttribute("data-fluent-route");
      const isDisco = document.body.classList.contains("at-disco");
      if (route === "home" || route === "marketplace" || isDisco) {
        setPastHeaderState(mainView, false);
        return true;
      }

      const scrollViewport = getMainScrollViewport(mainView);
      const topBar = mainView.querySelector('[data-testid="topbar"], header.main-topBar-container');
      const entityHeader = mainView.querySelector('[data-testid="entity-header"], .main-entityHeader-container');
      const listHeader = mainView.querySelector(".main-trackList-trackListHeader");

      cachedMainScroller = scrollViewport;
      cachedTopBar = topBar;
      cachedEntityHeader = entityHeader;

      const st = scrollViewport ? scrollViewport.scrollTop : 0;
      setAttr(mainView, "data-fluent-scrolled", st > 4 ? "true" : null);

      if (topBar && entityHeader && scrollViewport) {
        const tbRect = topBar.getBoundingClientRect();
        const ehRect = entityHeader.getBoundingClientRect();
        cachedHeaderPastY = Math.max(24, st + (ehRect.bottom - tbRect.bottom) - 14);
        setPastHeaderState(mainView, st >= cachedHeaderPastY);

        if (typeof IntersectionObserver === "function") {
          headerIO = new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (!entry) return;
              const rootTop = entry.rootBounds ? entry.rootBounds.top : 66;
              const past = !entry.isIntersecting && entry.boundingClientRect.bottom <= rootTop + 4;
              setPastHeaderState(mainView, past);
            },
            {
              root: scrollViewport,
              rootMargin: "-66px 0px 0px 0px",
              threshold: 0,
            }
          );
          headerIO.observe(entityHeader);
        }
      } else {
        setPastHeaderState(mainView, false);
      }

      if (listHeader && scrollViewport) {
        const scRect = scrollViewport.getBoundingClientRect();
        const lhRect = listHeader.getBoundingClientRect();
        const topOffset = topBar ? 52 : 0;
        cachedListHeader = listHeader;
        cachedListStuckY = st + (lhRect.top - scRect.top) - topOffset - 6;
        setAttr(listHeader, "data-fluent-stuck", st >= cachedListStuckY ? "true" : null);
      }

      return !!(entityHeader && topBar);
    };

    const syncScrollState = (target) => {
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return;

      const route = document.body.getAttribute("data-fluent-route");
      if (route === "home" || route === "marketplace") {
        const sc =
          target && target.matches?.('[data-testid="home-page"], main > section.contentSpacing')
            ? target
            : mainView.querySelector(route === "home" ? '[data-testid="home-page"]' : "main > section.contentSpacing");
        if (target && target !== sc && target.classList?.contains("main-view-container__scroll-node")) {
          if (target.scrollTop !== 0) target.scrollTop = 0;
        }
        setAttr(mainView, "data-fluent-scrolled", sc && sc.scrollTop > 4 ? "true" : null);
        return;
      }

      const isEntity = document.body.getAttribute("data-fluent-entity-page") === "true";
      if (isEntity && (!cachedEntityHeader || !cachedEntityHeader.isConnected || !cachedMainScroller || !cachedMainScroller.isConnected)) {
        bindScrollAnchors();
      }

      const scroller =
        target && target.nodeType === 1 && target.scrollHeight > target.clientHeight + 10
          ? target
          : cachedMainScroller;
      const st = scroller ? scroller.scrollTop : 0;
      setAttr(mainView, "data-fluent-scrolled", st > 4 ? "true" : null);

      if (isEntity && Number.isFinite(cachedHeaderPastY)) {
        setPastHeaderState(mainView, st >= cachedHeaderPastY);
      }

      if (cachedListHeader && cachedListHeader.isConnected) {
        setAttr(cachedListHeader, "data-fluent-stuck", st >= cachedListStuckY ? "true" : null);
      }
    };

    let pageCommitObserver = null;
    let pageCommitTimer = 0;
    let pageRaf = 0;
    let pageInTimer = 0;
    let activePageAnimEl = null;
    let activePageAnimEnd = null;

    const clearPageMotion = () => {
      if (pageCommitObserver) { pageCommitObserver.disconnect(); pageCommitObserver = null; }
      clearTimeout(pageCommitTimer);
      if (pageRaf) { cancelAnimationFrame(pageRaf); pageRaf = 0; }
      clearTimeout(pageInTimer);
      if (activePageAnimEl && activePageAnimEnd) {
        activePageAnimEl.removeEventListener("animationend", activePageAnimEnd);
      }
      activePageAnimEl = null;
      activePageAnimEnd = null;
    };

    const triggerPageTransition = (dir = "nav", expectDomSwap = true) => {
      if (!(CONFIG.animations.enabled && CONFIG.animations.pageTransitions)) return;
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      if (!mainView) return;

      clearPageMotion();
      setAttr(mainView, "data-fluent-page-phase", null);
      setAttr(mainView, "data-fluent-page-dir", null);

      let started = false;
      const startEnter = () => {
        if (started || !mainView.isConnected) return;
        started = true;
        if (pageCommitObserver) { pageCommitObserver.disconnect(); pageCommitObserver = null; }
        clearTimeout(pageCommitTimer);

        pageRaf = requestAnimationFrame(() => {
          pageRaf = 0;
          if (!mainView.isConnected) return;
          const finish = () => {
            clearPageMotion();
            setAttr(mainView, "data-fluent-page-phase", null);
            setAttr(mainView, "data-fluent-page-dir", null);
          };

          activePageAnimEl = mainView;
          activePageAnimEnd = (e) => {
            if (
              e.animationName === "fluentPageEnter" ||
              e.animationName === "fluentPageBack" ||
              e.animationName === "fluentPageForward" ||
              e.animationName === "fluentHomeEnter"
            ) {
              finish();
            }
          };
          mainView.addEventListener("animationend", activePageAnimEnd);
          setAttr(mainView, "data-fluent-page-dir", dir);
          setAttr(mainView, "data-fluent-page-phase", "in");
          pageInTimer = setTimeout(finish, 300);
        });
      };

      const mainEl = expectDomSwap ? mainView.querySelector("main") : null;
      if (mainEl) {
        pageCommitObserver = new MutationObserver(() => startEnter());
        pageCommitObserver.observe(mainEl, { childList: true, subtree: false });
        pageCommitTimer = setTimeout(startEnter, 100);
      } else {
        startEnter();
      }
    };

    cleanups.push(() => {
      clearPageMotion();
      const mv = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      setAttr(mv, "data-fluent-page-phase", null);
      setAttr(mv, "data-fluent-page-dir", null);
    });

    // -------------------------------------------------------------------------
    // 11. Zero-Polling Observers, Scoped Portal Watch & Album-Art Click
    // -------------------------------------------------------------------------
    let mainResizeRecalcTimer = 0;

    const resizeObserver = new ResizeObserver((entries) => {
      const rs = document.documentElement.style;
      for (const entry of entries) {
        const el = entry.target;
        const { width, height } = entry.contentRect;
        if (el.id === "main-view" || el.classList.contains("Root__main-view")) {
          rs.setProperty("--main-view-width", `${Math.round(width)}px`);
          rs.setProperty("--main-view-height", `${Math.round(height)}px`);
          clearTimeout(mainResizeRecalcTimer);
          mainResizeRecalcTimer = setTimeout(bindScrollAnchors, 140);
        } else if (el.id === "global-nav-bar" || el.classList.contains("Root__globalNav")) {
          rs.setProperty("--global-nav-height", `${Math.round(height)}px`);
        } else if (el.id === "Desktop_LeftSidebar_Id" || el.classList.contains("Root__nav-bar")) {
          const isCollapsed = Math.round(width) <= 104;
          setAttr(document.body, "data-fluent-sidebar", isCollapsed ? "collapsed" : "expanded");
          if (isCollapsed) syncCollapsedSidebarWidth();
        } else if (el.classList.contains("Root__right-sidebar")) {
          onRightSidebarResize(el, width, height);
        } else if (el.classList.contains("Root__now-playing-bar")) {
          rs.setProperty("--npb-height", `${Math.round(height)}px`);
        }
      }
    });
    cleanups.push(() => {
      resizeObserver.disconnect();
      clearTimeout(mainResizeRecalcTimer);
    });

    let rsPanelObserver = null;
    let rsRaf = 0;
    let rsSettleTimer = 0;
    let playbackSyncTimer = 0;

    const syncRightSidebarNow = () => {
      rsRaf = 0;
      clampRootScroll();
      syncNpvAmbience();
      syncRightSidebarScroll();
      bindObservers();
    };

    const scheduleRightSidebarSync = (withSettle = false) => {
      if (!rsRaf) rsRaf = requestAnimationFrame(syncRightSidebarNow);
      if (withSettle) {
        clearTimeout(rsSettleTimer);
        rsSettleTimer = setTimeout(syncRightSidebarNow, 120);
      }
    };

    // Shallow body portal observer (subtree: false): mounts/unmounts short-lived per-portal observers
    const portalObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.removedNodes) {
          if (node.nodeType === 1) unwatchMenuPortal(node);
        }
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1 || node.id === "fluent-bg-menu") continue;
          if (
            node.hasAttribute?.("data-tippy-root") ||
            node.id === "context-menu" ||
            node.querySelector?.('[role="menu"], [data-encore-id="menu"]')
          ) {
            hideProfileUpdatesSection(node);
            watchMenuPortal(node);
            scheduleMenuIconSync(node);
          }
        }
      }
    });
    portalObserver.observe(document.body, { childList: true, subtree: false });

    addListener(document, "contextmenu", (e) => {
      if (e.target?.closest?.("#fluent-theme-toggle, #fluent-bg-menu")) return;
      scheduleMenuIconSync(document);
    }, { capture: true, passive: true });
    addListener(document, "click", (e) => {
      if (e.target?.closest?.("#fluent-bg-menu")) return;
      if (
        e.target?.closest?.(
          '[aria-haspopup], [data-testid="more-button"], [data-testid="user-widget-link"], .main-trackList-rowMoreButton, button[aria-label*="More options" i], #context-menu, [data-tippy-root]'
        )
      ) {
        scheduleMenuIconSync(document);
      }
    }, { capture: true, passive: true });

    cleanups.push(() => {
      portalObserver.disconnect();
      rsPanelObserver?.disconnect();
      if (rsRaf) cancelAnimationFrame(rsRaf);
      if (menuRaf) cancelAnimationFrame(menuRaf);
      clearTimeout(rsSettleTimer);
      clearTimeout(playbackSyncTimer);
      clearTimeout(menuSettleTimer);
    });

    const observed = new WeakSet();

    const bindObservers = () => {
      const mainView = document.getElementById("main-view") || document.querySelector(".Root__main-view");
      const rs = document.querySelector(".Root__right-sidebar");
      const npb = document.querySelector(".Root__now-playing-bar");

      for (const el of [
        mainView,
        document.getElementById("global-nav-bar") || document.querySelector(".Root__globalNav"),
        document.getElementById("Desktop_LeftSidebar_Id") || document.querySelector(".Root__nav-bar"),
        rs,
        npb,
      ]) {
        if (el && !observed.has(el)) { observed.add(el); resizeObserver.observe(el); }
      }

      if (mainView && !mainView.dataset.fluentBound) {
        mainView.dataset.fluentBound = "true";
        let sRaf = 0;
        addListener(mainView, "scroll", (e) => {
          const t = e.target;
          if (sRaf || !t || t.nodeType !== 1) return;
          sRaf = requestAnimationFrame(() => { sRaf = 0; syncScrollState(t); });
        }, { capture: true, passive: true });
        cleanups.push(() => { delete mainView.dataset.fluentBound; });
      }

      if (rs && !rs.dataset.fluentRsScrollBound) {
        rs.dataset.fluentRsScrollBound = "true";
        let rRaf = 0;
        addListener(rs, "scroll", (e) => {
          const t = e.target;
          if (rRaf || !t || t.nodeType !== 1) return;
          rRaf = requestAnimationFrame(() => { rRaf = 0; syncRightSidebarScroll(t); });
        }, { capture: true, passive: true });
        addListener(rs, "click", () => {
          requestAnimationFrame(clampRootScroll);
          setTimeout(clampRootScroll, 50);
        }, { capture: true, passive: true });
        cleanups.push(() => { delete rs.dataset.fluentRsScrollBound; });
      }

      const panelHost = rs?.querySelector("#Desktop_PanelContainer_Id, .main-nowPlayingView-container");
      if (panelHost && !panelHost.dataset.fluentPanelWatched) {
        panelHost.dataset.fluentPanelWatched = "true";
        rsPanelObserver?.disconnect();
        rsPanelObserver = new MutationObserver(() => scheduleRightSidebarSync(false));
        rsPanelObserver.observe(panelHost, { childList: true, subtree: false });
        cleanups.push(() => { delete panelHost.dataset.fluentPanelWatched; });
      }

      if (npb && !npb.dataset.fluentNpbBound) {
        npb.dataset.fluentNpbBound = "true";
        addListener(npb, "click", (e) => {
          const artHit = e.target?.closest?.(
            '.main-nowPlayingBar-left [data-testid="cover-art-button"], .main-nowPlayingBar-left [data-testid="cover-art-image"], .main-nowPlayingBar-left .main-nowPlayingWidget-coverArt, .main-nowPlayingBar-left .cover-art'
          );
          if (artHit) {
            const albumPath = getCurrentAlbumPath();
            if (albumPath) {
              e.preventDefault();
              e.stopPropagation();
              e.stopImmediatePropagation();
              S.Platform.History.push(albumPath);
              return;
            }
          }
          if (e.target?.closest?.("button")) {
            clearTimeout(playbackSyncTimer);
            playbackSyncTimer = setTimeout(() => {
              syncPlaybackState();
              updateVolumeText();
            }, 60);
            if (e.target.closest(".main-nowPlayingBar-extraControls")) {
              scheduleRightSidebarSync(true);
            }
          }
        }, { capture: true });
        cleanups.push(() => { delete npb.dataset.fluentNpbBound; });
      }
    };

    let routeRaf = 0;
    let settleTimer = 0;
    let lateRetryTimer = 0;
    let switchTimer = 0;

    const runFullSync = () => {
      routeRaf = 0;
      clampRootScroll();
      syncRoute();
      syncSidebarNav();
      syncTopBarHost();
      syncEntityBanner();
      syncCollapsedSidebarWidth();
      syncNpvAmbience();
      syncRightSidebarScroll();
      syncGlobalNav();
      syncActiveIndicators();
      syncVolumeBadge();
      syncCinemaView();
      registerScannables();
      bindObservers();
      bindScrollAnchors();
    };

    const runRouteSync = () => {
      routeRaf = 0;
      clampRootScroll();
      syncRoute();
      syncSidebarNav();
      syncTopBarHost();
      syncActiveIndicators();
      syncFluentIcons();
    };

    const scheduleRouteSync = () => {
      if (!routeRaf) routeRaf = requestAnimationFrame(runRouteSync);
      clearTimeout(settleTimer);
      clearTimeout(lateRetryTimer);
      settleTimer = setTimeout(() => {
        clampRootScroll();
        const route = document.body.getAttribute("data-fluent-route");
        const isDisco = document.body.classList.contains("at-disco");
        const isEntity = document.body.getAttribute("data-fluent-entity-page") === "true";
        const topbarReady = syncTopBarHost();
        const needsBanner = (route === "artist" || route === "playlist") && !isDisco;
        const bannerFound = needsBanner ? syncEntityBanner() : true;
        syncActiveIndicators();
        syncFluentIcons();
        syncCinemaView();
        const anchorsReady = bindScrollAnchors();

        if (
          (needsBanner && !bannerFound) ||
          (isEntity && !anchorsReady) ||
          (route === "marketplace" && (!topbarReady || !document.querySelector(".marketplace-header")))
        ) {
          lateRetryTimer = setTimeout(() => {
            syncTopBarHost();
            if (needsBanner) syncEntityBanner();
            syncFluentIcons();
            bindScrollAnchors();
          }, 450);
        }
      }, 180);
    };

    cleanups.push(() => {
      if (routeRaf) cancelAnimationFrame(routeRaf);
      clearTimeout(settleTimer);
      clearTimeout(lateRetryTimer);
      clearTimeout(switchTimer);
    });

    syncPlaybackState();
    runFullSync();

    let lastRouteSegment = getRouteSegment();
    let lastHistoryIndex = typeof S.Platform.History.index === "number" ? S.Platform.History.index : null;

    const resolveNavDirection = (action) => {
      if (pendingNavDir) {
        const d = pendingNavDir;
        pendingNavDir = null;
        return d;
      }
      const curIdx = typeof S.Platform.History.index === "number" ? S.Platform.History.index : null;
      const act = action || S.Platform.History.action;
      if (act === "POP") {
        if (curIdx !== null && lastHistoryIndex !== null) {
          if (curIdx < lastHistoryIndex) return "back";
          if (curIdx > lastHistoryIndex) return "forward";
        }
        return "back";
      }
      return "nav";
    };

    const unlistenHistory = S.Platform.History.listen((locOrEvent, action) => {
      const nextAction = action || locOrEvent?.action || S.Platform.History.action;
      const dir = resolveNavDirection(nextAction);
      const nextSeg = getRouteSegment(locOrEvent?.pathname || locOrEvent?.location?.pathname || getPathname());
      const expectSwap = nextSeg !== lastRouteSegment;
      lastRouteSegment = nextSeg;
      if (typeof S.Platform.History.index === "number") lastHistoryIndex = S.Platform.History.index;

      closeBackgroundMenu();
      clearScrollHeadersImmediately();
      clearEntityBanner();
      clampRootScroll();
      lastCinemaKey = "";
      setAttr(document.documentElement, "data-fluent-switching", "true");
      scheduleRouteSync();
      triggerPageTransition(dir, expectSwap);
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => setAttr(document.documentElement, "data-fluent-switching", null), 120);
    });
    if (typeof unlistenHistory === "function") cleanups.push(unlistenHistory);

    const onSongChange = () => {
      lastCinemaKey = "";
      syncPlaybackState();
      setNpvAmbienceImage(true);
      updateVolumeText();
      syncCinemaView();
    };

    S.Player.addEventListener("onplaypause", syncPlaybackState);
    S.Player.addEventListener("songchange", onSongChange);
    cleanups.push(() => {
      S.Player.removeEventListener("onplaypause", syncPlaybackState);
      S.Player.removeEventListener("songchange", onSongChange);
    });

    addListener(window, "resize", () => {
      clampRootScroll();
      syncTitlebarHeight();
      syncGlobalNav();
      syncCollapsedSidebarWidth();
    }, { passive: true });

    const topContainer = document.querySelector(".Root__top-container");
    if (topContainer) {
      const shellObserver = new MutationObserver(() => {
        syncCinemaView();
        syncNpvAmbience();
        syncGlobalNav();
        bindObservers();
      });
      shellObserver.observe(topContainer, { childList: true, subtree: false });
      cleanups.push(() => shellObserver.disconnect());
    }

    const api = {
      get config() { return CONFIG; },
      reload: reloadAndClearRam,
      setTheme(mode) {
        CONFIG.fluent.colorScheme = mode === "light" ? "light" : "dark";
        saveConfig(CONFIG);
        applyThemeVarsAndClasses();
      },
      toggleTheme() {
        this.setTheme(CONFIG.fluent.colorScheme === "light" ? "dark" : "light");
      },
      setBackground(mode) {
        CONFIG.fluent.mica = mode !== "solid";
        saveConfig(CONFIG);
        applyThemeVarsAndClasses();
      },
      set(section, key, val) {
        if (!CONFIG[section]) return;
        CONFIG[section][key] = val;
        saveConfig(CONFIG);
        applyThemeVarsAndClasses();
        syncTitlebarHeight();
        runFullSync();
      },
      reset() {
        localStorage.removeItem(STORAGE_KEY);
        CONFIG = structuredClone(DEFAULT_CONFIG);
        applyThemeVarsAndClasses();
        syncTitlebarHeight();
        runFullSync();
      },
      destroy() {
        while (cleanups.length) { try { cleanups.pop()(); } catch {} }
      },
    };

    window.SpiceMonoFluent = api;
    window.FluentTheme = api;

    console.info(
      "%c[SpiceMonoFluent]%c v1.0.0 initialized (%s, %s background, Spotify %s)",
      "color:#fff;background:#2c2c2c;padding:1px 6px;border-radius:4px;font-weight:600",
      "color:unset",
      CONFIG.fluent.colorScheme,
      CONFIG.fluent.mica ? "no" : "solid",
      S.Platform?.version || "unknown"
    );
  } catch (err) {
    console.error("[SpiceMonoFluent] initialization error:", err);
  }
})();