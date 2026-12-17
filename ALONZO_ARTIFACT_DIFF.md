# Alonzo's artifact vs our prototype — screen-by-screen diff

- **Alonzo's artifact:** "Sami Prototype — Matt Mode screen by screen" (https://claude.ai/artifact/4Um7sXYxCFA4ELspxcqAcU), version 1796939948-c25b, viewed in Claude in Chrome on 2026-12-10, theme **Matt Mode 1** (`matt1`).
- **Our prototype:** the working copy of this repo, iPad layout, theme **Dark Mode 2** (`dark2`). Dark Mode 2 is the baseline because Matt Mode 1 is built on it: the root classes are `dark dark2 matt1`, and Alonzo's CSS only overrides tokens on top of Dark Mode 2.
- **How it was compared:**
  - Alonzo's side was read from the rendered screens (zoomed screenshots), plus the artifact's own files: `app.html`, the `<style id="matt1-baby-blue-buttons">` block, the main CSS and the page JS chunk. The JS and CSS were diffed against our Dec 8 Local Review Build, which is the same code as this repo.
  - Our side was read from the source code. The local dev server (localhost:3000) sits behind a login gate and was not used (see "Not verified").
- **Scope:** iPad only. iPhone, Android, Light Mode, Dark Mode 1, and the artifact's navigation (Recargar, plus Restart/Logout/Skip) are ignored.
- **Values:**
  - Hex values for our side come from `src/styles/theme.css` (`.dark.dark2` at lines 275–318, and `.dark.dark2 .onboarding-scope` at lines 321–330).
  - Hex values for Alonzo's side come from his Matt Mode CSS block. Where a value could only be read from pixels it is marked **approx**.
- **Line numbers** refer to the current working copy. `App.tsx` = `src/app/App.tsx`; onboarding files are in `src/app/components/onboarding/`; other components are in `src/app/components/`.

---

## Summary

**Total differences listed: 187**

| Category | Count |
|---|---|
| color | 86 |
| shape | 35 |
| font | 26 |
| text | 17 |
| position | 12 |
| button state | 5 |
| icon | 4 |
| behavior | 2 |

The counts only include rows in the per-screen tables (sections 01–43). Each global change (G1–G10 below) is counted once on every screen where it shows. Screen 06 renders identically to 05, so its rows are not counted again.

### Global changes (apply across many screens)

| ID | Element | Our prototype (Dark Mode 2) | Alonzo's artifact (Matt Mode 1) |
|---|---|---|---|
| G1 | Primary button (`bg-app-navy`) | Background `#C9D9F2` (baby blue), text `#293283`, `rounded-xl` (12px), `shadow-lg`, font weight 400 (theme.css:278) | Background `#FFC7BD` (pink), text `#293283`, radius 999px (pill), weight 600, no shadow |
| G2 | Primary button, disabled | Same button at `opacity-50` (`disabled:opacity-50`) | Opacity 1, background `rgba(238,246,253,.14)`, text `#A5AADD` |
| G3 | Secondary filled button (`bg-app-sunken`) in onboarding | `#48527A`, `rounded-xl` (theme.css:329) | `#1B2266`, pill (999px) |
| G4 | Text links ("Go Back", "Exit Setup", "Cancel", "I have a SAMi-3") | `text-app-content-faint` = `#CED4E7`, no underline | `#EEF6FD`, opacity 1, underlined (offset 4px) |
| G5 | Headings (h1/h2) | Inter, weight 500 (theme.css:477–485) | Source Serif 4, weight 500, letter-spacing −0.01em |
| G6 | Accent word in headings | None (whole heading the same style) | Source Serif 4 *italic*, weight 400, `#FFC7BD` (`.ds-accent`) |
| G7 | Onboarding stepper circles | 28px circle (`w-7 h-7 rounded-full`, OnboardingStepper.tsx:21); inactive `#48527A` | Guitar-pick mask shape 2.15rem × 2rem (≈34×32px); inactive `#1B2266` (approx). Active `#FFC7BD` and done `#BFE3D9` are the same on both sides |
| G8 | Base text and surfaces | Content `#FFFFFF`; soft/faint/muted text `#CED4E7`; card `#1E2656`; onboarding surface `#293283`; app surface `#0D1237`; app sunken `#343D68` | Content `#EEF6FD`; soft `#D8DAEF`; faint/muted `#A5AADD`; card `#232B78`; surface `#293283` everywhere; sunken `#1B2266` |
| G9 | Product name | "Sami Cam" | "Sami Haven" (every user-facing string) |
| G10 | Icon placement on onboarding screens | Varies per screen (`mt-8`, `mt-16`, or none) | `.icon-screen` (top padding 120px, aligned to the top) and `.fixed-icon` (margin-top 0): the icon sits at the same height on every screen |

---

## 01 Choose a device

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Android device button | Shown next to iOS (App.tsx:2006–2016) | Removed; only the iOS button | behavior |
| "View Analytics Dashboard →" link | Shown below the device buttons (App.tsx:2019–2025) | Removed | text |
| Theme selector options | 3 options: Light Mode / Dark Mode 1 / Dark Mode 2 (App.tsx:2034–2038) | 4 options: adds "Matt Mode 1", which is selected | text |
| Theme selector spacing | `mt-6` (24px) below the link (App.tsx:2030) | `mt-12` (48px) below the iOS button | position |
| Default theme | `'dark1'` in the repo (App.tsx:44); `'dark2'` in our review build | `matt1` | behavior |

## 02 iPad home

No differences found. Same home-screen image, icons and "Sami" app tile.

## 03 Splash

No differences found. Both use background `#293891` (App.tsx:2149), with the same logo and dots (artifact background approx).

## 04 Helping families sleep without fear (Welcome)

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Logo | `Sami_symbol_white.svg`, symbol only, `w-28` (112px) (WelcomeScreen.tsx:17) | `Sami_horizontal_white.svg` (symbol + "sami" wordmark), 220px wide, alt "Sami" | icon |
| Title text | "Welcome to Sami" (WelcomeScreen.tsx:19) | "Helping families" / "sleep without fear." (2 lines) | text |
| Title font | Inter, `text-4xl` (36px), weight 500 | Source Serif 4, 48px, weight 600, line-height 1.15; line 2 italic 400 (G5/G6) | font |
| Title colour | `#FFFFFF` | `#EEF6FD`; "sleep without fear." `#FFC7BD` | color |
| Lead text | None | "Touchless nighttime monitoring." / "Real peace of mind." (20px, `#D8DAEF` approx) | text |
| Info card | Card "This app is designed to work exclusively with Sami Camera hardware…" (WelcomeScreen.tsx:21–34) | Removed | text |
| Primary button label | "Configure My Sami Camera" (WelcomeScreen.tsx:42) | "Continue" | text |
| Primary button colour | `#C9D9F2` / text `#293283` (WelcomeScreen.tsx:40) | `#FFC7BD` / text `#293283` | color |
| Primary button shape | `rounded-xl`, full width of `max-w-md` (448px), `py-4` | Pill, max-width 440px, min-height 56px, 18px / weight 600 | shape |
| Secondary action label | "Learn More About Sami" (WelcomeScreen.tsx:50) | "Learn More" | text |
| Secondary action style | Filled button, `bg-app-sunken` `#48527A`, `rounded-xl`, `py-4` (WelcomeScreen.tsx:48) | Underlined text link, 16px / weight 500 | shape |
| Background | Solid `#293283` (onboarding surface) | `linear-gradient(180deg, #333D94 0%, #293283 42%, #1B2266 100%)` | color |
| Layout | Everything centred as one block | Logo at the top (72px top padding), title in the middle, Continue near the bottom (34px bottom padding) | position |

## 05 Important disclaimers

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Stepper circle shape | 28px circle (OnboardingStepper.tsx:21) | Pick shape ≈34×32px (G7) | shape |
| Stepper inactive fill | `#48527A` (OnboardingStepper.tsx:25) | `#1B2266` (approx) | color |
| Heading text | "Important Information" (DisclaimerScreen.tsx:59) | "Important disclaimers" | text |
| Heading font | Inter 30px / 500, single style | Source Serif 4 500; "disclaimers" italic 400 `#FFC7BD` (G5/G6) | font |
| Icon position | `mt-8` below the stepper (DisclaimerScreen.tsx:55) | Fixed top position (G10); reads slightly higher (approx) | position |
| Disclaimer cards | `#1E2656` | `#232B78` | color |
| Toggle "off" track | `#5D6891` (`--app-toggle-off`) | `#6871AA` | color |
| Card body text | `#CED4E7` | `#A5AADD` / `#D8DAEF` (approx) | color |
| Terms / Privacy links | `#C9D9F2` (`dark:text-app-blue-accent-b`, DisclaimerScreen.tsx:142, 152) | `#FFC7BD`, underlined | color |
| Continue (disabled) | `#C9D9F2` at 50% opacity (DisclaimerScreen.tsx:163) | `rgba(238,246,253,.14)` background, `#A5AADD` text, opacity 1 (G2) | button state |
| Continue shape | `rounded-xl` | Pill (G1) | shape |
| Continue top margin | Default spacing (DisclaimerScreen.tsx:160–163) | +1.5rem (`.disclaimer-continue`), requested by Matt | position |
| Bottom text link | `#CED4E7`, no underline (DisclaimerScreen.tsx:170) | `#EEF6FD`, underlined (G4) (below the capture, from CSS) | color |

The analytics-consent checkbox and its text are the same on both sides.

## 06 Important disclaimers · pick-shaped nav

No additional differences. In the artifact this screen renders identically to 05. Alonzo's CSS applies the pick-shaped stepper (G7) to every Matt Mode onboarding screen, not only to this proposal screen. All the differences from 05 apply here too (not counted again).

## 07 Which Sami camera are you setting up?

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading text | "Which camera do you have?" (CameraSelection.tsx:30) | "Which Sami camera are you setting up?" | text |
| Heading font | Inter 30px / 500 | Serif; "setting up?" italic pink (G5/G6) | font |
| Top icon | Lucide `Camera` in an 80px card (`#1E2656`), 2px `#FCEAAD` border, `rounded-2xl` (CameraSelection.tsx:26–27) | Sami symbol (white), 5rem, no card | icon |
| Icon position | `mt-8` (CameraSelection.tsx:26) | Fixed top (G10) | position |
| Second camera name | "Sami Cam" | "Sami Haven" (G9) | text |
| Option cards | `#1E2656` | `#232B78` (approx) | color |
| Continue (disabled) | 50% opacity `#C9D9F2`, `rounded-xl` (CameraSelection.tsx:78) | G2 style, pill | button state |
| Continue shape | `rounded-xl` | Pill | shape |
| Bottom text link | `#CED4E7`, no underline (CameraSelection.tsx:85) | `#EEF6FD`, underlined (below the capture, from CSS) | color |

## 08 Setup Guide

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | "Setup Guide", Inter 30px / 500 (SetupGuide.tsx:41) | "Setup *Guide*": serif, "Guide" italic pink | font |
| QR guide card title | "Sami Cam QR Code Guide" (SetupGuide.tsx:56) | "Sami Haven QR Code Guide" (from the code diff; this card is not shown in the artifact's SAMi-3 path) | text |
| QR guide card subtitle | "Setup your Sami Cam by scanning its QR code" (SetupGuide.tsx:57) | "Setup your Sami Haven by scanning its QR code" (from the code diff) | text |
| Guide cards | `#1E2656` | `#232B78` (approx) | color |
| External-link icons | `#C9D9F2` (blue accent, approx) | `#FFC7BD` (approx) | color |

## 09 Verify Camera is Ready (SAMi-3)

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter 30px / 500 (PowerConnection.tsx:117) | Serif; "Ready" italic pink | font |
| Icon position | `mt-16` (PowerConnection.tsx:113) | Fixed top (G10) | position |
| Primary "Light is green" colour | `#C9D9F2` / `#293283` (PowerConnection.tsx:147) | `#BFE3D9` / `#293283`, hover `#AAD8CB` (`.light-green-btn`), requested by Matt | color |
| Primary shape | `rounded-xl` | Pill | shape |
| Secondary "Having trouble" | Filled button `#48527A`, `rounded-xl`, `py-4` (PowerConnection.tsx:154–158) | Transparent text link, 16px, `#EEF6FD`, underlined (`.verify-secondary`) | shape |
| LED card and Pro-tip card | `#1E2656` | `#232B78` (approx) | color |

## 10 Access Permissions

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | "Access Permissions", Inter 30px / 500 (LocationExplainer.tsx:17) | "Access *Permissions*": serif, "Permissions" italic pink | font |
| Icon position | No top margin; centred block (LocationExplainer.tsx:13) | Fixed top (G10) | position |
| Continue colour | `#C9D9F2` (LocationExplainer.tsx:31) | `#FFC7BD` | color |
| Continue shape | `rounded-xl` | Pill | shape |
| "Go Back" link | `#CED4E7`, no underline (LocationExplainer.tsx:38) | `#EEF6FD`, underlined | color |

## 11 Allow Location Sharing

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Popup title font | Inter `text-xl` (20px) / 500 (OnboardingFlow.tsx:411) | Source Serif 4 / 500 | font |
| Option buttons colour | `#48527A` (OnboardingFlow.tsx:415, 421, 427) | `#1B2266` (approx) | color |
| Option buttons shape | `rounded-xl`, `py-3` | Pill | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 12 Allow local network devices

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Popup title font | Inter 20px / 500 (OnboardingFlow.tsx:438) | Source Serif 4 / 500 | font |
| Buttons colour | `#48527A` (OnboardingFlow.tsx:442, 448) | `#1B2266` (approx) | color |
| Buttons shape | `rounded-xl` | Pill | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 13 Permissions Required

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | "Permissions Required", Inter (OnboardingFlow.tsx:706) | "Permissions *Required*": serif, italic pink | font |
| Icon position | No top margin (OnboardingFlow.tsx:702) | Fixed top (G10) | position |
| "Go to Settings" colour | `#C9D9F2` (OnboardingFlow.tsx:720) | `#FFC7BD` | color |
| "Go to Settings" shape | `rounded-xl` | Pill | shape |
| "Exit Setup" link | `#CED4E7`, no underline (OnboardingFlow.tsx:727) | `#EEF6FD`, underlined | color |

The body text on screen ("…connect to your Sami camera…", OnboardingFlow.tsx:711) is the same. The Sami Cam variant of this text says "Sami Haven" in the artifact (code diff only; not rendered).

## 14 Allow Sami to access your camera?

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Popup title font | Inter 20px / 500 (OnboardingFlow.tsx:460) | Source Serif 4 / 500 | font |
| Buttons colour | `#48527A` (OnboardingFlow.tsx:467, 473) | `#1B2266` (approx) | color |
| Buttons shape | `rounded-xl` | Pill | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 15 Allow Sami to use Bluetooth?

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Body text | "Sami uses Bluetooth to find and connect to your Sami Cam." (OnboardingFlow.tsx:486) | "…to your Sami Haven." | text |
| Popup title font | Inter 20px / 500 (OnboardingFlow.tsx:484) | Source Serif 4 / 500 | font |
| Buttons colour | `#48527A` (OnboardingFlow.tsx:491, 497) | `#1B2266` (approx) | color |
| Buttons shape | `rounded-xl` | Pill | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 16 Scan the QR code

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | "Scan the QR code", Inter (ScanQR.tsx:30) | "Scan the *QR code*": serif, italic pink | font |
| Helper text | "Find the QR code on the sticker on the back of your Sami Cam." (ScanQR.tsx:32) | "It’s on the back of your Sami Haven near where the power cable goes." | text |
| Heading position | `mt-8` (ScanQR.tsx:30) | Directly under the stepper (approx) | position |
| Flash / Album buttons colour | `#48527A` (ScanQR.tsx:47, 58) | `#1B2266` (approx) | color |
| Flash / Album buttons shape | `rounded-xl` | Pill | shape |
| "Enter code manually" shape | `rounded-xl`, `#48527A` (ScanQR.tsx:76) | Pill, `#1B2266` (approx; partly below the capture) | shape |
| "Go Back" link | `#CED4E7`, no underline (ScanQR.tsx:83) | `#EEF6FD`, underlined (below the capture, from CSS) | color |

## 17 Not a Sami Haven Code

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading text | "Not a Sami Cam Code" (OnboardingFlow.tsx:632) | "Not a Sami Haven Code" | text |
| Heading font | Inter 30px / 500 | Serif; "Code" italic pink | font |
| Error card text | "…doesn't belong to a Sami Cam…" (OnboardingFlow.tsx:637) | "…doesn’t belong to a Sami Haven…" | text |
| Icon position | `mt-16` (OnboardingFlow.tsx:628) | Fixed top (G10) | position |
| "Scan Again" colour | `#C9D9F2` (OnboardingFlow.tsx:644) | `#FFC7BD` | color |
| "Scan Again" shape | `rounded-xl` | Pill | shape |
| "I have a SAMi-3" link | `#CED4E7`, no underline (OnboardingFlow.tsx:650) | `#EEF6FD`, underlined, opacity 1 (requested by Matt) | color |

## 18 No Wi-Fi Connection Found

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter (NetworkCheck.tsx:119) | Serif; "Found" italic pink | font |
| "Go to Settings" colour | `#C9D9F2` (NetworkCheck.tsx:134) | `#FFC7BD` | color |
| "Go to Settings" shape | `rounded-xl` | Pill | shape |
| "Search Again" colour | `#48527A` (NetworkCheck.tsx:142) | `#1B2266` (approx) | color |
| "Search Again" shape | `rounded-xl` | Pill | shape |
| "Go Back" link | `#CED4E7`, no underline (NetworkCheck.tsx:148) | `#EEF6FD`, underlined | color |

## 19 VPN Detected

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter (NetworkCheck.tsx:82) | Source Serif 4, white, **no** italic accent (requested by Matt) | font |
| "Search Again" colour | `#48527A` (NetworkCheck.tsx:95) | `#1B2266` (approx) | color |
| "Search Again" shape | `rounded-xl` | Pill | shape |
| "Go Back" link | `#CED4E7`, no underline (NetworkCheck.tsx:101) | `#EEF6FD`, underlined | color |

## 20 No Cameras Found

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter (CameraIdentified.tsx:47) | Serif; "Found" italic pink | font |
| "Search Again" colour | `#48527A` (CameraIdentified.tsx:109) | `#1B2266` (approx) | color |
| "Search Again" shape | `rounded-xl` | Pill | shape |
| "Go Back" link | `#CED4E7`, no underline (CameraIdentified.tsx:116) | `#EEF6FD`, underlined | color |

"We couldn't find your Sami Cam nearby" (CameraIdentified.tsx:49) becomes "…Sami Haven…" in the artifact. That variant is not on this screen (code diff only).

## 21 Create a camera password

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading text | "Create Password" (CreatePassword.tsx:92) | "Create a camera password" | text |
| Heading font | Inter 30px / 500 | Serif; "password" italic pink | font |
| Top icon | Lucide `Lock`, `#FCEAAD`, in an 80px card with an amber border (CreatePassword.tsx:88–89) | Sami symbol (white), no card (requested by Matt) | icon |
| Icon position | `mt-16` (CreatePassword.tsx:88) | Fixed top (G10) | position |
| Inputs | `#1E2656` background, `#FCEAAD` border at 30% (CreatePassword.tsx:138) | `#232B78` background, light border (approx) | color |
| Confirm (disabled) | 50% opacity `#C9D9F2` (CreatePassword.tsx:153) | G2 style | button state |
| Confirm shape | `rounded-xl` | Pill | shape |
| Bottom text link | `#CED4E7`, no underline (CreatePassword.tsx:160) | `#EEF6FD`, underlined (below the capture, from CSS) | color |

## 22 Camera Password

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | "Camera Password", Inter (PasswordManagement.tsx:54) | "Camera *Password*": serif, italic pink | font |
| Top icon | Lucide `Lock`, `#FCEAAD`, in an amber-bordered card (PasswordManagement.tsx:50–51) | Sami symbol (white), no card | icon |
| "Forgot password?" link | `#C9D9F2`, underlined (PasswordManagement.tsx:80–82) | `#FFC7BD`, underlined (approx) | color |
| Continue (disabled) | 50% opacity `#C9D9F2` (PasswordManagement.tsx:90) | G2 style | button state |
| Continue shape | `rounded-xl` | Pill | shape |
| "Go Back" link | `#CED4E7`, no underline (PasswordManagement.tsx:97) | `#EEF6FD`, underlined | color |

## 23 Testing Camera Connection

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter `text-2xl` (24px) (ConnectivityTest.tsx:39) | Source Serif 4 / 500 | font |
| Progress track | `#48527A` (approx) | `#1B2266` with a light outline (approx) | color |

## 24 Camera connected

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter (CameraConnected.tsx:19) | Serif; "connected" italic pink | font |
| Icon position | `mt-16` (CameraConnected.tsx:15) | Moved up to the fixed top position (G10), requested by Matt | position |
| "Set up Wi-Fi" colour | `#C9D9F2` (CameraConnected.tsx:27) | `#FFC7BD` | color |
| "Set up Wi-Fi" shape | `rounded-xl` | Pill | shape |
| "Continue with Ethernet cable" colour | `#48527A` (CameraConnected.tsx:34) | `#1B2266` (approx) | color |
| "Continue with Ethernet cable" shape | `rounded-xl` | Pill | shape |

## 25 Select Wi-Fi Network

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Title font | Inter `text-2xl` (WiFiSelection.tsx:126) | Source Serif 4 / 500 | font |
| Wi-Fi / Location toggles (on) | `#C9D9F2` track | `#FFC7BD` track (approx) | color |
| Selected network name and check | `#C9D9F2` (approx) | `#FFC7BD` (approx) | color |
| "Join another network…" link | `#C9D9F2` (WiFiSelection.tsx:203, approx) | `#FFC7BD`, underlined | color |
| "Select" button | `#C9D9F2`, `rounded-xl` (approx) | `#FFC7BD`, pill | color |
| "Cancel" button shape | `rounded-xl`, `#48527A` | Pill, `#1B2266` (approx) | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 26 Wi-Fi Password

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| "Connect" (disabled) | 50% opacity `#C9D9F2` (CameraWifiPicker.tsx:260 area) | G2 style, pill | button state |
| "Back" button | `#48527A`, `rounded-xl` (CameraWifiPicker.tsx:262) | `#1B2266`, pill (approx) | shape |
| Input | `#1E2656` background (approx) | `#232B78` background, light border (approx) | color |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 27 Testing Wi-Fi Connection

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading font | Inter, "Testing Wi-Fi Connection" (WifiTestingScreen.tsx:12) | Source Serif 4 / 500 | font |

## 28 Select Camera Wi-Fi

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Title font | Inter `text-2xl` (CameraWifiPicker.tsx:96) | Source Serif 4 / 500 | font |
| Selected network name and check | `#C9D9F2` (approx) | `#FFC7BD` (approx) | color |
| "Join another network…" link | `#C9D9F2` (CameraWifiPicker.tsx:149, approx) | `#FFC7BD`, underlined | color |
| "Select" button | `#C9D9F2`, `rounded-xl` (CameraWifiPicker.tsx:175) | `#FFC7BD`, pill | color |
| "Cancel" button | `#48527A`, `rounded-xl` (CameraWifiPicker.tsx:156) | `#1B2266`, pill (approx) | shape |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

## 29 Live view

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| "Off" (alarm) and "Mic" (off) buttons | `bg-app-dk-track` = `#5D6891` (App.tsx:3811) | `#495197` (approx) | color |
| Date/time chip | `#293283` (`.date-chip`) | `#1B2266` (rendered approx; translucent) | color |

The side panel (`#293283`) and the green and pink sliders are the same.

## 30 Mic

No differences found beyond screen 29. In both, the Mic "on" state is `#BFE3D9` (App.tsx:3811).

## 31 Device Network Status

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Title font | Inter `text-2xl` / weight 600 (App.tsx:3131) | Source Serif 4 / 500 | font |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

The "OK" action colour is `#C9D9F2` in both: Alonzo's CSS forces it back to baby blue.

## 32 Menu

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Toolbar button radius | `rounded-xl` = 12px (App.tsx:3848, 3874, 3892, 3906, 3914, 3922, 3932) | 14px (requested by Matt: "more square, matching alarm and mic") | shape |
| Toolbar button fill | `#5D6891` (`dark:bg-app-dk-track`) | `#495197` (approx) | color |
| Active toolbar button (Clock/Border when on) | `bg-app-cyan` (App.tsx:3878, 3896) | `#EEF6FD` background, `#293283` text | color |

## 33 Clock

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Background | `bg-black` = `#000000` in Dark Mode 2 (App.tsx:2252) | `#293283`: the `themeMode === 'dark2'` check is false in `matt1`, so the `bg-app-surface` branch is used | color |
| Digits | `#99A1C0` (clock-scope blue accent) | `#A5AADD` | color |

## 34 Border

No differences found. In both, the overlay fill is `#C9D9F280` (ours: `--app-border-overlay` rgba(201,217,242,.5); Alonzo forces the same value on `rect[mask="url(#border-mask)"]`). The handles look the same.

## 35 Motion

No differences found. Same red motion circle and panel (see 29 for the shared panel buttons).

## 36 Lock

No differences found. Same dimmed live view (see 29 for the shared panel buttons).

## 37 Out of Storage

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Title font | Inter `text-2xl` / 600 (App.tsx:3043) | Source Serif 4 / 500 | font |
| Popup card | `#1E2656` | `#232B78` (approx) | color |

"Go to Settings" and "Manually manage storage" are `#C9D9F2` in both (forced back, as Matt requested). "Turn on Automatic-Deletion" (App.tsx:3073) is red in both.

## 38 Recordings

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Top panel background | `#0D1237` (RecordingsScreen.tsx:875) | `#0E1236` (requested by Matt) | color |
| "Back" button | `#343D68`, white text, `rounded-lg` (8px) (RecordingsScreen.tsx:886) | `#EEF6FD`, `#293283` text, weight 600, pill | color |
| "Back" button shape | `rounded-lg` | Pill | shape |
| "Edit" button | `#343D68` (approx) (RecordingsScreen.tsx:919) | `#EEF6FD`, `#293283` text, pill | color |
| Filter chips (Alarmed, Locked, 20s+, 24hrs, Collapse, Trashed) | `bg-app-sunken` `#343D68`, light text (RecordingsScreen.tsx:1020, 1053) | Light chips ≈`#EEF6FD` with `#293283` text (approx) | color |
| "Trashed" chip shape | `rounded-lg` (RecordingsScreen.tsx:1053) | Pill (approx) | shape |
| Recording rows | `#1E2656` (approx) | `#232B78` (approx) | color |

## 39 Recordings · Edit

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Header bar background | `#0D1237` (RecordingsScreen.tsx:954) | `#0E1236` (darker, requested by Matt) | color |
| "Back" button | `#343D68`, `rounded-lg` | `#EEF6FD` pill, `#293283` text | color |

The "Done" button is red (`#B85555`) in both. Filter chips and rows are as in 38 (not counted again).

## 40 Help

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| Heading | "Looking for help?", Inter `text-5xl` (48px) bold (App.tsx:2313, 2374) | Source Serif 4 / 500; "help?" italic `#FFC7BD` | font |
| Links (support.samialert.com, User Manual, Installation instructions) | `#C9D9F2` (`dark:text-app-blue-accent`, App.tsx:2317, 2331–2332) | `#FFC7BD` | color |
| "Back" / "Send log" buttons | `#343D68`, white text, `rounded-lg` (App.tsx:2286, 2304) | `#EEF6FD`, `#293283` text, weight 600, pill | color |
| Header button shape | `rounded-lg` | Pill | shape |
| Content card | `#1E2656` | `#232B78` (approx) | color |

## 41 Settings

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| "Back" / "Reset" header buttons | `#343D68`, white text, `rounded-lg` (SettingsScreen.tsx:813, 830) | `#EEF6FD`, `#293283` text, pill | color |
| Header button shape | `rounded-lg` | Pill | shape |
| Slider fill and thumb | `#C9D9F2` (`--app-slider-accent`) | `#FFC7BD` | color |
| Toggle "off" track | `#5D6891` | `#6871AA` (approx) | color |
| "Camera Settings" button | `#C9D9F2`, `#293283` text, `rounded` (4px) (SettingsScreen.tsx:863–866) | `#FFC7BD`, pill | color |
| Section cards | `#1E2656` | `#232B78` (approx) | color |

## 42 Reset

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| "Reset User Settings" / "Reset App Settings" shape | `rounded-lg` (SettingsScreen.tsx:1774, 1789) | Pill (requested by Matt) | shape |
| Same buttons, colour | `#343D68` | `#1B2266` (approx) | color |
| "Erase All Content" shape | `rounded-lg`, red (SettingsScreen.tsx:1804) | Pill, red | shape |
| "Cancel" colour | `#C9D9F2` (`SETTINGS_ACCENT_COLOR` = `var(--app-navy)`, SettingsScreen.tsx:1815) | `#FFC7BD` (the navy token is pink in Matt Mode, and this 700px dialog is not covered by the baby-blue override) | color |
| Dialog card | `#1E2656` (SettingsScreen.tsx:1763) | `#232B78` (approx) | color |

## 43 Camera Settings

| Element | Our prototype (value + file/line) | Alonzo's artifact | Category |
|---|---|---|---|
| "Back" header button | `#343D68`, `rounded-lg` (SettingsScreen.tsx:2100) | `#EEF6FD`, `#293283` text, pill (requested by Matt) | color |
| "Edit" / "Change" buttons colour | `#C9D9F2` (SettingsScreen.tsx:2157, 2180) | `#FFC7BD` | color |
| "Edit" / "Change" buttons shape | `rounded` (4px) | Pill | shape |
| Segmented controls (Night Vision, IR Illuminator, Record Mode), selected option | `#C9D9F2` | `#FFC7BD` | color |
| Record Threshold slider | `#C9D9F2` | `#FFC7BD` | color |

---

## Not verified

- **Our prototype was not run locally.**
  - localhost:3000 has a login gate. Per the rules, no credentials were entered.
  - All "Our prototype" values therefore come from the source code and `theme.css`, not from a rendered page. Our Dec 8 review build is the same code with Dark Mode 2 as the default.
- **Values marked approx** were read from screenshot pixels (JPEG/PNG compression). This includes every artifact hex not listed in Alonzo's CSS block: chip and row colours on Recordings, the date chip, and the `#495197` toolbar fill.
- **Off-screen parts of the artifact:**
  - The bottom of 07, 16 and 21 was not scrolled inside the iframe; those rows come from Alonzo's CSS rules.
  - The Verify screen (09) secondary link was only partly visible.
- **The Sami Cam variant of "Verify Camera is Ready"** is not one of the 43 screens; the artifact's "09" shows the SAMi-3 variant.
  - In Alonzo's code that variant is fully rebuilt.
    - Heading: "Setup your *Sami Haven*". Lead text: "Before you start, follow these steps".
    - A numbered 2-step list replaces the Red → Blinking green → Hello card: 1) "Plug in your Sami Haven"; 2) "Wait until you hear "Wi-Fi configuration ready"".
    - Primary button: "Light is blinking green" (ours: "I heard "Hello"", PowerConnection.tsx:55). Secondary: "Didn’t hear the voice message?" as a link. Back link: "Go back" (lower-case b).
  - This was seen only in the JS diff, not rendered.
- **Other Sami Cam-only strings** were seen only in the JS diff, not rendered: the UID helper on Enter Camera Code (EnterCameraCode.tsx:35), "Searching for your Sami Haven..." (NetworkCheck.tsx:167), "Camera Not Found", and the Reset image alt text.
- **Not exercised:** hover, focus, pressed and typed states (password strength, inputs with text, Wi-Fi password entered). Mic volume 0 (yellow), alarm-firing states and Recordings playback were not opened.
- **Alonzo's comments** were read as context only. The open threads are Disclaimers "Guitar Pick share", Scan QR photo upload, and Verify green. Everything listed above is what is rendered or coded, not what the comments ask for.
