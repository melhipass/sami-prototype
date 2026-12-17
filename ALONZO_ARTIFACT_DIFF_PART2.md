# Alonzo's artifact vs our prototype — Part 2 (pressed states, edit bar, inputs, approx values)

This follows `ALONZO_ARTIFACT_DIFF.md` and uses the same sources and baseline:

- **Alonzo's artifact:** version 1796939948-c25b, theme Matt Mode 1, viewed in Claude in Chrome on 2026-12-10, one tab.
- **Our prototype:** Dark Mode 2.
  - Hex values for our side come from `src/styles/theme.css`.
  - Hex values for Alonzo's side come from his Matt Mode token block (main CSS) and `<style id="matt1-baby-blue-buttons">` (in `app.html`).
- **"sampled":** the colour was read from a lossless PNG capture of the rendered artifact. The reader was a small pure-Python PNG decoder in the session scratchpad; no script ran inside the artifact. Downscaling can shift a value by ±1, so `#1A2266` is read as `#1B2266`.
- **Our prototype was not run on screen.**
  - Chrome had only the artifact tab, and localhost:3000 needs a login. No credentials were entered.
  - Everything on our side comes from the code.
- **Line numbers:** `App.tsx` = `src/app/App.tsx`; other components are in `src/app/components/`.

---

## 1 Pressed states

**How it was checked:**
- **Code:** searched every `.tsx`/`.css` for `active:`, `:active`, `onPointerDown`, `onTouchStart`, `onMouseDown`, `whileTap` and `scale-` transforms. Also checked Tailwind 4.1.12 hover handling and the compiled CSS of both builds.
- **Browser:** the Claude in Chrome tool has no "mouse down and hold" action. It can only click, or drag (press, move, release), and it can't take a screenshot while the button is held. **So no pressed-state screenshot could be taken in the artifact.**
  - The artifact's behaviour was established from its CSS and JS instead.
  - Both builds compile to the **same four `:active` rules** (`active:scale-95`, `active:bg-app-content/10`, `dark:active:bg-app-dk-border-strong`, `active:cursor-grabbing`).
  - Alonzo's Matt Mode CSS and his `app.html` style block add **no `:active` rules**.
  - His JS bundle has the same four `active:` classes as ours, and no `whileTap` / `onPointerDown`.

**Facts that apply to every row:**
- **No system tap flash:** both builds set `-webkit-tap-highlight-color: transparent` on `html` (Tailwind preflight). Elements without an `:active` style show no visual feedback at all while pressed.
- **Our `hover:` classes do nothing on iPad:** Tailwind 4 compiles every `hover:` class inside `@media (hover:hover)`. That is false on touch devices.
- **Alonzo's own `:hover` rules work differently:**
  - These are `#D8E8F8` on baby-blue buttons and filter chips, and `#AAD8CB` on the green Verify button.
  - They sit in `app.html` at top level, **not** inside `@media (hover:hover)`.
  - On iOS Safari, tapping a button usually leaves `:hover` applied until the user taps elsewhere ("sticky hover"). In the artifact these buttons may therefore turn `#D8E8F8` / `#AAD8CB` **after** a tap. That is not a real pressed state (not verified on a device).

| Element type | Our prototype (value + file/line, or "none") | Alonzo's artifact | Category |
|---|---|---|---|
| Primary buttons (`bg-app-navy`: Continue, Confirm, Connect, Go to Settings, Scan Again, Set up Wi-Fi) | **none**. Only `hover:bg-app-navy-700`, which is inside `@media (hover:hover)` (e.g. WelcomeScreen.tsx:40, DisclaimerScreen.tsx:163, CreatePassword.tsx:153) | **no visible pressed state**: no `:active` rule; `.matt1 button.bg-app-navy` sets no hover or active | button state |
| Green primary "Light is green" (screen 09) | **none** (PowerConnection.tsx:147) | No `:active`. Top-level `:hover` `#AAD8CB` (`.matt1 button.light-green-btn:hover`): possible sticky colour after a tap, not a pressed state | button state |
| Secondary filled buttons (`bg-app-sunken`: Search Again, Continue with Ethernet cable, Back, Enter code manually, Flash/Album) | **none**; `hover:` only (e.g. NetworkCheck.tsx:142, CameraConnected.tsx:34, ScanQR.tsx:58) | **no visible pressed state** | button state |
| Text links (Go Back, Exit Setup, I have a SAMi-3, Learn More, Having trouble, Forgot password?) | **none**; `hover:text-app-content` only (e.g. LocationExplainer.tsx:38, PasswordManagement.tsx:80) | **no visible pressed state** | button state |
| Toolbar buttons (Clock, Border, Motion, Lock, Recordings, Help, Settings) | **none** (App.tsx:3848, 3874, 3892, 3906, 3914, 3922, 3932) | **no visible pressed state** | button state |
| Live-view "Off" (alarm) button, press-and-hold | No pressed colour. Holding shows the label "HOLD" instead of "On" (App.tsx:3707, `isHoldingAlarm`, App.tsx:1318) and a hold hint (App.tsx:660) | Same JS ("HOLD" in the bundle) and same behaviour; colour not checked under a held press | behavior |
| Mic button (live view) | **none** (App.tsx:3808) | **no visible pressed state** | button state |
| Header buttons Back / Reset / Edit / Send log / Done | **none**; `hover:` only (App.tsx:2286, 2304; SettingsScreen.tsx:813, 830, 2100; RecordingsScreen.tsx:886, 919) | No `:active`. Top-level `:hover` `#D8E8F8` on the baby-blue ones (`.matt1 button.dark\:bg-app-sunken.text-white:hover`): possible sticky colour after a tap | button state |
| Filter chips (Alarmed, Locked, 20s+, 24hrs, Collapse, Trashed) | **none**; `hover:` only (RecordingsScreen.tsx:959–963, 1020, 1053) | No `:active`. Top-level `:hover` `#D8E8F8` (`div.bg-app-surface.py-2.px-6.border-b button.dark\:bg-app-sunken:hover`): possible sticky colour after a tap | button state |
| Segmented selectors (Alarm Sound A–F, Night Vision, IR Illuminator, Record Mode) | **none**; `hover:bg-app-muted` only (SettingsScreen.tsx:1270–1276, 2196–2202) | **no visible pressed state** | button state |
| Toggles (Settings, disclaimers) | **none**; `transition-colors` only (e.g. SettingsScreen.tsx:1602) | **no visible pressed state** | button state |
| Slider −/+ buttons | **none**; `hover:` only (SettingsScreen.tsx:2252, 2260) | **no visible pressed state** | button state |
| Live-view volume slider thumb | `active:cursor-grabbing` (App.tsx:3624): cursor only, invisible on touch | Same class, invisible on touch | button state |
| Popup option buttons (Allow / Don't Allow / Do Not Allow, Reset User/App Settings, Cancel) | **none** (OnboardingFlow.tsx:415–497; SettingsScreen.tsx:1774, 1789, 1812) | **no visible pressed state** | button state |
| Wi-Fi network rows (Select Wi-Fi Network, onboarding) | **Defined:** `active:bg-app-content/10 dark:active:bg-app-dk-border-strong` (WiFiSelection.tsx:64). In Dark 2: row fill `#48527A` while pressed, for rows that are not selected | Same class, so the token resolves to `#545D9E` while pressed. Not seen on screen (no hold possible) | color |
| Camera Wi-Fi rows (Select Camera Wi-Fi) | **none** (CameraWifiPicker.tsx) | **no visible pressed state** | button state |
| Recording list rows | **none**. `hover:bg-app-sunken` only (RecordingsScreen.tsx:1609). Touch handlers drive swipe and long-press (RecordingsScreen.tsx:1162, 1249, 1598–1604) but change no colour on press | **no visible pressed state** (same JS) | button state |
| Checkboxes (Recordings edit, Disclaimer consent/terms) | **none** (RecordingsScreen.tsx:1613–1622; DisclaimerScreen.tsx:123–136) | **no visible pressed state** | button state |
| iPad home "Sami" app icon | **Defined:** `active:scale-95` (App.tsx:2100), scales to 95% while pressed | Same class, scales to 95% | shape |
| Settings title (3-second hold opens the QC section) | Hidden gesture with no visual (SettingsScreen.tsx:821–825; App.tsx:1903) | Same JS | behavior |

**Summary for section 1:** both builds have the same pressed states: only the iPad home icon (scale 95%) and the onboarding Wi-Fi rows (fill change). Every other control type has **no pressed state** in either build. The only difference is Alonzo's top-level `:hover` colours, which may linger after a tap on iPad.

---

## 2 Recordings Edit mode bottom bar

- **Ours:** RecordingsScreen.tsx:1736–1897, Dark Mode 2 values.
- **Alonzo's:** screen 39 with one row selected; the colours were sampled.
- **Shape:** all buttons are `px-4 py-1.5 rounded` (4px) except where stated.

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Bar background | `bg-app-surface` = `#0D1237` (RecordingsScreen.tsx:1738) | `#0E1236` (sampled). The `:has()` rule sets `--app-surface:#0E1236` on the whole Recordings view | color |
| Selection text | "1 selected", `text-app-content` `#FFFFFF`, 16px / 500 (RecordingsScreen.tsx:1742) | "1 selected", `#EEF6FD` | color |
| "Clear" / "Select All" / "Unlocked" colour | `#343D68` background, `#FFFFFF` text, weight 400 (RecordingsScreen.tsx:1749, 1758, 1768) | `#EEF6FD` background (sampled), `#293283` text, weight 600 | color |
| "Clear" / "Select All" / "Unlocked" shape | `rounded` (4px), `px-3 py-1.5` | Pill (999px). These buttons carry the class `bg-app-navy`, so `.matt1 button.bg-app-navy { border-radius: 999px }` applies | shape |
| "Lock" (enabled) | `#FFC7BD` background, `text-gray-900` (≈`#101828`, approx), `ring-1 #6B7280` in light only; Lock icon; `rounded` 4px (RecordingsScreen.tsx:1833–1837) | `#FFC7BD` (sampled), dark text, 4px rounded rectangle. **Same** | — |
| "Alarm" (enabled) | `#FCEAAD` background, text `text-app-gray-panel` = `#293283`; 4px (RecordingsScreen.tsx:1851–1855) | `#FCEAAD` (sampled); text `--app-gray-panel` = `#1B2266` | color |
| "Trash" (enabled) | `#B95555` background (`dark:bg-[#B95555]`), `#FFFFFF` text; 4px (RecordingsScreen.tsx:1889–1893) | `#B95555` (sampled `#B95655`), white text, 4px. **Same** | — |
| "Restore" (Trashed section) | `#BFE3D9` background, text `dark:text-app-dk-panel` = `#293283`; 4px (RecordingsScreen.tsx:1795–1799) | Same classes, so `#BFE3D9` with text `#1B2266` (`--app-dk-panel`). Not rendered (the Trashed view was not opened) | color |
| "Delete" (Trashed section) | `#B85555` background, white text; 4px (RecordingsScreen.tsx:1811–1815) | Same: `#B85555`. Not rendered | — |
| Action buttons, disabled (0 selected) | `bg-app-sunken` `#343D68`, text `#CED4E7`, `cursor-not-allowed` | Tokens resolve to `#1B2266` / `#A5AADD`. Not seen (the capture was taken with 1 selected) | color |
| Checked checkbox | 24px, `rounded` 4px, 2px border `#C9D9F2` (`border-app-blue-accent-b`), fill `#C9D9F2` (`bg-app-navy`), check `#293283` (`dark:text-app-on-navy`) (RecordingsScreen.tsx:1614–1621) | Border and fill `#FFC7BD` (sampled), check `#293283`, 4px | color |
| Unchecked checkbox | 2px border `border-gray-400` (Tailwind 4 gray-400 ≈ `#99A1AF`, approx), transparent | Same class; sampled `#8F98AA` (blended at the edge) | — |

Rows marked "—" have no difference and are not differences.

Pink / yellow / red / baby-blue check against the expected look in the brief:
- **Lock** pink rounded rectangle ✔.
- **Alarm** yellow ✔.
- **Trash** red ✔.
- **Clear / Select All / Unlocked** `#EEF6FD` pills ✔.
- **Checked checkbox** pink fill with check ✔.

---

## 3 Inputs (typed text)

- **Artifact:** the fake values "Test1234" and "Test hint" were typed on screens 21, 22 and 26, plus "Test12349" in Confirm to trigger the mismatch error. Nothing was submitted.
- **Ours:** all from code (not run).
- **Shared by all inputs on both sides:**
  - `type="text"`, so the typed value is **visible in clear text**.
  - **No show/hide password icon.**
  - 16px text (inherited), `rounded-xl` (12px): Alonzo's pill rule targets only buttons, so inputs keep 12px.

### 21 Create a camera password (CreatePassword.tsx:101–146)

| Item | Our prototype | Alonzo's artifact | Category |
|---|---|---|---|
| Typed text colour | `#FFFFFF` (`text-app-content`) | `#EEF6FD` (token); seen as near-white | color |
| Placeholder | "Enter password" / "Confirm password" / "Password hint (e.g., my first pet's name)", `placeholder-gray-500` (≈`#6A7282`, approx) | Same texts and class | — |
| Field background | `#1E2656` (`bg-app-card`) | `#232B78` | color |
| Border: empty, not focused | `border-app-amber/30` = `#FCEAAD` at 30% | Same token value (`--app-amber` is not overridden in Matt Mode); seen as a muted lavender line | — |
| Border: focused | `#FCEAAD` (`focus:border-app-amber`) | `#FCEAAD`: yellow outline seen on the focused field | — |
| Border: filled, not focused | Same as empty (`#FCEAAD` 30%) | Same, seen | — |
| Error state | Border `#FFC7BD` (`border-app-alert`) on **both** password fields, plus a message in `#FFC7BD`, 16px, under the hint counter. Messages: "Passwords do not match", "Password must contain at least one capital letter", "Password must contain at least 4 letters", "Password must contain at least 2 numbers" (CreatePassword.tsx:8–20, 44–66, 143–145). Shown live while typing | Same: "Passwords do not match" in pink, and both fields got pink borders when Confirm was "Test12349" | — |
| Labels | "Password:" with "(required)" (12px, `#FFC7BD`); "Password Hint:" with "(optional)" (12px); label colour `#CED4E7` | Same texts; "(required)" pink; label colour `#A5AADD` | color |
| Hint counter | "This will help you remember your password (0/30)", 12px, `#CED4E7`; `maxLength={30}` | Same text; it showed "(9/30)" after "Test hint"; colour `#A5AADD` | color |
| Confirm: disabled → enabled | Enabled when the password is valid **and** both fields match. Disabled: `#C9D9F2` at 50% opacity → enabled: `#C9D9F2`, `#293283` text, 12px radius (CreatePassword.tsx:150–156) | Same rule. Disabled: `rgba(238,246,253,.14)` with `#A5AADD` text → enabled: `#FFC7BD`, `#293283`, weight 600, pill. It switched to pink after "Test1234" ×2 | button state |

### 22 Camera Password (PasswordManagement.tsx:53–93)

| Item | Our prototype | Alonzo's artifact | Category |
|---|---|---|---|
| Typed text colour | `#FFFFFF` | `#EEF6FD` | color |
| Placeholder | "Enter password", `placeholder-gray-500` | Same | — |
| Field background | `#1E2656` | `#232B78` | color |
| Borders: empty / focused / filled | `#FCEAAD` 30% / `#FCEAAD` / `#FCEAAD` 30% | Same; the yellow focus outline was seen | — |
| Error state | After a wrong password (`showError`): border `#B85555`, plus a banner with `#B85555` at 20% background, `#B85555` at 50% border, and `#F08080` text "Wrong password. Please try again." (PasswordManagement.tsx:58–62) | Same code; **not triggered** (it needs a submit) | — |
| "Forgot password?" link | `#C9D9F2`, underlined (PasswordManagement.tsx:80) | `#FFC7BD`, underlined (token `--app-blue-accent-b`) | color |
| Continue: disabled → enabled | Enabled at ≥5 characters (PasswordManagement.tsx:88). `#C9D9F2` 50% → `#C9D9F2` | Same threshold. G2 disabled style → `#FFC7BD` pill, enabled after "Test1234" | button state |

### 26 Wi-Fi Password (NetworkPassword.tsx:21–70)

| Item | Our prototype | Alonzo's artifact | Category |
|---|---|---|---|
| Popup title | Wi-Fi icon plus the selected SSID in an `h2` (NetworkPassword.tsx:23–26) | Wi-Fi icon only, with an empty title. The artifact opens step 14 directly with no network chosen, so this comes from the artifact's navigation, not a design change | behavior |
| Typed text colour | `#FFFFFF` | `#EEF6FD` | color |
| Placeholder | "Enter password", `placeholder-gray-600` (≈`#4A5565`, approx) | Same | — |
| Field background | `#1E2656` | `#232B78` | color |
| Border: not focused | `dark:border-app-dk-border-strong` = `#48527A` | `#545D9E` (token) | color |
| Border: focused | Class `focus:border-app-blue-accent-b` = `#C9D9F2` | Token `#FFC7BD`, but the focused field showed **no visible pink border**; it looked the same as unfocused (approx). The `dark:` border class may win over `focus:` because of specificity. The same would apply to ours; not verified on our side | color |
| Error state | Border `#B85555` plus the banner "Incorrect password. Please try again." (`#F08080`) (NetworkPassword.tsx:31–35) | Same code; **not triggered** | — |
| Connect: disabled → enabled | Enabled at ≥1 character. `#C9D9F2` 50% → `#C9D9F2`, 12px radius, `py-3` (NetworkPassword.tsx:56–62) | G2 disabled style → `#FFC7BD` pill, enabled after "Test1234" | button state |
| Back button | `#48527A`, 12px radius (NetworkPassword.tsx:64) | `#1B2266`, pill | color |
| Auto-focus | `autoFocus` | Same code. The field was clicked before typing, so auto-focus was not confirmed | — |

---

## 4 Resolved approx values

Values from Part 1 that were marked approx, now exact. They come from the Matt Mode token block or the `app.html` rule, and are confirmed by sampling where noted.

| Part 1 screen / element | Exact value in the artifact | Source |
|---|---|---|
| G7 / 05: stepper inactive fill | `#1B2266` | `--app-sunken` (inactive step is `dark:bg-app-sunken`, OnboardingStepper.tsx:25); sampled `#1A2266` |
| 05 card body text | `#A5AADD` | `dark:text-app-content-faint` (DisclaimerScreen.tsx:76) |
| 05 / 07 / 08 / 09 / 40 / 41 cards, option cards, LED and Pro-tip cards, Help card, Settings sections | `#232B78` | `--app-card`; sampled `#232B79` on 05, 08, 40, 41 |
| 05 / 41 toggle "off" track | `#6871AA` | `--app-toggle-off` (Settings uses `.toggle-off-track`, theme.css:347); sampled `#6871AA` |
| 11, 12, 14, 15 popup buttons; 16 Flash/Album/Enter code; 18, 19, 20 Search Again; 24 Continue with Ethernet; 25/28 Cancel; 26 Back; 42 Reset User/App Settings | `#1B2266` | `--app-sunken` |
| 11–15, 25, 26, 28, 31, 37, 42 popup / dialog cards | `#232B78` | `--app-card` |
| 21 / 22 / 26 inputs | `#232B78` background | `--app-card` |
| 22 "Forgot password?" | `#FFC7BD` | `--app-blue-accent-b` |
| 23 progress track | `#232B78`, fill `#FCEAAD` | Track is `bg-app-mint` (ConnectivityTest.tsx:45; Matt `--app-mint:#232b78`); sampled `#232B79` / `#FCEAAD`. Ours: track `#1E2656` + `#FCEAAD` 30% border |
| 25 Wi-Fi / Location toggles (on) | `#FFC7BD` | sampled `#FFC7BD` |
| 25 / 28 "Join another network…" link | `#FFC7BD` | `--app-blue-accent-b` / `--app-link` |
| 29 / 32 "Off", Mic-off, toolbar buttons | `#495197` | `--app-dk-track`; sampled `#495197` |
| 33 Clock background / digits | `#293283` / `#A5AADD` | `--app-surface`, `.clock-scope --app-blue-accent`; sampled `#2A3283` / `#A5AADD` |
| 38 filter chips (incl. "Trashed") | `#EEF6FD` background, `#293283` text, weight 600, pill | `div.bg-app-surface.py-2.px-6.border-b button.dark\:bg-app-sunken` (`app.html`); sampled `#EEF6FD` |
| 38 "Edit" button | `#EEF6FD`, `#293283`, weight 600, pill | `.matt1 button.bg-app-navy` + `.matt1 button.dark\:bg-app-sunken.text-white` |
| 38 recording rows | `#232B78` | `--app-card`; sampled `#232B79` |
| 38 / 39 Recordings top panel, filter bar, bottom bar | `#0E1236` | `:has()` rule; sampled `#0E1236` |

**Corrections to Part 1, found while resolving:**
- **08 external-link icons:** there is **no difference**. They use `text-app-amber` `#FCEAAD` (SetupGuide.tsx:59) and `text-app-alert` `#FFC7BD` (SetupGuide.tsx:74). Neither token is overridden in Matt Mode. Part 1 wrongly listed `#C9D9F2` vs `#FFC7BD`.
- **29 Live view side panel:** this **is** a difference. Ours `dark:bg-app-dk-panel` = `#293283`; Alonzo `--app-dk-panel` = `#1B2266` (sampled `#1A2266`). Part 1 said the panel was the same.
- **29 "date chip":** the `.date-chip` rule styles the **"Today" date chip in the Recordings list** (ours `#293283`, Alonzo `#1B2266`), not the Live view timestamp. The Live view timestamp overlay has no difference.
- **39 "Header bar" (RecordingsScreen.tsx:954):** line 954 is the **filter bar**. The whole Recordings view (top panel at RecordingsScreen.tsx:875, the filter bar and the edit bottom bar) uses `#0E1236`.

**Still approx:**
- Icon / heading vertical positions (05, 07, 09, 10, 13, 16, 17, 21, 24). The CSS gives `padding-top:120px`, but the final offset depends on layout, so the Part 1 positions stay approx.
- Selected-network name and check colour on 25 / 28. Not sampled; expected `#FFC7BD`.
- Focused border on 26 (see section 3).
- `text-gray-900` / `gray-400` / `gray-500` / `gray-600` hex equivalents. Tailwind 4 defines these in OKLCH, so the hex values are conversions.

---

## 5 Not verified

- **Our prototype was not run.** localhost:3000 was not open in Claude in Chrome and needs a login, so none was entered. Every "Our prototype" value is from code.
- **No pressed-state screenshots in the artifact.** The browser tool can't hold the mouse down while taking a screenshot. Pressed behaviour on both sides was established from the compiled CSS and JS, which have the same four `:active` rules and no Matt Mode `:active` rules.
- **Sticky `:hover` after a tap** (`#D8E8F8`, `#AAD8CB`) is inferred from iOS Safari behaviour, not observed on a device.
- **States not triggered in the artifact:**
  - The bottom-bar disabled state (0 selected) and the Trashed-section Restore / Delete.
  - The error banners on 22 and 26 (they need a submit).
  - Auto-focus on 26.
- **Fake values typed in the artifact** ("Test1234", "Test hint", "Test12349") stay only in that browser tab's live state. Nothing was submitted or saved. The artifact was not changed.
