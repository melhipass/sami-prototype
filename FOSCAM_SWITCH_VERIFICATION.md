# Foscam / Sami Haven switch: verification

Date: 2026-12-17.

**How this was checked.** The app needs a login, so it was not opened in a browser. I traced every step by reading the code. `npx tsc --noEmit` passes (exit 0).

**Sources**
- The HEAD tables in FOSCAM_SPLIT_REPORT.md (section 3.1) and `git show HEAD:src/app/components/onboarding/OnboardingFlow.tsx`.
- Line numbers below refer to the current working tree. Paths are relative to `src/app/`.

## What was implemented

| Item | Where |
|---|---|
| Switch state `includeSamiHaven`, default `false`. In-memory React state, same as the theme toggle; no localStorage or sessionStorage. | `App.tsx:47` |
| Switch control on the first screen (under the theme selector). Label "Include Sami Haven (Foscam camera)", `role="switch"`. Same pill container (`rounded-full p-1 bg-app-sunken`), font and colour tokens as the theme selector. | `App.tsx:2062-2077` |
| Switch passed to the onboarding and to Settings | `App.tsx:2236` (`OnboardingFlow`), `App.tsx:2690` (`SettingsScreen`) |
| "Initial Setup" banner, Continue: step 18 only when the switch is ON; otherwise iOS → 2, Android → 13 | `App.tsx:2908` |
| Settings > "Add Sami Camera": same rule | `components/SettingsScreen.tsx:876` (prop added at lines 19 and 227) |
| Disclaimers, Continue: step 18 only when ON; otherwise Android → 13, iOS → 2 (HEAD) | `components/onboarding/OnboardingFlow.tsx:97-105` |
| Setup Guide, Back: HEAD logic when OFF; current logic when ON | `OnboardingFlow.tsx:130-149` |
| Wi-Fi Selection (13), Back: HEAD logic when OFF; current logic when ON | `OnboardingFlow.tsx:595-603` |
| Camera Selection only renders when ON (render guard) | `OnboardingFlow.tsx:398` |
| Android stepper label: "Wi-Fi" when OFF, "Prepare" when ON | `OnboardingFlow.tsx:337`, used at lines 343-345 and 358-361 |
| Step 16 restored: Access Permissions (4) → 16 on iOS for SAMi-3. Sami Haven still goes 4 → 19. | `OnboardingFlow.tsx:425` |
| Step 16 screen, with HEAD text and buttons in step 12's current layout (icon on top, buttons pinned with `mt-auto`) | `OnboardingFlow.tsx:763-793` |
| Step 16 added back to the iOS stepper (Permissions), in full onboarding and re-pairing, as in HEAD | `OnboardingFlow.tsx:349`, `OnboardingFlow.tsx:366` |
| Default theme Dark Mode 2 | `App.tsx:44` (see "Initial theme" below) |

No Sami Haven content, analytics-consent code or Matt layout change was touched.

---

## Switch OFF

**Why nothing Sami Haven can show.** With the switch OFF:
- `cameraModel` stays `null`, because only Camera Selection sets it (`OnboardingFlow.tsx:401`), and Camera Selection is never reached (see "Checks" below).
- Every child component therefore receives `cameraModel ?? 'sami3'`.
- Every `cameraModel === 'samicam'` branch stays closed.

### OFF: iOS, full onboarding
Stepper labels: Disclaimers, Guide, Permissions, Connect.

| # | Step | Screen | Next | Back | Stepper |
|---|---|---|---|---|---|
| 1 | 0 | Welcome | Continue → 1 | (none) | hidden |
| 2 | 1 | Disclaimers | Continue → 2 | Cancel → 0 | Disclaimers |
| 3 | 2 | Setup Guide | Continue → 3 | Cancel → 0 | Guide |
| 4 | 3 | Verify Camera is Ready | Light is green → 4 | Having trouble → 2 | Guide |
| 5 | 4 | Access Permissions | Continue → 16 | Cancel → 3 | Permissions |
| 6 | 16 | Permissions Required (Location Services off) | Go to Settings → 5 | Exit Setup → 0 | Permissions |
| 7 | 5 | Location popup | Allow → 6 | Don't Allow → 12 | Permissions |
| 8 | 6 | Local Network popup | Allow → 7 | Don't Allow → 12 | Permissions |
| alt | 12 | Permissions Required | Go to Settings → 5 | Exit Setup → 0 | Permissions |
| 9 | 7 | Searching (No Wi-Fi, then VPN demo, then search) | → 8 | Back → 2 | Connect |
| 10 | 8 | Cameras Found / No Cameras Found | new camera → 9, existing → 10 | Cancel → 2 | Connect |
| 11 | 9 / 10 | Create a camera password / Camera password | → 11 | Cancel → 8 | Connect |
| 12 | 11 | Testing Camera Connection | non-Sami network → 17, otherwise app (fail → 10) | (none) | Connect |
| 13 | 17 | Camera connected | app | (none) | Connect |

### OFF: iOS, re-pairing
Entry from Settings > Add Sami Camera, or from the Initial Setup banner. Starts at **step 2**, with `skipPermissions` on. Stepper labels: Guide, Permissions, Connect.

| # | Step | Screen | Next | Back | Stepper |
|---|---|---|---|---|---|
| 1 | 2 | Setup Guide | → 3 | Cancel → exit (`onCancel`) | Guide |
| 2 | 3 | Verify Camera is Ready | → 4 | Having trouble → 2 | Guide |
| 3 | 4 | Access Permissions | → 16 | → 3 | Permissions |
| 4 | 16 | Permissions Required (Location Services off) | → 5 | Exit Setup → 0 | Permissions |
| 5-6 | 5, 6 | Location / Local Network popups | → 6 → 7 | Don't Allow → 12 | Permissions |
| alt | 12 | Permissions Required | → 5 | Exit Setup → 0 | not mapped (hidden), as in HEAD |
| 7+ | 7 → 8 → 9/10 → 11 → 17 | same as full onboarding | same | same | Connect |

### OFF: Android, full onboarding
Stepper labels: Disclaimers, **Wi-Fi**, Verify, Connect.

| # | Step | Screen | Next | Back | Stepper |
|---|---|---|---|---|---|
| 1 | 0 | Welcome | → 1 | (none) | hidden |
| 2 | 1 | Disclaimers | → 13 | → 0 | Disclaimers |
| 3 | 13 | Select Wi-Fi Network | secured → 14, open → 3, hidden with password → 15 | Back → 0 | Wi-Fi |
| 4 | 14 | Wi-Fi password | → 15 | → 13 | Wi-Fi |
| 5 | 15 | Wi-Fi testing | first try fails → 14, then → 3 | → 13 | Wi-Fi |
| 6 | 3 | Verify Camera is Ready | → 7 | Go Back → 13 | Verify |
| 7 | 7 | Searching | → 8 | Back / Cancel → 13 | Connect |
| 8 | 8 | Cameras Found | → 9 / 10 | → 13 | Connect |
| 9 | 9 / 10 | Password | → 11 | → 8 | Connect |
| 10 | 11 | Testing Camera Connection | app (Android skips 17) | (none) | Connect |

### OFF: Android, re-pairing
Starts at **step 13**, with `skipPermissions` on. Stepper labels: **Wi-Fi**, Verify, Connect. Same order as the full onboarding from step 13, except:
- Step 13 Back → exit (`onCancel`).
- Step 13 also continues straight to step 3 when the chosen network is the current one.

### OFF compared with HEAD

**Order, Back destinations and stepper: no differences.** Every row above matches FOSCAM_SPLIT_REPORT.md section 3.1. All four differences listed there are fixed:

| Difference listed in the split report | Now with the switch OFF |
|---|---|
| Setup Guide Back went to 18 | 0 in full onboarding, exit when re-pairing, as in HEAD |
| Access Permissions → 5 (step 16 missing) | → 16, as in HEAD |
| Android Wi-Fi Back went to 18 | 0 in full onboarding, exit when re-pairing, as in HEAD |
| Android stepper said "Prepare" | "Wi-Fi", in full onboarding and re-pairing, as in HEAD |

The stepper code still lists step 18 and the Sami Haven steps (19, 20, 22-27), but those steps cannot be reached with the switch OFF, so nothing visible changes.

**Differences from HEAD that remain** (none of them changes order, Back or stepper):
1. **Matt's content and layout changes in shared screens (group A):**
   - Welcome: new title, lead text, layout, "Continue" / "Learn More", iOS card removed (Android keeps its card).
   - Disclaimers: "Important disclaimers" heading, extra space above Continue.
   - Icon at the top and buttons at the bottom on steps 3, 4, 7 (No Wi-Fi and VPN screens), 8 (empty list), 9, 10, 11, 12, 16 and 17.
   - Step 9 heading "Create a camera password"; smaller gap in the step 8 empty-state card.
   - Step 16 uses this same layout; its text and buttons are HEAD's.
2. **Analytics consent (kept in both states, as you asked; not from Matt):**
   - the checkbox on Disclaimers
   - the Settings label
   - `enableSentData` now defaults to `false` (HEAD: `true`)

---

## Switch ON

These match how the prototype behaved before this change, with one addition: step 16 now appears on the iOS SAMi-3 path (point 4 of the request). Camera Selection (18): Continue → SAMi-3: iOS 2 / Android 13; Sami Haven: 2. Back → 1, or exit when re-pairing.

### ON: iOS, full onboarding
Stepper labels: Disclaimers, Guide, Permissions, Connect.

| # | Step | SAMi-3: Next / Back | Sami Haven: Next / Back | Stepper |
|---|---|---|---|---|
| 1 | 0 Welcome | → 1 | → 1 | hidden |
| 2 | 1 Disclaimers | → 18 / → 0 | → 18 / → 0 | Disclaimers |
| 3 | 18 Camera Selection | → 2 / → 1 | → 2 / → 1 | Guide |
| 4 | 2 Setup Guide | → 3 / → 18 | → 3 / → 18 (QR guide card) | Guide |
| 5 | 3 Verify / Setup your Sami Haven | → 4 / Having trouble → 2 | I heard the voice message → 4 / Go back → 2; Didn't hear → reset popup | Guide |
| 6 | 4 Access Permissions | → 16 / → 3 | → 19 / → 3 | Permissions |
| 7 | 16 (SAMi-3) or 19 camera popup (Sami Haven) | 16: → 5 / Exit → 0 | 19: Allow → 27, Don't Allow → 12 | Permissions |
| 8 | 27 Bluetooth popup (Sami Haven only) | (not reached) | Allow → 5, Don't Allow → 12 | Permissions |
| 9 | 5, 6 popups | → 6 → 7; Don't Allow → 12 | → 6 → 20; Don't Allow → 12 | Permissions |
| alt | 12 Permissions Required | Go to Settings → 5 / Exit → 0 | Go to Settings → 19 / Exit → 0 | Permissions |
| 10 | Sami Haven only: 20 Scan QR → 22 (first scan) → 26 → 24 → 25 | (not reached) | 20 Back → 3; 22 Scan Again → 20, I have a SAMi-3 → 18; 26/24/25 Back → 20 | Connect |
| 11 | 7 Searching | → 8 / → 2 | → 23 / → 20 | Connect |
| 12 | 8 Cameras Found (SAMi-3) or 23 Wi-Fi picker (Sami Haven) | → 9/10 / → 2 | 23: → 9 / Cancel → 20 | Connect |
| 13 | 9 / 10 Password | → 11 / → 8 | 9: → 11 / → 23 | Connect |
| 14 | 11 Testing / Adding Camera | → 17 or app | → app (skips 17) | Connect |

### ON: iOS, re-pairing
- Starts at step 18. Camera Selection Back → exit.
- After that, same as the iOS full onboarding.
- Stepper labels: Guide (18, 2, 3), Permissions (4, 5, 6, 16, 19, 27), Connect.

### ON: Android, full onboarding
Stepper labels: Disclaimers, **Prepare**, Verify, Connect.

| # | Step | SAMi-3: Next / Back | Sami Haven: Next / Back | Stepper |
|---|---|---|---|---|
| 1 | 0 → 1 | → 1 → 18 | → 1 → 18 | hidden / Disclaimers |
| 2 | 18 Camera Selection | → 13 / → 1 | → 2 / → 1 | Prepare |
| 3 | 13 → 14 → 15 (SAMi-3) or 2 Setup Guide (Sami Haven) | 13 Back → 18; 14/15 → 13 | 2: → 3 / Back → 18 | Prepare |
| 4 | 3 Verify / Setup your Sami Haven | → 7 / Go Back → 13 | → 20 / Go back → 2 | Verify |
| 5 | Sami Haven only: 20, 22, 26, 24, 25 (as on iOS) | (not reached) | Back → 20 (20 Back → 3) | Connect |
| 6 | 7 Searching | → 8 / Back / Cancel → 13 | → 13 / → 20 | Connect |
| 7 | 8 (SAMi-3) or 13 → 14 → 15 Wi-Fi (Sami Haven) | → 9/10 / → 13 | 13: open network → 9, Back → 20; 14/15 → 13; 15 success → 9 | Connect |
| 8 | 9 / 10 → 11 | → app | 9 Back → 13; → app | Connect |

### ON: Android, re-pairing
- Starts at step 18. Camera Selection Back → exit.
- After that, same as the Android full onboarding.
- Stepper labels: **Prepare**, Verify, Connect.

---

## Checks

### Camera Selection cannot be reached with the switch OFF
Every way to set step 18:

| Source | Line | With the switch OFF |
|---|---|---|
| Disclaimers Continue | `OnboardingFlow.tsx:98-99` | goes to 13 / 2 |
| Setup Guide Back | `OnboardingFlow.tsx:131-139` | goes to 0 / 13 / exit |
| Wi-Fi Selection Back | `OnboardingFlow.tsx:596-602` | goes to 0 / exit |
| Step 22 "I have a SAMi-3" | `OnboardingFlow.tsx:676` | step 22 is reached only from Scan QR (20), which only the Sami Haven path reaches |
| Initial step from the Initial Setup banner | `App.tsx:2908` | 2 / 13 |
| Initial step from Settings > Add Sami Camera | `SettingsScreen.tsx:876` | 2 / 13 |
| Other initial steps | `App.tsx:2172, 2207, 2240, 2247` | always 0 |
| Render | `OnboardingFlow.tsx:398` | `step === 18 && includeSamiHaven`: never renders when OFF, even if step 18 were set |

### No "Sami Haven" text with the switch OFF
- Every "Sami Haven" string is inside a `cameraModel === 'samicam'` branch, or in a screen only the Sami Haven path reaches (steps 19, 20, 22, 23, 24-27, and the EnterCameraCode popup inside 20). The full list is in FOSCAM_SPLIT_REPORT.md section 5.
- With the switch OFF `cameraModel` is always `null`, so none of them renders.
- Outside onboarding there is no "Sami Haven" text at all. A search of `src/` finds matches only in onboarding files.
- Settings and the banner only change the start step, as shown above.

### Initial theme is Dark Mode 2
- **Set at `App.tsx:44`:** `useState<'light' | 'dark1' | 'dark2'>('dark2')`.
- `App.tsx:486-487` turns that into the `dark` and `dark2` classes on `<body>`, so it renders as `.dark.dark2`.
- **First load:** the state starts at `'dark2'`.
- **Restart:** `window.location.reload()` (`App.tsx:4017-4026`) resets all React state, so the theme is Dark Mode 2 again and the switch is OFF again.
- **Logout:** goes to `/login` (`App.tsx:3993-3998`). After logging in again, the app mounts fresh and starts on Dark Mode 2 with the switch OFF.
- **Within a session:** the theme and the switch keep whatever the user chose until Restart or Logout. This is how the theme toggle already behaved; neither is persisted.
- Light Mode and Dark Mode 1 are still in the selector (`App.tsx:2038-2040`).

### Not verified
- Nothing was checked on screen: the app needs a login. This includes how the switch looks and the restored step 16 layout.
- The switch is shown only on the first screen, before a device is picked. It cannot be changed in the middle of a session without Restart, so in-session OFF→ON changes were not traced.
