# Alonzo's artifact vs our prototype — Part 3 (our prototype checked on screen)

This checks every "Our prototype" value in `ALONZO_ARTIFACT_DIFF.md` (Part 1) and `ALONZO_ARTIFACT_DIFF_PART2.md` (Part 2) against the **rendered** app. Both earlier reports took our side from source code only.

**Setup**
- **App:** our prototype at http://localhost:3000, already signed in, in the user's Chrome (Claude in Chrome), one tab. No credentials were entered.
- **Theme and device:** Dark Mode 2, set with the in-app selector on the device chooser. Body classes are `dark dark2`. iPad only.
- **Date:** 2026-12-10.

**Method**
- Each screen was captured with a zoomed screenshot.
- Values were read from the page DOM with `getComputedStyle`, read-only:
  - Colours are converted to hex.
  - `@0.3`-style suffixes and `oklab(…/ 0.3)` mean the colour at that alpha.
  - Nothing was sent anywhere and nothing in the app was modified.
- **Interaction:** only normal taps on the app's own controls.
- **Typed values:** only the fake value "Test1234", in Create Password, Camera Password and the camera Wi-Fi password. A mismatch on Create Password was produced by deleting one character, not by typing another value.
- **State changes:**
  - To read Restore / Delete, one mock recording was moved to Trash and then **restored**, so Today shows 23 recordings again. Delete was not pressed.
  - Filter chips, Border and Mic were switched back off afterwards.
  - "Restart" was used once to walk the Sami Cam path.
- **No code, config or existing file was changed.** No commits, no installs.

---

## 1 Corrections

Values in Part 1 or Part 2 that do **not** match the rendered app.

| Screen | Element | What the report said | What the app really shows (exact value) | Category |
|---|---|---|---|---|
| Global (G1, G3; 04–28 buttons, cards, inputs, popups; Part 2 §3 inputs) | `rounded-xl` radius | 12px | **14px**. `--radius` is 0.625rem (10px) and `--radius-xl: calc(var(--radius) + 4px)` (theme.css:52, 389). Applies to every primary and secondary onboarding button, the onboarding cards, the inputs on 21 / 22 / 26, the popup option buttons on 11–15, the Live view Off / Mic buttons and the toolbar buttons | shape |
| Global (38–43 header buttons, chips, dialogs) | `rounded-lg` radius | 8px (e.g. 38 "Back", Part 1 G-rows) | **10px** (`--radius-lg: var(--radius)`, theme.css:388). Applies to Back / Reset / Edit / Send log / Done, the "Trashed" chip, the "Today" date chip, the Reset dialog buttons, and the cards / popups on 31, 37, 40, 41 and 42 | shape |
| G1 (every primary button) | Primary button font weight | 400 | **500**. The base `button { font-weight: var(--font-weight-medium) }` in theme.css applies to every button without its own weight class | font |
| 32 Menu | Toolbar button radius | Ours `rounded-xl` = 12px vs Alonzo 14px (listed as a **shape difference**) | Ours renders **14px** (136×90px, `#5D6891`). **No radius difference**; Part 1 counted a difference that does not exist | shape |
| Part 2 §2, 39 Edit bar | "Clear" / "Select All" / "Unlocked" weight | 400 | **500** (same base `button` rule). Colour `#343D68`, text `#FFFFFF`, radius 4px are correct | font |
| 41 Settings, 43 Camera Settings | Slider "fill and thumb" | `#C9D9F2` for both | Fill **`#C9D9F2`** (4px tall) on a **`#343D68`** track. Thumb **`#FFFFFF`**, 20px circle, **2px `#C9D9F2` border**. The thumb is not filled with `#C9D9F2` | color |
| 26 Wi-Fi Password (iPad = CameraWifiPicker) | Input background | `#1E2656` (approx) | **`#293283`** (`bg-app-surface`), border 1px `#48527A`, radius 14px, 50px tall | color |
| 26 Wi-Fi Password (iPad) | Input type and show/hide icon (Part 2 §3: "`type="text"`… No show/hide password icon", for all inputs) | Text field, no eye icon | On iPad this screen is CameraWifiPicker, not NetworkPassword. Its field is **`type="password"`** (dots) and has a **show/hide eye button** (Lucide `Eye`, `#CED4E7`) on the right (CameraWifiPicker.tsx). The text-field / no-icon statement stays true for 21 and 22 | behavior |
| 25 Select Wi-Fi Network; Part 2 §3 "26 Wi-Fi Password (NetworkPassword.tsx)"; 27 Testing Wi-Fi Connection | Screens exist on iPad | Listed as iPad screens with values from WiFiSelection.tsx, NetworkPassword.tsx and WifiTestingScreen.tsx | **These three screens are not reachable on iPad (iOS).** Onboarding steps 13 / 14 / 15 are only routed on Android (OnboardingFlow.tsx:145 `samiCamWifiStep = isAndroid ? 13 : 23`, :106, :130). On iPad both camera paths use **CameraWifiPicker**: "Select Camera Wi-Fi" (28) → password popup → "Warning" → "Connecting Camera to Wi-Fi". So the Part 1 rows for 25 / 27 and the Part 2 §3 NetworkPassword table describe the Android build | behavior |
| Part 2 §1 | Wi-Fi network rows have a pressed state ("onboarding Wi-Fi rows (fill change)") | Defined on the onboarding Wi-Fi rows (WiFiSelection.tsx:64) | Correct in code, but **never on screen on iPad**: WiFiSelection is Android-only (row above). The Wi-Fi rows iPad shows (CameraWifiPicker) have **no** `active:` class, only `hover:bg-app-sunken`. On iPad the **only** visible pressed state is the home-screen Sami icon (`active:scale-95`) | button state |
| Part 2 §4, 08 Setup Guide | External-link icon colours | Two colours: `#FCEAAD` (SetupGuide.tsx:59) and `#FFC7BD` (:74) | SAMi-3 path shows **three**: `#FFC7BD` (Sami Complete Kit), `#FCEAAD` (Camera + Hub), **`#BFE3D9`** (Camera Only). Sami Cam path shows one: `#FCEAAD` (Sami Cam QR Code Guide). Still no difference with the artifact: none of these tokens is changed in Matt Mode | color |
| Part 1 23 Testing Camera Connection | Progress track | `#48527A` (approx) | Track **`#1E2656`** with a 1px `#FCEAAD` @30% border, 12px tall pill; fill **`#FCEAAD`**. Part 2 §4 already noted this; now confirmed on screen | color |

---

## 2 Confirmed

Everything else in these screens and groups matched the rendered app (text, Inter font, sizes, colours, shapes, states). The radius and weight corrections above apply throughout.

- **01 Choose a device:**
  - Android button and "View Analytics Dashboard →" are present (link `#CED4E7`, underlined).
  - The 3-option selector is a `#343D68` pill; the selected option is `#1E2656`.
- **02 iPad home:** the Sami icon is the only element with `active:scale-95`.
- **03 Splash:** `#293891`.
- **04 Welcome:**
  - Logo `Sami_symbol_white.svg`, 112px. Title "Welcome to Sami", Inter 36px / 500, `#FFFFFF`.
  - Info card `#1E2656` with pink text `#FFC7BD`.
  - "Configure My Sami Camera" is `#C9D9F2` / `#293283`, 448px wide.
  - "Learn More About Sami" is a filled `#48527A` button.
  - Background solid `#293283`, everything centred.
- **Stepper (05–24):**
  - 28px circles. Active `#FFC7BD` / `#293283`; done `#BFE3D9` with a check; inactive `#48527A` / `#CED4E7`.
  - Labels 16px / 500: active `#FFC7BD`, others `#CED4E7`.
  - Same on every onboarding screen walked.
- **05 Disclaimers:**
  - Cards `#1E2656`, 448px wide, 1px `#FCEAAD` @30% border. Body text `#CED4E7`.
  - Toggles: off `#5D6891`, on `#C9D9F2`.
  - Terms / Privacy links `#C9D9F2`, underlined.
  - Continue: disabled `#C9D9F2` at opacity 0.5, then enabled at opacity 1. Cancel `#CED4E7`, no underline.
  - The analytics checkbox is unchecked by default.
- **07 Which camera:**
  - Icon card `#1E2656` with a 2px `#FCEAAD` border. Option name bars `#1E2656`.
  - Continue is disabled until a camera is chosen. "Go Back" `#CED4E7`.
- **08 Setup Guide:**
  - Cards `#1E2656`. The QR card texts "Sami Cam QR Code Guide" / "Setup your Sami Cam by scanning its QR code" are as reported.
- **09 Verify Camera is Ready:**
  - SAMi-3: "Light is green" is `#C9D9F2` / `#293283` (not green). "Having trouble" is a **filled** `#48527A` button, not a link.
  - LED and Pro-tip cards `#1E2656`.
  - Sami Cam variant: "I heard "Hello"" (primary) and "Didn't hear the voice message?" (filled `#48527A`).
- **10, 13, 18, 19, 20 (buttons and links):** primary `#C9D9F2`, secondary `#48527A`, text links `#CED4E7` with no underline. Headings Inter 30px / 500.
- **Popups 11, 12, 14, 15:**
  - Card `#1E2656`, 16px radius, 2px `#FCEAAD` @30% border.
  - Title Inter 20px / 500. Option buttons `#48527A`, 50px tall (`py-3`).
  - 15 body: "Sami uses Bluetooth to find and connect to your Sami Cam."
- **16 Scan QR:**
  - Heading "Scan the QR code"; helper "Find the QR code on the sticker on the back of your Sami Cam."
  - Flash / Album / Enter code manually `#48527A`; Go Back `#CED4E7`.
- **17 Not a Sami Cam Code:**
  - Heading and card text "…doesn't belong to a Sami Cam…" as reported.
  - Scan Again `#C9D9F2`; "I have a SAMi-3" `#CED4E7`, no underline.
- **21 Create Password (typed "Test1234"):**
  - Text visible (`type="text"`), typed text `#FFFFFF`, field `#1E2656`.
  - Borders: `#FCEAAD` @30% when empty and when filled, `#FCEAAD` when focused.
  - Placeholders gray-500 (`oklch(0.551 0.027 264.364)`).
  - Labels `#CED4E7`; "(required)" 12px `#FFC7BD`; hint counter "(0/30)" 12px `#CED4E7`.
  - Confirm goes from opacity 0.5 to 1 when the two fields match.
  - Mismatch: both password fields turn `#FFC7BD` and "Passwords do not match" shows in `#FFC7BD` 16px.
- **22 Camera Password (typed "Test1234"):**
  - Field `type="text"`, `#1E2656`, focus border `#FCEAAD`, no eye icon.
  - "Forgot password?" `#C9D9F2`, underlined. Continue enabled after typing.
  - After the (simulated) failed attempt: border `#B85555`, banner `#B85555` @20% with a `#B85555` @50% border, text "Wrong password. Please try again." `#F08080`.
- **24 Camera connected:** "Set up Wi-Fi" `#C9D9F2`; "Continue with Ethernet cable" `#48527A`.
- **28 Select Camera Wi-Fi:**
  - Card `#1E2656`. Selected row `#48527A`; selected name `#C9D9F2`, weight 600; check `#C9D9F2`. This resolves the Part 1 approx.
  - "Join another network…" `#C9D9F2`, no underline. Cancel `#48527A`; Select `#C9D9F2`.
- **26 Wi-Fi Password (CameraWifiPicker):**
  - Connect `#C9D9F2`: opacity 0.5 when empty, 1 after typing; 48px tall. Back `#48527A`.
  - **Focused border stays `#48527A`.** `dark:border-app-dk-border-strong` wins over `focus:border-app-blue-accent`, so there is no visible focus colour. This confirms what Part 2 suspected.
  - Error: border `#B85555`, banner as on 22, text "Incorrect password. Please try again." `#F08080`.
- **29 Live view:**
  - Side panel `#293283`.
  - "Off" and Mic-off `#5D6891`, 88×80px, radius 14px.
  - Slider tracks `#5D6891`; motion fill `#BFE3D9`; alarm fill `#FFC7BD`.
- **30 Mic on:** `#BFE3D9` with icon and label `#293283`.
- **31 Device Network Status:**
  - Title Inter 24px / 600; card `#1E2656`.
  - OK `#C9D9F2`, 600.
- **32 Menu:**
  - Bar `#293283`; buttons `#5D6891`.
  - Active (Border on): `bg-app-cyan` = **`#C9D9F2`** with icon and label `#293283`.
- **33 Clock:**
  - Background `#000000` (`bg-black`).
  - Digits Inter 280px / 700, `#99A1C0`. They reach that colour after the 1.5s `cyanFadeIn`; mid-animation they read `#8D9BBC`.
- **34 Border:** overlay `#C9D9F2` at 50% (`var(--app-border-overlay)`).
- **37 Out of Storage:**
  - Title Inter 24px / 600; card `#1E2656`.
  - "Go to Settings" and "Manually manage storage" `#C9D9F2`; "Turn on Automatic-Deletion" `#B85555`.
- **38 Recordings:**
  - Top panel and filter bar `#0D1237`.
  - Back / Edit `#343D68`, `#FFFFFF`.
  - Chips `#343D68` with text `#CED4E7`. Alarmed–Collapse are already pills; Trashed is `rounded-lg`.
  - "Today" date chip `.date-chip` `#293283`. Rows `#1E2656`.
- **39 Recordings Edit and Part 2 §2:**
  - Bar `#0D1237`. "1 selected" `#FFFFFF` 16px / 500.
  - Lock `#FFC7BD` with gray-900 text. Alarm `#FCEAAD` / `#293283`. Trash `#B95555` / `#FFFFFF`. All 4px.
  - Disabled (0 selected): `#343D68` / `#CED4E7`.
  - Restore `#BFE3D9` / `#293283`; Delete `#B85555`.
  - Checkbox checked: `#C9D9F2` fill and border, check `#293283`. Unchecked: 2px gray-400. Both 4px.
  - Done `#B85555`.
- **40 Help:**
  - "Looking for help?" Inter 48px / 700.
  - Links `#C9D9F2`; Back / Send log `#343D68`; card `#1E2656`.
- **41 Settings:**
  - Header bar `#0D1237`. Back / Reset `#343D68`, `#FFFFFF`.
  - Camera Settings `#C9D9F2` / `#293283`, 4px.
  - Section cards `#1E2656`.
  - Toggle off `#5D6891` (white knob); on `#C9D9F2` (knob `#293283`).
  - Alarm Sound A–F: selected `#C9D9F2` / `#293283`, others `#48527A` / `#FFFFFF`, 4px outer corners.
  - −/+ `#343D68`, 32px, 4px.
- **42 Reset:**
  - Dialog `#1E2656`, 700px wide.
  - Reset User / App Settings `#343D68`, 600.
  - Erase All Content `#B85555`. Cancel `#C9D9F2`, 18px / 600.
- **43 Camera Settings:**
  - Back `#343D68`. Edit / Change `#C9D9F2` / `#293283`, 4px.
  - Segmented selected option `#C9D9F2` / `#293283`, others `#48527A`: Night Vision Off/On/**Auto**/Auto+, IR Off/On/**Auto**, Record Mode Never/**Motion Only**/Everything.
- **Pressed states (Part 2 §1):**
  - The page's loaded stylesheets contain only these `:active` rules: `active:scale-95`, `active:cursor-grabbing`, `active:bg-app-content/10`, `dark:active:bg-app-dk-border-strong`.
  - Two more come from `src/app/components/ui/sidebar.tsx` (`active:bg-sidebar-accent`, `active:text-sidebar-accent-foreground`). That component is not imported by any screen, so they never render.
  - `-webkit-tap-highlight-color: transparent` is set on `html`.
  - No other control has a pressed style. This confirms Part 2, with the Wi-Fi-row correction in section 1.

---

## 3 New differences found on screen

These on-screen details are not in Part 1 or Part 2. Each says whether the artifact side is known.

| Screen | Element | Our prototype (rendered) | Note | Category |
|---|---|---|---|---|
| 26 → after Connect (iPad camera Wi-Fi) | "Warning" popup | Card `#1E2656`, 1px `#343D68` border, 16px. Title "Warning", Inter 20px / 600. Text: "You are moving the Sami camera to the "Sami-5G" network with the password "Test1234". If this is incorrect…". Actions: "Continue" and "Edit password" `#C9D9F2` / 600, "Cancel" `#B95555` (CameraWifiPicker.tsx:271) | Not in either report; the artifact was not checked for it. It shows the typed password in clear text | text |
| 27 (iPad) | Wi-Fi testing screen | On iPad the step after Warning is the CameraWifiPicker overlay "Connecting Camera to Wi-Fi" (CameraWifiPicker.tsx:321, `h2 text-xl font-semibold`), not WifiTestingScreen's "Testing Wi-Fi Connection" | Part 1 row 27 refers to the Android screen | text |
| 28 / 26 popups | Card border | 1px `#343D68` around the Select Camera Wi-Fi and Wi-Fi Password cards; 16px radius | Not listed before. Artifact value unknown | color |
| 38 Recordings | Active filter chips | Alarmed `#FCEAAD` / `#293283`; Locked `#FFC7BD` / gray-900; 20s+ `#BFE3D9` / `#293283`; 24hrs `#C9D9F2` / `#293283` | Only inactive chips were compared before. Alonzo's `app.html` rule recolours chips with `dark:bg-app-sunken`, so his active chips may differ (not checked) | color |
| 39 Edit bar | Top border | 1px `#343D68` line above the bottom bar | Not listed before. Artifact value unknown | color |
| 10 Access Permissions | Icon card shape | **Circle** (`rounded-full`) with a 2px `#BFE3D9` border, while other screens use 16px rounded squares | Shape not described before. In the artifact Matt replaced several icons with the Sami symbol (not checked here) | shape |
| 24 Camera connected | Icon card | **Solid `#BFE3D9` fill**, no border, 16px; icon `#293283` | Not described before | color |
| 22 Camera Password | Field width | 260px (narrower than the 448px buttons) | Not described before. Artifact width not checked | position |
| 29 Live view | Timestamp chip | `#5B6C7F` at 40% with backdrop blur, 10px radius, white text "2026/12/10 …" | Part 2 already says this chip is the same in the artifact; listed here only for the exact value | — |

---

## 4 Not verified

- **25 Select Wi-Fi Network and the NetworkPassword screen.** These are Android-only routes (section 1), so they cannot appear in the iPad build. Their Part 1 / Part 2 values remain code-only. Not checked on an Android device.
- **35 Motion and 36 Lock.** Tapping "Motion" or "Lock" in the toolbar changed nothing on screen: no red motion circle and no dimmed view. They may need motion in the video, or a press-and-hold. The Part 1 "no differences" rows for 35 / 36 are not confirmed on screen.
- **Pressed states were not seen held down.** Claude in Chrome cannot hold the mouse button down while taking a screenshot. Pressed behaviour was confirmed from the loaded stylesheets (section 2), not by watching a press.
- **Live-view "Off" press-and-hold ("HOLD").** Not exercised; it needs a hold. The Off button also had `cursor-not-allowed` in this state.
- **06 pick-shaped nav.** Ours has no separate screen 06; it is the same as 05.
- **Recordings playback, alarm-firing states and Mic volume 0.** Not opened.
- **Sami Cam "Enter the camera code" popup.** It was opened (UID field, 24-character hint, Continue disabled), but no UID was typed: only "Test1234" was allowed, and only in password fields. So the paths after a valid UID were not walked.
- **Hover:** ignored, as requested. Some readings were taken with the desktop pointer over a control; those hover-only colours (for example `#48527A` on a Camera Wi-Fi row) were discarded.
- **Gray tokens** (gray-400, gray-500, gray-600, gray-900) are reported as their OKLCH values from the browser. Their hex equivalents stay **approx**.
