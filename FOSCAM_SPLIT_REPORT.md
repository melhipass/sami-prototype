# Foscam / Sami Haven split report

Date: 2026-12-17. Read-only analysis of every uncommitted change compared with HEAD (`acd03a7 color red change`). No source file was changed to produce it.

**Sources**
- `git status`, `git diff HEAD` and `git show HEAD:<file>` on the working tree.
- The untracked files were read in full.
- Line numbers are current working-tree line numbers unless marked "HEAD".
- Paths are relative to `src/app/components/` unless they start with `App.tsx` (`src/app/App.tsx`) or `public/`.

**Groups**

| Group | Meaning | Switch |
|---|---|---|
| A | Matt's content/layout changes in screens shared by both versions | OFF and ON |
| A′ | Also shared by both versions, but **not** from Matt: the optional analytics-consent checkbox (earlier task). I kept it apart so it is not mistaken for a Matt change. | OFF and ON |
| B | Content that exists only for Sami Haven | ON only |
| C | Flow changes: Camera Selection, step order, Back/Cancel destinations, stepper | ON only |
| D | Not onboarding | Per row |

**How MIXED is used here.** A file is MIXED when it combines a group that shows with the switch OFF (A, A′, D) with a group that must hide (B, C), so it needs wrapping inside the file. A file that only combines B and C is marked "B + C (ON-only)": the whole file hides, so nothing inside it needs splitting.

---

## 1. Changed files

### App code

| # | File | Status | Groups | MIXED? |
|---|---|---|---|---|
| 1 | `onboarding/OnboardingFlow.tsx` | modified | A, A′, B, C | **MIXED** |
| 2 | `onboarding/PowerConnection.tsx` | modified | A, B | **MIXED** |
| 3 | `onboarding/CameraIdentified.tsx` | modified | A, B | **MIXED** |
| 4 | `onboarding/NetworkCheck.tsx` | modified | A, B | **MIXED** |
| 5 | `onboarding/LocationExplainer.tsx` | modified | A, B | **MIXED** |
| 6 | `onboarding/ConnectivityTest.tsx` | modified | A, B | **MIXED** |
| 7 | `App.tsx` | modified | A′, C, D | **MIXED** |
| 8 | `SettingsScreen.tsx` | modified | C, D | **MIXED** |
| 9 | `onboarding/WelcomeScreen.tsx` | modified | A | no |
| 10 | `onboarding/DisclaimerScreen.tsx` | modified | A, A′ | no (both apply OFF and ON) |
| 11 | `onboarding/CameraConnected.tsx` | modified | A | no |
| 12 | `onboarding/CreatePassword.tsx` | modified | A | no |
| 13 | `onboarding/PasswordManagement.tsx` | modified | A | no |
| 14 | `CameraWifiPicker.tsx` | modified | B | no |
| 15 | `onboarding/SetupGuide.tsx` | modified | B | no |
| 16 | `onboarding/WiFiSelection.tsx` | modified | B | no |
| 17 | `onboarding/CameraSelection.tsx` | untracked | C (also holds the "Sami Haven" option, B) | B + C (ON-only) |
| 18 | `onboarding/ScanQR.tsx` | untracked | B | no |
| 19 | `onboarding/EnterCameraCode.tsx` | untracked | B | no |
| 20 | `public/assets/camera-samicam.png` | untracked | C (used only by CameraSelection) | no |
| 21 | `public/assets/camera-sami3.png` | untracked | C (used only by CameraSelection) | no |
| 22 | `public/assets/sami-cam-reset-button.jpg` | untracked | B (Sami Haven reset popup) | no |

### Not app code

These are not part of the prototype build. Keep or delete them as you like; they need no switch.

| File | Status | Note |
|---|---|---|
| `.DS_Store` | modified | macOS Finder metadata |
| `ALONZO_ARTIFACT_DIFF.md`, `ALONZO_ARTIFACT_DIFF_PART2.md`, `ALONZO_ARTIFACT_DIFF_PART3.md`, `NEW_CHANGES_REVIEW.md`, `SHEET_REVIEW.md` | untracked | Review documents from earlier tasks |

### What each non-MIXED file contains

- **WelcomeScreen (A):**
  - Layout: logo 72px from the top, buttons 34px from the bottom.
  - Title "Helping families / sleep without fear." and the new lead text.
  - The iOS hardware card is removed; the Android card is kept (`isAndroid &&`, line 34).
  - Buttons say "Continue" and "Learn More".
- **DisclaimerScreen:**
  - A: heading "Important disclaimers" (line 59) and `!mt-9` above Continue (line 163).
  - A′: analytics-consent checkbox (lines 112-124) and its props (lines 7-8, 11).
- **CameraConnected, CreatePassword, PasswordManagement (A):** fixed top icon (`pt-24 … before:h-6 before:shrink`) and buttons pinned to the bottom with `mt-auto`. CreatePassword also changes the heading to "Create a camera password" (line 92).
- **CameraWifiPicker (B):** `cameraModel` prop.
  - When `samicam`: hides the "select a Sami network" hint (line 98), shows the reset warning (line 279) and the shorter success text (line 344).
  - It defaults to `'sami3'`. Settings opens it without `cameraModel` (`SettingsScreen.tsx:3668`), so Settings always gets the SAMi-3 copy.
- **SetupGuide (B):** Sami Haven QR guide card branch (lines 45-61, plus `QrCode` import and `SAMI_CAM_QR_GUIDE_URL` / `handleOpenSamiCamQrGuide`). The SAMi-3 cards are unchanged.
- **WiFiSelection (B):** hides the "select a Sami network" hint when `samicam` (line 130).

---

## 2. Exact places in MIXED files

### 2.1 `onboarding/OnboardingFlow.tsx` (`OnboardingFlow` component)

**A (Matt layout, shared)**
- Step 12 "Permissions Required": new root and inner layout (lines 700-701) and buttons pinned with `mt-auto` (line 716).
  - The SAMi-3 text inside it (lines 711-712) is unchanged from HEAD.

**A′ (consent, shared)**
- Props `enableSentData` / `setEnableSentData`: interface (lines 33-34), signature (line 46), and passed to `DisclaimerScreen` (lines 375-376).

**B (Sami Haven only)**
- State:
  - `qrScanAttempt`, `manualCodeAttempt`, `noWifiShown` (lines 54-57).
  - `cameraModel` (line 51) is shared with C.
- Handlers:
  - `handleLightIsGreen`: Android `samicam` branch → step 20 (lines 136-137).
  - Sami Haven helpers: `samiCamWifiStep`, `handleScanSuccess`, `handleSamiCamWifiConfigured`, `handleQrScan` (lines 145-180).
  - `handleLocalNetworkPermission`: `samicam` → 20 (lines 196-197).
  - `handleManualCodeSubmit` and `handleCameraPermission` (lines 202-217).
  - `handleNetworkCheckComplete`: `samicam` → Wi-Fi step (lines 224-226).
  - `handleTestComplete`: `cameraModel !== 'samicam'` guard, so Sami Haven skips step 17 (line 284).
- Render, `cameraModel={cameraModel ?? 'sami3'}` props passed to children:
  - lines 390 (SetupGuide), 402 (PowerConnection), 406 (LocationExplainer), 517 (NetworkCheck), 527 (CameraIdentified), 549 (ConnectivityTest), 553 (WiFiSelection).
  - They are harmless with the switch OFF because `cameraModel` stays `null`.
- Render, Sami Haven-only screens:
  - step 19 "Allow Sami to access your camera?" (lines 457-480)
  - step 27 Bluetooth popup with "Sami Haven" (lines 481-504)
  - step 20 ScanQR (lines 616-623)
  - step 22 "Not a Sami Haven Code" (lines 625-657)
  - step 26 Sami Haven "No Cameras Found" (lines 659-668)
  - steps 24 and 25 demo errors (lines 669-686)
  - step 23 and its `CameraWifiPicker cameraModel="samicam"` (lines 688-697)
- Render, `samicam` branches inside shared steps:
  - step 7: lines 508-509, 512-514, 516
  - step 8 cancel: line 526
  - step 9 cancel: line 533
  - step 13 open-network success: lines 561-563
  - step 15 success: lines 602-603
  - step 12: Sami Haven text (lines 708-710) and "Go to Settings" → 19 (line 718)

**C (flow, ON only)**
- Imports: `CameraSelection`, `ScanQR` (lines 7-8).
- `handleDisclaimerAccept` → step 18 (lines 95-97). HEAD: Android → 13, iOS → 2.
- `handleCameraSelectionContinue` and `handleCameraSelectionBack` (lines 102-116).
- `handleSetupGuideCancel` (lines 122-132):
  - iOS now always → 18.
  - HEAD: re-pairing → `onCancel()`, full onboarding → 0.
- Step 18 render, `CameraSelection` (lines 379-386).
- Step 3 `onGoBack`: `samicam` → 2 (line 400). SAMi-3 keeps 13.
- Step 4 `onContinue` (line 406):
  - iOS SAMi-3 now → 5.
  - HEAD: iOS → 16.
  - The step 16 screen was **deleted** (HEAD lines 474-506). See section 3.
- Step 13 `onCancel` → `samicam ? 20 : 18` (line 576). HEAD: re-pairing → `onCancel()`, full onboarding → 0.
- Step 22 "I have a SAMi-3" → resets `cameraModel` and goes to 18 (line 649).
- `getStepperConfig` (lines 309-351):
  - New `isSamiCam`, `inConnect`, `inPrepareWifi` helpers (lines 310-318).
  - Steps 18, 19, 27 and 20-26 mapped.
  - Android label "Wi-Fi" renamed to "Prepare" (lines 324-326, 339-342).
  - Step 16 dropped from the Permissions index.

### 2.2 `onboarding/PowerConnection.tsx` (`PowerConnection`)
- **B:**
  - `cameraModel` prop (lines 9, 12).
  - Whole `if (cameraModel === 'samicam')` branch (lines 17-104): "Setup your Sami Haven", the 2 numbered steps, "I heard the voice message", the reset popup and the reset image.
  - `X` import.
- **A:** SAMi-3 branch layout: root and inner (lines 107-108), icon without `mt-16`, buttons `mt-auto` (line 142).

### 2.3 `onboarding/CameraIdentified.tsx` (`CameraIdentified`)
- **B:**
  - `cameraModel` prop (lines 10, 22) and `isSamiCamEmpty` (line 23).
  - "We couldn't find your Sami Haven nearby": the `isSamiCamEmpty` part of line 51.
  - Sami Haven card text (lines 81-86).
  - "Scan Again" label (line 111).
- **A:**
  - Empty-state layout: root and inner (lines 32-35), alert icon without `mt-16` (line 44), buttons `mt-auto` (line 96).
  - SAMi-3 card text: `<br/><br/>` replaced by `block mb-3` (line 88).
  - The SAMi-3 "No Cameras Found" screen (step 8 with an empty list) uses this layout too.

### 2.4 `onboarding/NetworkCheck.tsx` (`NetworkCheck`)
- **B:**
  - `cameraModel` prop (lines 33, 36).
  - Default camera name `'Sami Haven'` (line 64).
  - "Searching for your Sami Haven..." and its subtitle (lines 166-177).
- **A:**
  - VPN screen: root and inner (lines 76-77), icon without `mt-16`, buttons `mt-auto` (line 92).
  - No Wi-Fi screen: same (lines 113-114, 129).

### 2.5 `onboarding/LocationExplainer.tsx` (`LocationExplainer`)
- **B:** `cameraModel` prop (lines 6, 9) and the Sami Haven text branch (lines 20-26).
- **A:** root and inner layout (lines 11-12) and buttons `mt-auto` (line 28). The SAMi-3 text is unchanged.

### 2.6 `onboarding/ConnectivityTest.tsx` (`ConnectivityTest`)
- **B:** `cameraModel` prop (lines 7, 10) and the "Adding Camera" title (line 39).
- **A:** root layout `pt-24 … before:h-6 before:shrink` (line 33).

### 2.7 `App.tsx` (`AppContent`)
- **D (both cameras):** `enableSentData` default changed from `true` to `false` (line 437).
- **A′:** `enableSentData` / `setEnableSentData` passed to `OnboardingFlow` (lines 2214-2215).
- **C:** "Initial Setup" banner, Continue → `setOnboardingInitialStep(18)` (line 2885). HEAD: Android → 13, iOS → 2.

### 2.8 `SettingsScreen.tsx` (`SettingsScreen`)
- **C:** "Add Sami Camera" row → `setOnboardingInitialStep(18)` (line 872). HEAD: Android → 13, iOS → 2.
- **D (both cameras):** Usage Data label replaced with the consent sentence, plus `gap-4`, `flex-1 min-w-0` and `flex-shrink-0` (lines 1598-1602).

---

## 3. Onboarding flow: HEAD vs now with the selection screen skipped

Step numbers are `step` values in `OnboardingFlow`. "Back" means the Back, Cancel or Exit action on that screen.

### 3.1 HEAD (Vercel)

**iOS, full onboarding.** Stepper labels: Disclaimers, Guide, Permissions, Connect.

| Order | Step | Screen | Next | Back | Stepper |
|---|---|---|---|---|---|
| 1 | 0 | Welcome | 1 | (none) | hidden |
| 2 | 1 | Disclaimers | 2 | 0 | Disclaimers |
| 3 | 2 | Setup Guide | 3 | 0 (Welcome) | Guide |
| 4 | 3 | Verify Camera is Ready | 4 | "Having trouble" → 2 | Guide |
| 5 | 4 | Access Permissions | **16** | 3 | Permissions |
| 6 | 16 | Permissions Required ("Location Services off" demo) | Go to Settings → 5 | Exit Setup → 0 | Permissions |
| 7 | 5 | Location popup | 6 (Don't Allow → 12) | (none) | Permissions |
| 8 | 6 | Local Network popup | 7 (Don't Allow → 12) | (none) | Permissions |
| (alt) | 12 | Permissions Required | Go to Settings → 5 | Exit Setup → 0 | Permissions |
| 9 | 7 | Searching (shows No Wi-Fi, then VPN demo, then search) | 8 | 2 | Connect |
| 10 | 8 | Cameras Found / No Cameras Found | 9 (new) or 10 (existing) | 2 | Connect |
| 11 | 9 / 10 | Create password / Camera password | 11 | 8 | Connect |
| 12 | 11 | Testing Camera Connection | 17 (non-Sami network) or app | (none) | Connect |
| 13 | 17 | Camera connected | app | (none) | Connect |

**iOS, re-pairing** (Settings > Add Sami Camera, or the Initial Setup banner):
- Starts at step 2, with `skipPermissions = true`.
- Same order from step 2. Setup Guide Back → `onCancel()`, which exits the flow.
- Stepper labels: Guide, Permissions, Connect. Steps 4, 5, 6 and 16 are in Permissions; step 12 is not mapped in re-pairing.

**Android, full onboarding.** Stepper labels: Disclaimers, **Wi-Fi**, Verify, Connect.

| Order | Step | Screen | Next | Back | Stepper |
|---|---|---|---|---|---|
| 1 | 0 | Welcome | 1 | (none) | hidden |
| 2 | 1 | Disclaimers | 13 | 0 | Disclaimers |
| 3 | 13 | Select Wi-Fi Network | 14 (or 3 if open network) | **0 (Welcome)** | Wi-Fi |
| 4 | 14 / 15 | Wi-Fi password / testing | 3 | 13 | Wi-Fi |
| 5 | 3 | Verify Camera is Ready | 7 | Go Back → 13 | Verify |
| 6 | 7 | Searching | 8 | 13 | Connect |
| 7 | 8 | Cameras Found | 9 / 10 | 13 | Connect |
| 8 | 9 / 10 → 11 | Password, then test | app (Android skips 17) | 8 | Connect |

**Android, re-pairing:**
- Starts at step 13. Wi-Fi Back → `onCancel()`, which exits the flow.
- Stepper labels: **Wi-Fi**, Verify, Connect.

### 3.2 Now, with Camera Selection (step 18) skipped and `cameraModel = null` (behaves as SAMi-3)

These are the same tables, showing only the rows that behave differently today. Every row not listed matches HEAD.

| Path | Place | HEAD | Now | Flag |
|---|---|---|---|---|
| iOS + Android full | Disclaimers → next | iOS 2, Android 13 | 18 (Camera Selection) | Expected: this is the selection screen |
| iOS + Android re-pair | Entry step (`SettingsScreen.tsx:872`, `App.tsx:2885`) | iOS 2, Android 13 | 18 | Expected: the selection screen, but the entry points live outside `OnboardingFlow` |
| iOS full | Setup Guide (2) Back | 0 (Welcome) | **18** | **DIFFERENCE**: Back goes to the selection screen |
| iOS re-pair | Setup Guide (2) Back | `onCancel()` (exits) | **18** | **DIFFERENCE** |
| iOS full + re-pair | Access Permissions (4) → next | **16** ("Location Services off" demo) | **5** (step 16 deleted) | **DIFFERENCE IN ORDER**: one SAMi-3 screen is gone |
| Android full | Wi-Fi Selection (13) Back | 0 (Welcome) | **18** | **DIFFERENCE** |
| Android re-pair | Wi-Fi Selection (13) Back | `onCancel()` (exits) | **18** | **DIFFERENCE** |
| Android full | Stepper label 2 | "Wi-Fi" | **"Prepare"** | **STEPPER DIFFERENCE** |
| Android re-pair | Stepper label 1 | "Wi-Fi" | **"Prepare"** | **STEPPER DIFFERENCE** |
| iOS full + re-pair | Stepper, Permissions index | includes 16 | 16 removed (19, 27 added; Sami Haven only) | Follows from the step 16 removal; no visible change otherwise |
| All | Stepper, Connect index | 7, 8, 9, 10, 11 (+17 on iOS) | Same, plus Sami Haven-only steps 20, 22-26 | No visible change for SAMi-3 |

Everything else matches HEAD for SAMi-3:
- Step 3 Back (13) and step 3 "Having trouble" (2).
- Step 4 Back (3), and steps 5 and 6 including their "Don't Allow" → 12.
- Step 7 Back (iOS 2, Android 13), the No Wi-Fi → VPN demo (`networkCheckAttempt`), and `isFirstAttempt`.
- Step 8 Back (iOS 2, Android 13); steps 9 and 10 Back (8); step 11 → 17 / app.
- Steps 13 → 14 → 15 → 3 on Android, and step 12's buttons (5 / 0).
- Disclaimers Back (0).

Layout and content changes (group A) also apply with the switch OFF, as intended: Welcome, Disclaimers, the fixed icon and bottom buttons on 3, 4, 7 (errors), 8 (empty), 9, 10, 11, 12 and 17, and "Create a camera password".

---

## 4. Places outside onboarding where a camera type or "Sami Haven" can be seen or chosen

None of them shows "Sami Haven" or lets the user choose a camera type. Two of them open the onboarding **on the Camera Selection screen**, so with the switch OFF they must go back to the HEAD entry step.

| Place | What the user sees | Current behavior | Needed with switch OFF |
|---|---|---|---|
| Settings > camera row "Add Sami Camera" (`SettingsScreen.tsx:883`, action at line 872) | "Add Sami Camera" (unchanged from HEAD) | Opens onboarding at step 18 (Camera Selection) | Open at HEAD step (Android 13, iOS 2) |
| "Initial Setup" banner, Continue (`App.tsx:2876-2885`) | "Confirm your Sami camera is plugged in…" (unchanged) | Opens onboarding at step 18 | Open at HEAD step (Android 13, iOS 2) |
| Settings > Camera Wi-Fi picker (`SettingsScreen.tsx:3668`) | SAMi-3 copy | Never passes `cameraModel`, so always SAMi-3 copy | Nothing to hide |

No Foscam-specific settings were found: Camera Settings, Night Vision, Record Schedule, Recording settings, Recordings and the Analytics dashboard have **no uncommitted changes**, and nothing outside onboarding references `samicam`, "Sami Haven" or "Foscam" (searched across `src/`).

---

## 5. Strings renamed to "Sami Haven"

Compared with HEAD, **no existing string was renamed**. HEAD has no "Sami Cam" or "Sami Haven" text at all. Every "Sami Haven" string below is new, and the renames from "Sami Cam" happened in earlier uncommitted work.

All of them sit behind `cameraModel === 'samicam'` or in screens only the Sami Haven path reaches, so none is visible on the SAMi-3 path or with the switch OFF.

| String | File:line | Visible on SAMi-3 path? |
|---|---|---|
| "Sami Haven" (camera option) | `onboarding/CameraSelection.tsx:14` | No: screen hidden with the switch OFF |
| "Sami Haven QR Code Guide" / "Setup your Sami Haven by scanning its QR code" | `onboarding/SetupGuide.tsx:56-57` | No: `samicam` branch |
| "Setup your Sami Haven" / "Plug in your Sami Haven" / reset image alt | `onboarding/PowerConnection.tsx:25, 33, 86` | No: `samicam` branch |
| Location explainer text "…QR code on your Sami Haven…" | `onboarding/LocationExplainer.tsx:21` | No: `samicam` branch |
| "Sami uses Bluetooth to find and connect to your Sami Haven." | `onboarding/OnboardingFlow.tsx:486` | No: step 27, reached only from step 19 (Sami Haven only) |
| Permissions Required text "…QR code on your Sami Haven…" | `onboarding/OnboardingFlow.tsx:709` | No: `samicam` branch of step 12 |
| "It's on the back of your Sami Haven near where the power cable goes." | `onboarding/ScanQR.tsx:32` | No: step 20, Sami Haven only |
| "…on the back of your Sami Haven." (Enter the camera code) | `onboarding/EnterCameraCode.tsx:35` | No: popup inside ScanQR |
| "Not a Sami Haven Code" / "…doesn't belong to a Sami Haven…" | `onboarding/OnboardingFlow.tsx:632, 637` | No: step 22, Sami Haven only |
| "We couldn't find your Sami Haven nearby" | `onboarding/CameraIdentified.tsx:51` | No: only when `isSamiCamEmpty` |
| "Searching for your Sami Haven..." | `onboarding/NetworkCheck.tsx:167` | No: `samicam` branch |
| Default camera name `'Sami Haven'` (not displayed) | `onboarding/NetworkCheck.tsx:64` | No: `samicam` branch; SAMi-3 keeps `'Sami Camera'` |

**No errors to flag:** no "Sami Haven" string is visible with the switch OFF.

"Sami Camera" strings still visible on the SAMi-3 path:
- the Android Welcome card (`onboarding/WelcomeScreen.tsx:39`)
- the SAMi-3 Setup Guide cards (`onboarding/SetupGuide.tsx:90-91, 104-105`)
- Settings "Add Sami Camera" (`SettingsScreen.tsx:883`)

All of them are unchanged from HEAD and correct for the switch OFF.

---

## 6. Risks, doubts and assumptions

1. **Step 16 was deleted, not branched.** The iOS SAMi-3 "Permissions Required: Location Services off" demo screen (HEAD step 16, shown right after Access Permissions) no longer exists, so the switch-OFF flow has one screen fewer than Vercel.
   - I could not tell from the code whether this was meant for both cameras.
   - If the switch OFF must match Vercel exactly, step 16 has to come back for the switch OFF.
2. **Back destinations that now point to Camera Selection.**
   - The iOS Setup Guide Back and the Android Wi-Fi Selection Back go to step 18 even for SAMi-3.
   - With the switch OFF they must go back to the HEAD destinations: Welcome (0) in full onboarding, or exit (`onCancel`) when re-pairing.
3. **Android stepper label "Wi-Fi" → "Prepare".** The rename applies to SAMi-3 too. With the switch OFF it must read "Wi-Fi" to match Vercel.
4. **Entry points outside `OnboardingFlow`.** `SettingsScreen.tsx:872` and `App.tsx:2885` start the flow at step 18, so the switch needs to reach these two places as well, not only `OnboardingFlow`.
5. **The analytics-consent change (A′) is not from Matt.** I assumed it applies with the switch OFF and ON, like group A. It covers:
   - the Disclaimers checkbox
   - the Settings label
   - `enableSentData` now defaults to `false`

   This changes Vercel behavior: Usage Data was ON by default in HEAD.
6. **Matt content is in shared screens and also in Sami Haven branches.** For example, the 09b two-step layout and texts are Matt's design, but they only exist inside the `samicam` branch. I classified them as B because they only show with the switch ON.
7. **`cameraModel ?? 'sami3'` props.**
   - Assumption: with the switch OFF `cameraModel` stays `null`, so every child gets `'sami3'` and all `samicam` branches stay closed.
   - This holds only if nothing else sets `cameraModel`. Today only `CameraSelection` (`onSelect`, line 382) and step 22 (line 649, which sets it to `null`) do.
8. **Group D examples from the request were not found.** Camera Settings, Night Vision, Record Schedule, Recording settings, Recordings and the Analytics dashboard have no uncommitted changes and no Foscam-specific code. If Foscam settings exist, they are not in this working tree; they may be in a design artifact or another branch.
9. **"Vercel = HEAD"** is assumed as instructed. I did not check the live Vercel deployment.
10. **Stale text in the Analytics dashboard (not a switch issue).** It still describes the Welcome screen as having "Configure My Sami Camera and Learn More About Sami actions" (`AnalyticsDashboard.tsx:825`). That text is unchanged from HEAD and is not a camera-type reference.
