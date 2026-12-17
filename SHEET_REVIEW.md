# Sheet review: "Sami Prototype: Matt's changes, full list v5 (iOS, 2026-12-11)"

Date: 2026-12-15. Read-only review of all 90 rows.

**Sources**
- Sheet: read through the Google Drive connector (CSV export, 90 data rows).
- Matt (Matt Mode 1): the artifact "Sami Prototype — Matt Mode screen by screen", viewed live today. It opened with the share link and did not ask me to sign in.
  - Version 1797004201-1935.
  - Only `app.html` and `index.html` changed since the Dec 10 version (1796939948-c25b). All JS and CSS bundles are byte-identical.
  - The new `app.html` adds one style block, `matt1-7c-layout`, which only affects onboarding. It adds pink ring icons, fixed top icon padding of 120px, 28px headings, 56px buttons pinned to the bottom, and larger alert text.
- Mel (Dark Mode 2): the code in this repo.
  - No file under `src/` changed since ALONZO_ARTIFACT_DIFF_PART3.md (Dec 10). The Mel values are the ones measured on screen in Part 3.
  - Line numbers below are as of today.

**How to read the table**
- Paths are relative to `src/app/components/` unless they start with `App.tsx` (`src/app/App.tsx`) or `theme.css` (`src/styles/theme.css`).
- "seen live" means I looked at that element on the live artifact today. Colors read from screenshots are marked "approx" when the exact hex could not be read.

| # | Screen | Element | Status | Mel value in code now (file:line) | Matt value in artifact now | Note |
|---|---|---|---|---|---|---|
| 1 | Global | Corner radius tokens | STILL APPLIES | rounded-xl 14px, rounded-lg 10px (theme.css:52, 388-389) | Buttons pill; inputs/cards rounded | Seen live on onboarding and app screens. |
| 2 | Global | Primary button | STILL APPLIES | #C9D9F2 / #293283, rounded-xl, shadow-lg, weight 500 (onboarding/DisclaimerScreen.tsx:163; theme.css:278, 479-497) | Pink #FFC7BD pill, #293283 text, no shadow | 7c block also sets min-height 56px, 16px / 600 on onboarding. |
| 3 | Global | Primary button, disabled | STILL APPLIES | disabled:opacity-50 (onboarding/DisclaimerScreen.tsx:163) | Muted translucent fill, pale text, full opacity | Seen live on 05, 07, 21, 22. |
| 4 | Global | Secondary filled button | STILL APPLIES | bg-app-sunken = #48527A in onboarding, rounded-xl (onboarding/WelcomeScreen.tsx:48; theme.css:329) | #1B2266 pill | Seen live on 18, 19, 20, 24. |
| 5 | Global | Text links | STILL APPLIES | text-app-content-faint #CED4E7, no underline (onboarding/DisclaimerScreen.tsx:170; theme.css:314) | Pale #EEF6FD, underlined | Seen live (Go Back, Having trouble, Learn More). |
| 6 | Global | Headings and dialog titles | STILL APPLIES | Inter, h1 weight 500 (theme.css:479); popup titles text-xl (onboarding/OnboardingFlow.tsx:411) | Source Serif 4 | 7c block sets onboarding icon-screen headings to 28px. |
| 7 | Global | Accent word in headings | STILL APPLIES | None (e.g. onboarding/CameraSelection.tsx:30) | Italic pink word | Seen live on 04-24. |
| 8 | Global | Stepper markers | STILL APPLIES | 28px circles (onboarding/OnboardingStepper.tsx:21, 25-26; theme.css:333) | Pick shape; inactive dark navy; active pink; done mint | Seen live. |
| 9 | Global | Base text and surfaces | STILL APPLIES | theme.css:277-315 and 322-329 (#FFFFFF, #CED4E7, #1E2656, #293283, #0D1237, #343D68) | Lighter text, #232B78 cards, #293283 surface, #1B2266 sunken | Matt tokens are in the unchanged CSS bundle. |
| 10 | Global | Product name | STILL APPLIES | "Sami Cam" (onboarding/CameraSelection.tsx:14; onboarding/OnboardingFlow.tsx:486; 38 hits in components) | "Sami Haven" | Seen live on 07, 15, 16, 17. |
| 11 | Global | Icon position on onboarding | STILL APPLIES | mt-8 (onboarding/DisclaimerScreen.tsx:55), mt-16 (onboarding/PowerConnection.tsx:21), none (onboarding/LocationExplainer.tsx:13) | Fixed top, padding-top 120px (7c block) | 07 and 08 now show no icon in Matt. |
| 12 | Global | Toggles | STILL APPLIES | Off #5D6891 white knob, on #C9D9F2 (onboarding/DisclaimerScreen.tsx:84; theme.css:281, 346-347) | Off lavender (#6871AA approx), white knob | Off state seen live; on state not toggled today. |
| 13 | Global | Sliders | STILL APPLIES | Fill #C9D9F2, white thumb with border (SettingsScreen.tsx:968; theme.css:282) | Settings sliders pink; mic slider mint | Seen live (Settings, live view). |
| 14 | Global | Segmented selector | STILL APPLIES | Selected #C9D9F2 / #293283, others #48527A (SettingsScreen.tsx:1274-1276; theme.css:282, 303) | Selected pink; others #495197 (approx) | Seen live on Camera Settings. |
| 15 | Global | Header buttons | STILL APPLIES | #343D68, rounded-lg 10px (SettingsScreen.tsx:813; RecordingsScreen.tsx:886; App.tsx:2286) | #EEF6FD pill, #293283 text | Seen live (Back, Reset, Edit, Send log, Clear, Select All, Unlocked). |
| 16 | Global | Links | STILL APPLIES | #C9D9F2 (onboarding/DisclaimerScreen.tsx:145, 155; CameraWifiPicker.tsx:149; App.tsx:2317) | Pink, underlined | Seen live (Terms, Privacy, Help links, Join another network). |
| 17 | 04 Welcome | Logo | STILL APPLIES | Sami_symbol_white.svg, w-28 (onboarding/WelcomeScreen.tsx:17) | Horizontal logo with wordmark | Seen live. |
| 18 | 04 Welcome | Title | STILL APPLIES | "Welcome to Sami", text-4xl (onboarding/WelcomeScreen.tsx:19) | "Helping families / sleep without fear.", serif, line 2 italic pink | Seen live. |
| 19 | 04 Welcome | Lead text | STILL APPLIES | None (onboarding/WelcomeScreen.tsx:19-21) | "Touchless nighttime monitoring. / Real peace of mind." | Seen live. |
| 20 | 04 Welcome | Info card | STILL APPLIES | Card with hardware warning (onboarding/WelcomeScreen.tsx:21-30) | Removed | Seen live. |
| 21 | 04 Welcome | Primary button | STILL APPLIES | "Configure My Sami Camera", #C9D9F2, rounded-xl (onboarding/WelcomeScreen.tsx:40-42) | "Continue", pink pill | Seen live. |
| 22 | 04 Welcome | Secondary action | STILL APPLIES | "Learn More About Sami", filled #48527A (onboarding/WelcomeScreen.tsx:48-50) | "Learn More", underlined text link | Seen live. |
| 23 | 04 Welcome | Background and layout | STILL APPLIES | Solid bg-app-surface #293283, centered block (onboarding/WelcomeScreen.tsx:14) | Vertical gradient; logo top, title middle, Continue near bottom | Seen live. |
| 24 | 05 Disclaimers | Heading | STILL APPLIES | "Important Information", text-3xl (onboarding/DisclaimerScreen.tsx:59) | "Important *disclaimers*" serif | Seen live. |
| 25 | 05 Disclaimers | Disclaimer cards | CHANGED | Card #1E2656, max-w-md (448px), 1px amber/30 border (onboarding/DisclaimerScreen.tsx:66) | Card #232B78 (approx), about 445px wide, thin light border | The sheet's "about 330px" does not match: cards are now about the same width as ours. |
| 26 | 05 Disclaimers | Card body text | STILL APPLIES | #CED4E7 (onboarding/DisclaimerScreen.tsx:76) | Muted lavender (#A5AADD) | Seen live. |
| 27 | 05 Disclaimers | Terms / Privacy links | STILL APPLIES | #C9D9F2, underlined (onboarding/DisclaimerScreen.tsx:145, 155) | Pink, underlined | Seen live. |
| 28 | 05 Disclaimers | Continue button | STILL APPLIES | #C9D9F2, 50% when disabled, rounded-xl (onboarding/DisclaimerScreen.tsx:163) | Pink pill; disabled muted fill / pale text | Seen live (disabled). |
| 29 | 07 Which camera | Heading | STILL APPLIES | "Which camera do you have?" (onboarding/CameraSelection.tsx:30) | "Which Sami camera are you *setting up?*" serif, two lines | Seen live. |
| 30 | 07 Which camera | Top icon | CHANGED | Camera icon in 80px #1E2656 card, amber border (onboarding/CameraSelection.tsx:26-27) | No icon (hidden by the 7c block) | The sheet's "white Sami symbol, 5rem" is no longer shown. |
| 31 | 07 Which camera | Camera options | STILL APPLIES | SAMi-3 and Sami Cam; name bar bg-app-card #1E2656 (onboarding/CameraSelection.tsx:14, 59) | SAMi-3 and Sami Haven; cards #232B78 (approx) | Seen live. |
| 32 | 07 Which camera | Continue button | STILL APPLIES | #C9D9F2, disabled until a choice, rounded-xl (onboarding/CameraSelection.tsx:78) | Pink pill, muted until a choice | Seen live (muted). |
| 33 | 08 Setup Guide | Heading | STILL APPLIES | "Setup Guide", Inter (onboarding/SetupGuide.tsx:41) | "Setup *Guide*" serif | Seen live. |
| 34 | 08 Setup Guide | QR guide card (Sami Haven path) | NOT VERIFIED | "Sami Cam QR Code Guide" (onboarding/SetupGuide.tsx:56-57) | Not shown | The artifact's Setup Guide shows only the SAMi-3 path. Not verified on live artifact. |
| 35 | 08 Setup Guide | Guide cards and external-link icons | STILL APPLIES | Cards #1E2656; icons amber / pink / mint (onboarding/SetupGuide.tsx:50-98) | Cards #232B78 (approx); icon colors look the same | Seen live. In Matt the book icon at the top is now hidden (not a sheet row). |
| 36 | 09 Verify Ready | Heading | STILL APPLIES | "Verify Camera is Ready", Inter (onboarding/PowerConnection.tsx:117) | Serif, "Ready" italic pink | Seen live. |
| 37 | 09 Verify Ready | Light is green button | STILL APPLIES | #C9D9F2, rounded-xl (onboarding/PowerConnection.tsx:149-151) | Mint #BFE3D9 pill, #293283 text | Seen live. |
| 38 | 09 Verify Ready | Having trouble | STILL APPLIES | Filled #48527A, rounded-xl (onboarding/PowerConnection.tsx:156-158) | Underlined text link, no background | Seen live. |
| 39 | 09 Verify Ready | LED card and Pro-tip card | STILL APPLIES | #1E2656 (onboarding/PowerConnection.tsx:121, 140) | #232B78 (approx) | Seen live. |
| 40 | 09b Camera prep (Sami Haven) | Screen content | NOT VERIFIED | Sami Cam prep content (onboarding/PowerConnection.tsx:21-62) | Not in the artifact's 43 screens | Code-only path. Not verified on live artifact. |
| 41 | 10 Access Permissions | Heading, icon and Continue | CHANGED | Inter heading; 80px round card with 2px #BFE3D9 border; Continue #C9D9F2 (onboarding/LocationExplainer.tsx:13, 17, 31) | Serif with pink italic "Permissions"; icon is now a 56px pink line ring with a shield, no card; Continue pink pill | Icon changed by the 7c block; heading and Continue unchanged. |
| 42 | 11/12/14/15 Permission popups | Card and title | STILL APPLIES | Card #1E2656, rounded-2xl, border-2 amber/30; title text-xl (onboarding/OnboardingFlow.tsx:410-411) | Card #232B78 (approx), thin light border; serif title | Seen live (11, 15). |
| 43 | 11/12/14/15 Permission popups | Option buttons | STILL APPLIES | #48527A, rounded-xl (onboarding/OnboardingFlow.tsx:415) | #1B2266 pill | Seen live. |
| 44 | 15 Bluetooth | Body text | STILL APPLIES | "...to your Sami Cam." (onboarding/OnboardingFlow.tsx:486) | "...to your Sami Haven." | Seen live. |
| 45 | 13 Permissions Required | Heading and Go to Settings | STILL APPLIES | Inter heading; Go to Settings #C9D9F2 (onboarding/OnboardingFlow.tsx:706, 722) | "Permissions *Required*" serif; pink pill | Seen live. |
| 46 | 16 Scan QR | Heading and helper text | STILL APPLIES | "Scan the QR code"; "...sticker on the back of your Sami Cam." (onboarding/ScanQR.tsx:30-32) | "Scan the *QR code*"; "It's on the back of your Sami Haven near where the power cable goes." | Seen live. |
| 47 | 16 Scan QR | Flash / Album / Enter code buttons | STILL APPLIES | #48527A, rounded-xl (onboarding/ScanQR.tsx:52, 60, 76) | #1B2266 pills | Seen live. |
| 48 | 16 Scan QR | Album button | STILL APPLIES | Opens the photo library (onboarding/ScanQR.tsx:18, 63) | Same button present | Open-question row; the button is still there on both sides. |
| 49 | 17 Not a Sami Haven Code | Heading, text and buttons | STILL APPLIES | "Not a Sami Cam Code"; Scan Again #C9D9F2; link #CED4E7 (onboarding/OnboardingFlow.tsx:632-652) | "Not a Sami Haven *Code*"; Scan Again pink pill | Seen live (the link was below the visible area). |
| 50 | 18 No Wi-Fi | Heading and buttons | STILL APPLIES | Inter; Go to Settings #C9D9F2; Search Again #48527A (onboarding/NetworkCheck.tsx:119, 137, 142) | "*Found*" pink italic; pink pill; #1B2266 pill | Seen live. |
| 51 | 19 VPN Detected | Heading and Search Again | STILL APPLIES | Inter; Search Again #48527A (onboarding/NetworkCheck.tsx:82, 95) | Serif, no italic accent; #1B2266 pill | Seen live. |
| 52 | 20 No Cameras Found | Heading and Search Again | STILL APPLIES | Inter; Search Again #48527A (onboarding/CameraIdentified.tsx:47, 109) | "No Cameras *Found*"; #1B2266 pill; Go Back underlined | Seen live. |
| 53 | 20 No Cameras Found | Message text (code only) | NOT VERIFIED | "We couldn't find your Sami Cam nearby" (onboarding/CameraIdentified.tsx:49) | Not shown | The artifact's screen 20 shows the SAMi-3 message. Not verified on live artifact. |
| 54 | 21 Create password | Heading and top icon | CHANGED | "Create Password"; Lock icon in 80px amber card (onboarding/CreatePassword.tsx:88-92) | "Create a camera *password*"; icon is now a 56px pink line ring with a lock, no card | The sheet's "white Sami symbol" is replaced by the lock ring. |
| 55 | 21 Create password | Inputs and labels | NOT VERIFIED | Field #1E2656, amber/30 border, focus amber (onboarding/CreatePassword.tsx:108-109, 120-121, 141) | Field #232B78 (approx), labels muted | Field and labels seen live; typed text and focus need typing a password. |
| 56 | 21 Create password | Confirm button and errors | NOT VERIFIED | 50% until valid; "Passwords do not match" (onboarding/CreatePassword.tsx:41, 153) | Disabled muted fill seen | Enabled and error states need typing a password. |
| 57 | 22 Camera Password | Heading, icon and link | CHANGED | Inter; Lock icon in amber card; Forgot password? #C9D9F2 (onboarding/PasswordManagement.tsx:50-54, 82) | "Camera *Password*"; icon is now a 56px pink line ring with a lock, no card; pink underlined link; field about 448px | The sheet's "white Sami symbol" is replaced by the lock ring. |
| 58 | 22 Camera Password | Continue and error | NOT VERIFIED | 50% until 5+ chars; error #B85555 / #F08080 (onboarding/PasswordManagement.tsx:35, 60-61, 72, 90) | Disabled muted Continue seen | Enabled and error states need typing a password. |
| 59 | 23 Testing Camera | Heading and progress track | STILL APPLIES | text-2xl Inter; track bg-app-mint #1E2656 with amber/30 border; fill amber (onboarding/ConnectivityTest.tsx:39, 46) | Serif heading; dark track; yellow fill | Seen live. Matt now also shows a pink dots ring icon above (not a sheet row). |
| 60 | 24 Camera connected | Heading and icon | CHANGED | Inter; solid #BFE3D9 card with #293283 icon, mt-16 (onboarding/CameraConnected.tsx:15, 19) | "Camera *connected*"; icon is now a 56px pink line ring with a check, no mint card; buttons pinned to the bottom | The sheet's "same solid mint icon" no longer matches. |
| 61 | 24 Camera connected | Buttons | STILL APPLIES | Set up Wi-Fi #C9D9F2; Ethernet #48527A; rounded-xl (onboarding/CameraConnected.tsx:27, 34) | Pink pill; #1B2266 pill | Seen live. |
| 62 | 26 Wi-Fi Password | Password field | STILL APPLIES | Field bg-app-surface #293283, border #48527A, password type with eye (CameraWifiPicker.tsx:241-250) | Field #232B78 (approx), light border, no eye | Seen live on the artifact's screen 26 (Android-path layout). Focus not checked. |
| 63 | 26 Wi-Fi Password | Buttons | STILL APPLIES | Connect accent color, 50% when empty; Back #48527A (CameraWifiPicker.tsx:255-263) | Connect muted (disabled); Back #1B2266 pill | Seen live (disabled). |
| 64 | 28 Select Camera Wi-Fi | Title, selection and buttons | STILL APPLIES | text-2xl; card #1E2656; selected row #48527A; link #C9D9F2; Cancel #48527A (CameraWifiPicker.tsx:93, 96, 121, 129, 149, 155, 175) | Serif title; selected name and check pink; link pink underlined; Select pink pill; Cancel #1B2266 pill | Seen live. |
| 65 | 29 Live view | Off and Mic buttons | STILL APPLIES | dk-track #5D6891, rounded-xl (App.tsx:3684; theme.css:304) | #495197 (approx) rounded rectangles | Seen live. |
| 66 | 29 Live view | Side panel | STILL APPLIES | dk-panel #293283 (App.tsx:3658; theme.css:301) | #1B2266 (approx) | Seen live. |
| 67 | 29 Live view | Timestamp chip | STILL APPLIES | #5B6C7F/40 with blur (App.tsx:3329) | Same | Row records no difference; still true (seen live). |
| 68 | 31 Device Network Status | Title and card | STILL APPLIES | text-2xl font-semibold; card #1E2656 (App.tsx:3131) | Serif title; card #232B78 (approx); OK pale | Seen live. |
| 69 | 32 Menu | Toolbar buttons | STILL APPLIES | w-36 h-[90px] rounded-xl, #5D6891 (App.tsx:3848; theme.css:304) | Rounded 14px; #495197 (approx) | Seen live. |
| 70 | 32 Menu | Toolbar button, active | NOT VERIFIED | bg-app-cyan #C9D9F2 / #293283 (App.tsx:3874-3878; theme.css:287, 290) | Not seen | The menu auto-hides on the Border screen before the active button shows. Not verified on live artifact. |
| 71 | 33 Clock | Background and digits | STILL APPLIES | bg-black; digits #99A1C0 (App.tsx:2252; theme.css:337) | #293283 background; digits #A5AADD (approx) | Seen live. |
| 72 | 34 Border | Overlay tint | STILL APPLIES | rgba(201,217,242,.5) (theme.css:284) | Same | Row records no difference; still true (seen live). |
| 73 | 37 Out of Storage | Title, card and buttons | STILL APPLIES | text-2xl font-semibold; card #1E2656; #C9D9F2 / #B85555 actions (App.tsx:3043) | Serif title; card #232B78 (approx); pale and red actions | Seen live. |
| 74 | 38 Recordings | Top panel and filter bar | STILL APPLIES | bg-app-surface #0D1237 (RecordingsScreen.tsx:875, 946; theme.css:277) | #0E1236 (approx) | Seen live. |
| 75 | 38 Recordings | Back and Edit buttons | STILL APPLIES | #343D68, rounded-lg (RecordingsScreen.tsx:886) | #EEF6FD pill, #293283 text | Seen live. |
| 76 | 38 Recordings | Filter chips, inactive | STILL APPLIES | #343D68 / #CED4E7 (RecordingsScreen.tsx:962, 970, 978, 989) | #EEF6FD pills, #293283 text | Seen live. |
| 77 | 38 Recordings | Filter chips, active | NOT VERIFIED | Alarmed #FCEAAD, Locked #FFC7BD, 20s+ #BFE3D9, 24hrs #C9D9F2 (RecordingsScreen.tsx:961, 969, 977, 988) | Not seen | Filters were not toggled today. Not verified on live artifact. |
| 78 | 38 Recordings | Today chip and rows | STILL APPLIES | Chip #293283 (theme.css:343); rows #1E2656 | Chip #1B2266 (approx); rows #232B78 (approx) | Seen live. |
| 79 | 39 Recordings Edit | Bottom bar | STILL APPLIES | #0D1237 with 1px #343D68 top border (RecordingsScreen.tsx:1738) | Dark #0E1236 (approx) | Seen live. |
| 80 | 39 Recordings Edit | Clear / Select All / Unlocked | STILL APPLIES | #343D68, rounded 4px, weight 500 (RecordingsScreen.tsx:1749-1768) | #EEF6FD pills, #293283 text | Seen live. |
| 81 | 39 Recordings Edit | Lock, Alarm, Trash | STILL APPLIES | Lock #FFC7BD, Alarm #FCEAAD / #293283, Trash #B95555 (RecordingsScreen.tsx:1833, 1851, 1889) | Lock pink, Alarm yellow, Trash red; small rounded | Seen live after ticking one row. |
| 82 | 39 Recordings Edit | Checkbox, checked | STILL APPLIES | #C9D9F2 fill, #293283 check, 4px (RecordingsScreen.tsx:1614) | Pink fill | Seen live. |
| 83 | 39 Recordings Edit | Restore, Delete, disabled state | CHANGED | Restore #BFE3D9; Delete #B85555; disabled #343D68 / #CED4E7 (RecordingsScreen.tsx:1795, 1811) | Disabled state now visible: Lock / Alarm / Trash as dark navy tiles (about #232B78) with pale text | The sheet's "disabled state not shown" no longer holds. Restore / Delete (Trashed view) not reopened. |
| 84 | 40 Help | Heading, links and buttons | STILL APPLIES | text-5xl bold; links #C9D9F2; Back / Send log #343D68 (App.tsx:2306, 2313, 2317) | "Looking for *help?*" serif; pink links; #EEF6FD pills | Seen live. |
| 85 | 41 Settings | Back and Reset | STILL APPLIES | #343D68, rounded-lg (SettingsScreen.tsx:813) | #EEF6FD pills | Seen live. |
| 86 | 41 Settings | Camera Settings button | STILL APPLIES | #C9D9F2, 4px (SettingsScreen.tsx:866) | Pink pill | Seen live. |
| 87 | 41 Settings | Alarm Sound A to F | NOT VERIFIED | Selected #C9D9F2; others #48527A (SettingsScreen.tsx:1270-1276) | Not seen | The row sits below the visible area of the frame. Not verified on live artifact. |
| 88 | 41 Settings | Section cards, - and + | STILL APPLIES | Cards #1E2656; - / + #343D68 (SettingsScreen.tsx:2252) | Cards #232B78 (approx) | Seen live. |
| 89 | 42 Reset | Dialog and buttons | STILL APPLIES | Dialog #1E2656; buttons #343D68 600; Erase #B85555; Cancel #C9D9F2 (SettingsScreen.tsx:1774, 1806) | #1B2266 pills; Erase red pill; Cancel pink; card #232B78 (approx) | Seen live. |
| 90 | 43 Camera Settings | Buttons and controls | STILL APPLIES | Back #343D68; Edit / Change #C9D9F2 4px; segmented #C9D9F2 (SettingsScreen.tsx:2106-3061) | Back #EEF6FD pill; Edit / Change pink pills; segmented pink | Seen live. |

## Counts

| Status | Rows |
|---|---|
| STILL APPLIES | 74 |
| CHANGED | 7 (25, 30, 41, 54, 57, 60, 83) |
| NO LONGER APPLIES | 0 |
| NOT VERIFIED | 9 (34, 40, 53, 55, 56, 58, 70, 77, 87) |
