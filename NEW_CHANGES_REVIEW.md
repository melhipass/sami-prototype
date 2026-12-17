# New differences: Matt Mode 1 (artifact) vs Dark Mode 2 (code)

Date: 2026-12-15. Read-only review.

## Sources

- **Matt:** the artifact "Sami Prototype — Matt Mode screen by screen", version 1797004201-1935. I viewed it live, screen by screen. It opened with the share link and did not ask me to sign in.
- **Mel:** the dark2 theme in this repo.
  - Paths are relative to `src/app/components/` unless they start with `App.tsx` (`src/app/App.tsx`) or `theme.css` (`src/styles/theme.css`).

## Already documented, so excluded

- The 90 Sheet rows.
- SHEET_REVIEW.md, including its 7 CHANGED rows (icons on 07, 10, 21, 22 and 24, the 05 card width, the 39 disabled state).
- ALONZO_ARTIFACT_DIFF.md, _PART2.md and _PART3.md.
- Also skipped on purpose: navigation controls, Android-only routes, hover, the code-only Sami Haven path, and typed or password states.

## Where most of these come from

Most new items come from the `matt1-7c-layout` style block. It was added to the artifact after the Sheet was written.

## How exact the Matt values are

- **exact (CSS):** the value is written in the artifact's own CSS (the 7c block or the Matt token block). Each one was also checked on screen.
- **approx:** the value was read from screenshot pixels only.

## A. New findings

| # | Screen | Element | Mel's value in code (file:line) | Matt's value in the artifact | Category | Confidence |
|---|---|---|---|---|---|---|
| 1 | Global onboarding (seen on 09, 10, 13, 17, 18, 19, 20, 21, 22, 24) | Position of the button block | Buttons come right after the content, inside a block centered as a whole (e.g. onboarding/NetworkCheck.tsx:92, 129; onboarding/CameraIdentified.tsx:96) | Buttons pushed to the bottom of the screen (`margin-top: auto`); icon at the top with 120px top padding, leaving empty space in the middle | position | exact (CSS); seen |
| 2 | Global onboarding (all `py-4 rounded-xl` buttons: Continue, Go to Settings, Search Again, Scan Again, Set up Wi-Fi, Light is green, Flash, Album, Enter code manually…) | Button text size | `text-lg` = 18px (e.g. onboarding/NetworkCheck.tsx:142, onboarding/ScanQR.tsx:49, 60, 76) | 16px | font | exact (CSS) |
| 3 | Global onboarding (same buttons) | Button height | `py-4` + 28px line height = 60px | Padding 0, `min-height: 56px` | shape | exact (CSS); 56px measured on 18 |
| 4 | Global onboarding (icon-layout screens 09, 10, 13, 17–24) | Heading size | h1 `text-3xl` = 30px (e.g. onboarding/PowerConnection.tsx:117); h2 `text-2xl` = 24px on 23 (onboarding/ConnectivityTest.tsx:39) | 28px, line-height 1.15, for both h1 and h2 | font | exact (CSS); which screens it applies to is approx |
| 5 | 05 Important disclaimers (also 06) | Top icon | Lucide `AlertTriangle`, 40px, `#FCEAAD`, inside an 80px card `#1E2656` with 2px `#FCEAAD` border, 16px radius (onboarding/DisclaimerScreen.tsx:55-56) | No card. 56px line ring icon, 2px stroke `#FFC7BD`, "i" glyph | icon | exact (size, stroke, colour from CSS); glyph as seen |
| 6 | 08 Setup Guide | Top icon | Lucide `BookOpen` in an 80px amber-bordered card (onboarding/SetupGuide.tsx:37-38) | No icon; the heading is the first element under the stepper | removed element | exact (CSS); seen |
| 7 | 09 Verify Camera is Ready | Top icon | Lucide `Power`, `#FCEAAD`, in an 80px amber-bordered card (onboarding/PowerConnection.tsx:113-114) | No card; 56px pink `#FFC7BD` ring with a power glyph | icon | exact (CSS); seen |
| 8 | 09 Verify Camera is Ready | LED card, "Off" circle fill | `dark:bg-app-dk-border-strong` = `#48527A` (onboarding/PowerConnection.tsx:124; theme.css:303) | `#545D9E` (same class; Matt token `--app-dk-border-strong`) | color | exact (token); seen as lighter lavender |
| 9 | 13 Permissions Required | Top icon | Lucide `AlertCircle`, `#FFC7BD`, in an 80px card with 2px `#FFC7BD` border (onboarding/OnboardingFlow.tsx:702-703) | No card; 56px pink ring with "!" | icon | exact (CSS); seen |
| 10 | 17 Not a Sami Haven Code | Top icon | `AlertCircle` in an 80px alert-bordered card (onboarding/OnboardingFlow.tsx:628-629) | No card; 56px pink ring with "!" | icon | exact (CSS); seen |
| 11 | 18 No Wi-Fi Connection Found | Top icon | `AlertCircle` in an 80px alert-bordered card (onboarding/NetworkCheck.tsx:115-116) | No card; 56px pink ring with "!" | icon | exact (CSS); seen |
| 12 | 19 VPN Detected | Top icon | `AlertCircle` in an 80px alert-bordered card (onboarding/NetworkCheck.tsx:78-79) | No card; 56px pink ring with "!" | icon | exact (CSS); seen |
| 13 | 20 No Cameras Found | Top icon | `AlertCircle` in an 80px alert-bordered card (onboarding/CameraIdentified.tsx:42-43) | No card; 56px pink ring with "!" | icon | exact (CSS); seen |
| 14 | 17, 18, 19, 20 | Small icon inside the error card | 20px `AlertCircle` in `#FFC7BD`, left of the text (onboarding/OnboardingFlow.tsx:635; onboarding/NetworkCheck.tsx:86, 123; onboarding/CameraIdentified.tsx:78) | Hidden; the card shows text only | removed element | exact (CSS); seen on all four |
| 15 | 20 No Cameras Found | Gap between the two parts of the card text | Two `<br />` (a full blank line, about 24px) between "…same Wi-Fi network." and "Pro Tip!…" (onboarding/CameraIdentified.tsx:87-89) | `<br>` hidden; first sentence is a block with a 12px bottom margin | position | exact (CSS); seen (smaller gap) |
| 16 | 23 Testing Camera Connection | Top icon | Lucide `RefreshCw`, `#BFE3D9`, spinning (`animate-spin`), in an 80px round card with 2px `#BFE3D9` border (onboarding/ConnectivityTest.tsx:35-36) | No card; 56px pink ring with three dots. It did not appear to rotate in captures a few seconds apart | icon | exact (CSS); animation approx |
| 17 | 07 Which Sami camera | Unselected camera card border | 2px `dark:border-app-dk-sunken` = `#343D68` (onboarding/CameraSelection.tsx:46; theme.css:302) | 2px `#3D47A0` (Matt token `--app-dk-sunken`), visibly lighter lavender | color | exact (token); seen |
| 18 | Global (popups, lists, dialogs, Settings, Recordings) | 1px borders and dividers using `dark:border-app-dk-sunken` (examples below) | `#343D68` (theme.css:302) | `#3D47A0` (Matt token) | color | exact (token); seen as lighter lavender lines |

**Examples for row 18** (all code lines are in Mel's build):
- Select Camera Wi-Fi card border and dividers (CameraWifiPicker.tsx:93-94, 138, 152).
- Enter camera code popup border and divider (onboarding/EnterCameraCode.tsx:25, 66).
- Device Network Status, Out of Storage and other dialog dividers (App.tsx, the `border-t … dark:border-app-dk-sunken` rows).
- Settings row dividers (SettingsScreen.tsx:1267).
- Recordings month divider and duration-badge border (RecordingsScreen.tsx:1098, 1709).

Part 3 had already listed the 26/28 card border and the 39 edit-bar top border with "artifact value unknown". This row gives that value and the other places the same token appears.

## B. Effects of already-documented tokens on single elements (listed for reference, not counted as new)

These come from tokens the Sheet already lists:
- Row 9: sunken `#343D68` → `#1B2266`.
- Row 65: track `#5D6891` → `#495197`.

They are listed because these specific elements were never named.

| Screen | Element | Mel (file:line) | Matt | Confidence |
|---|---|---|---|---|
| 28 Select Camera Wi-Fi | Selected network row background | `bg-app-sunken` `#48527A` in onboarding, lighter than the card (CameraWifiPicker.tsx:121) | `#1B2266`, darker than the card | exact (token); seen |
| 41 Settings, 43 Camera Settings | − / + buttons | `dark:bg-app-sunken` `#343D68`, 32px, 4px (SettingsScreen.tsx:2252) | `#1B2266` | exact (token); seen |
| 41 Settings | Slider unfilled track | `bg-app-sunken` `#343D68` (SettingsScreen.tsx:951, 993) | `#1B2266` | exact (token); seen |
| 38 Recordings, 39 Edit | Duration badge fill ("41s", "2m 10s") | `bg-app-sunken` `#343D68` (RecordingsScreen.tsx:1709) | `#1B2266`, with a `#3D47A0` border | exact (token); seen |
| 38 Recordings, 39 Edit | "Sami" placeholder thumbnails (not downloaded) | `bg-app-sunken` `#343D68` (RecordingsScreen.tsx:1629) | `#1B2266` | exact (token); seen |
| 29, 30, 35, 36 Live view | Unfilled part of the two vertical sliders | `dark:bg-app-dk-track` `#5D6891` (App.tsx:3721, 3752) | `#495197` | exact (token); seen |

## C. Exact values for rows the Sheet lists as approximate (not counted as new)

| Sheet row | Element | Sheet says (Matt) | Exact Matt value | Source |
|---|---|---|---|---|
| 87 (and 14) | Alarm Sound unselected segments | `#495197` (approx) | `#545D9E` | Same class `dark:bg-app-dk-border-strong` (SettingsScreen.tsx:1276); Matt token `--app-dk-border-strong:#545d9e` |

## Screens and states in the artifact with no Sheet row

- **16 → "Enter the camera code" popup** (opened with "Enter code manually"). Differences are only the global ones already documented: serif title, `#232B78` card, pill buttons, muted disabled Continue, "Sami Haven" copy. Plus row 18 above (border and divider).
- **07, with a camera selected:** amber border and amber check, the same as Mel's (onboarding/CameraSelection.tsx:43-62). No difference.
- **16, Flash on:** amber border, amber text, translucent fill, the same as Mel's (onboarding/ScanQR.tsx:50-51). Only the pill shape differs, which is already documented.

The screen names and numbers in the artifact match the Sheet. I found no renamed or renumbered screens.
