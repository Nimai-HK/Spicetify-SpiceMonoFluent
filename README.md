# SpiceMonoFluent

*by [Nimai-HK](https://github.com/Nimai-HK)*

A monochrome **Windows 11 Fluent Design System** theme for Spicetify / Spotify Desktop, built for **Spotify 1.3.14** (Spicetify `2.47.0`) with native Mica/Acrylic transparency, Dark & Light *(experimental)* modes, Segoe Fluent Icons, and lightweight WinUI 3 motion.

> **NOTICE:** This is a vibecoded project made primarily for personal use.
>
> This theme is provided as-is, with no guarantee of compatibility across future Spotify or Spicetify versions or continuous maintenance. Any issues that arise may or may not be fixed.
<img width="1918" height="1003" alt="image" src="https://github.com/user-attachments/assets/187e7950-85c8-4edb-a1a8-cb6985dddf4a" />
<img width="1918" height="1002" alt="image" src="https://github.com/user-attachments/assets/405c22a5-f415-4efd-b172-a9690767173e" />
<img width="1915" height="1008" alt="image" src="https://github.com/user-attachments/assets/9b6943ca-a6f5-4f85-884a-ef6103854d2f" />

---

## Requirements

- **OS:** Windows 11 *(uses `Segoe UI Variable` and `Segoe Fluent Icons`; Windows 10 users will need to install the Microsoft Segoe Fluent Icons font separately)*
- **Spotify:** Direct installer from [spotify.com](https://www.spotify.com/download/windows/) (**Non-Microsoft Store variant**)
- **Spicetify:** Installed and initialized
- **Windhawk:** Required for frameless CEF transparency and Windows 11 Mica/Acrylic backdrops

---

## Part 1: Theme Installation

1. **Install Spotify** directly from the official Spotify website (do **not** use the Microsoft Store version).
2. **Log in to Spotify** and finish the initial setup. **Keep Spotify open** for the rest of these steps.
3. **Install and apply [Spicetify](https://spicetify.app/docs/getting-started)** if you haven't already.
4. **Move the `SpiceMonoFluent` folder** (containing `user.css`, `theme.js`, and `color.ini`) into your Spicetify `Themes` directory:
   ```text
   %APPDATA%\spicetify\Themes\
   ```
   *(Full path: `C:\Users\<YourUsername>\AppData\Roaming\spicetify\Themes\SpiceMonoFluent`)*
5. **Apply the theme** by running the following commands in PowerShell:
   ```powershell
   spicetify config current_theme SpiceMonoFluent
   spicetify config color_scheme dark
   spicetify config inject_css 1 inject_theme_js 1 replace_colors 1
   spicetify apply
   ```

That completes the theme initialization.

---

## Part 2: Transparency & Window Tweaks (Windhawk)

Install **[Windhawk](https://windhawk.net/)** to enable transparent rendering and Windows 11 Mica/Acrylic backdrops.

### 1. Required Mod: `CEF/Spotify Tweaks`
Install **CEF/Spotify Tweaks** in Windhawk, open its **Settings**, and apply this configuration:

```yaml
showframe: false
showframeonothers: true
showmenu: true
showcontrols: true
transparentcontrols: true
transparentrendering: true
noforceddarkmode: true
forceextensions: true
blockupdates: true
ignoreminsize: true
playbackspeed: '1'
allowuntested: true
```

### 2. Window Backdrop Mod (Choose One)
- **Win32 UI Modernizer** *(Recommended for default Windows 11 look)* — Works out of the box and applies the default Windows 11 Mica backdrop with no extra tuning needed.
- **Translucent Windows** — Use this if you want full control over all backdrop types (Mica, Mica Alt, Acrylic, Blur, etc.).

> **Alternative tools:** **MicaForEveryone** and **DWM Blur Mica** also work, though keeping both mods inside Windhawk is recommended since **CEF/Spotify Tweaks** is required anyway. Whichever transparency tool you use, make sure **Extend frame into client area / window** is enabled so transparency spreads across the entire Spotify window.

---

## Features & Shortcuts

- **Dark / Light Mode Toggle:** Click the **Sun / Moon** icon in the top-right action bar. Right click allows you to select see through or Solid background.
- **Reload & Clear Cached RAM:** **Double-click** (or **`Ctrl+Click`**) the **Spotify** logo in the top-left titlebar.
- **Jump to Album:** Click the album artwork on the bottom-left of the Now Playing bar.
- **NPV Ambience:** Subtle album-art ambient glow behind the Now Playing View sidebar.
- **Show Spotify Code:** Right-click any track, album, or playlist → **Show Spotify Code** *(click the code to copy its link)*.
- **Auto-Detected Marketplace:** The Marketplace sidebar button appears automatically if Spicetify Marketplace is installed.

---

## Optional Tweaks (DevTools Console)

Most users won't need to touch these, but you can customize behavior live via the console (`Ctrl+Shift+I` if dev tools are enabled) — settings persist automatically:

```javascript
// Use solid Windows 11 colors if you are not using a transparency/Mica tool
SpiceMonoFluent.set("fluent", "mica", false);
// note this can already be done in the theme toggle, right click the theme toggle, and choose the solid background option.

// Reset all theme settings to defaults
SpiceMonoFluent.reset();
```

---

## Credits

- **Scannables** & **NPV Ambience** adapted from [OhItsTom](https://github.com/ohitstom/spicetify-extensions)
- Inspired by and based on:
  - **[Lucid](https://github.com/sanoojes/spicetify-lucid)** by Sachu
  - **[Fluent](https://github.com/williamckha/spicetify-fluent)** by Williamckha
  - **Mica** by AliCool
