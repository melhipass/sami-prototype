# Sami Haven (Foscam) Camera Settings: verification

Date: 2026-12-17.

**How this was checked.** The app needs a login, so it was not opened in a browser. Everything was checked by reading the code. `npx tsc --noEmit` passes (exit 0).

**Line numbers** refer to the current working tree. Paths are relative to `src/app/`. `SettingsScreen.tsx` means `components/SettingsScreen.tsx`.

## The rule and the paired-camera state

| Item | Where |
|---|---|
| `pairedCameraModel` (`'sami3' \| 'samicam'`), default `'sami3'`. In-memory React state, same as the switch and the theme. No localStorage or sessionStorage. | `App.tsx:86` |
| Single helper: `isSamiHavenPaired = includeSamiHaven && pairedCameraModel === 'samicam'` | `App.tsx:88` |
| Helper passed to Settings, which uses it for every change below | `App.tsx` (SettingsScreen props), `SettingsScreen.tsx:219` and `:403` |
| Set when the onboarding finishes. OnboardingFlow now reports `cameraModel ?? 'sami3'`; Settings > "Add Sami Camera" and the Initial Setup banner use the same flow. | `App.tsx:2307`; `onboarding/OnboardingFlow.tsx:306` (test passes), `:800` (Camera connected, Ethernet), `:811` (Camera connected, Wi-Fi picker) |
| Skipping the onboarding pairs a Sami 3 | `App.tsx:2272` (Skip control); `OnboardingFlow.tsx:387` (Welcome without an `onSkip` handler) |
| Switch OFF: Camera Selection never shows (see FOSCAM_SWITCH_VERIFICATION.md), so `cameraModel` stays `null` and the result is `'sami3'`. Even if the model were `'samicam'`, the helper would still be `false`. | `App.tsx:88` |

**Where the new values live.** Pre-Record, Post-Record, the Sami Haven Record Threshold and the two first-time flags are App state (`App.tsx:406-418`), next to `recordThreshold`. SettingsScreen loses its own local state every time it closes (`if (!showSettings) return null;`), so storing them there would reset the first-time popups.

## Settings compared

### Pre-Record

| | Sami 3 | Sami Haven |
|---|---|---|
| Row | not shown | Recordings, after Record Threshold and before Record Schedule (`SettingsScreen.tsx:2371-2395`) |
| Control | — | Slider with − and +, built like Record Threshold. 1 to 5, step 1, default 5 (`App.tsx:52`, `:60`). Label `"N sec"`. |
| Enabled | — | Always. It does not depend on Record Mode. |
| Save | — | Each − or + tap, and each slider release (`attemptSavePreRecord`, `SettingsScreen.tsx:836`). Same 20% failure simulation as Record Threshold. |
| Failure | — | "Save Failed" / "Couldn't save Pre-Record. Please check your connection and try again." The value goes back to the last saved one. (`SettingsScreen.tsx:3699`) |
| Info popup | — | One OK button, same style as the Night Vision and Record Mode popups (`SettingsScreen.tsx:3724`). Body: "Seconds of video saved before motion is detected." When the value is not 5, an extra line: "Changed from recommended (5 sec)." |

### Post-Record

| | Sami 3 | Sami Haven |
|---|---|---|
| Row | not shown | Right below Pre-Record (`SettingsScreen.tsx:2371-2395`) |
| Control | — | 10 to 300, step 5, default 10 (`App.tsx:53`, `:61`) |
| Labels | — | `formatPostRecord` (`SettingsScreen.tsx:827`). Examples: 45 → "45 sec", 60 → "1 min", 90 → "1:30 min", 150 → "2:30 min", 300 → "5 min". |
| Enabled, save, failure | — | Same as Pre-Record (`attemptSavePostRecord`, `:847`). The message says "Post-Record". |
| Info popup | — | "Seconds the camera keeps recording after motion is detected. A higher value creates longer recordings." When the value is not 10, an extra line: "Changed from recommended (10 sec)." |

### Night Vision

| | Sami 3 | Sami Haven |
|---|---|---|
| Modes | Off, On, Auto, Auto+ | Off, On, Auto (`SettingsScreen.tsx:2272`) |
| IR Illuminator Mode row | shown | hidden (`SettingsScreen.tsx:2284`) |
| Popups | existing Off, On, Auto and Auto+ popups | existing Off, On and Auto popups, unchanged |
| Night Vision row divider | yes, because the IR row follows | no, because it is the last row in the card (`:2269`) |

### Record Threshold

| | Sami 3 | Sami Haven |
|---|---|---|
| Control | 0–100% slider, step 5 (`SettingsScreen.tsx:2322-2344`) | Slider with 5 positions: Lowest, Low, Medium, High, Highest (`:2346-2369`; labels at `:813`) |
| Value shown | "20%" | the position name, default "Lowest" (`App.tsx:51`, `:59`) |
| − / + | ±5% | ±1 position |
| Enabled | only when Record Mode is Motion Only (otherwise greyed out, value kept) | same |
| Save and failure | tap or release saves; on failure, "Couldn't save Record Threshold…" and the value goes back | same simulation and same popup (`attemptSaveSamiHavenRecordThreshold`, `:815`) |

### Record Schedule

| | Sami 3 | Sami Haven |
|---|---|---|
| Row in Recordings | summary and Edit (`SettingsScreen.tsx:2399`) | unchanged |
| Editor | Enabled, All Day, Start Time, End Time, Sun–Sat day picker | Enabled, All Day, Start Time, End Time. No day picker (`:3085-3086`). |
| Minute wheel | every minute | :00 and :30 only (`minuteStep`, `:2982`) |
| Back | saves the schedule | saves the schedule, with all 7 days set, so the window applies every day (`:2992-2997`) |
| Card bottom divider | the day picker is the last row | no divider under the last row once the day picker is gone (`:3039`, `:3075`) |

### Factory Reset and Format (checked only, nothing changed)

| | Sami 3 | Sami Haven |
|---|---|---|
| Format button (SD Card row) | shown (`SettingsScreen.tsx:2413`) | identical. The code has no camera-model condition. |
| Format flow | confirm → "Formatting..." → first try fails, retry succeeds (`startFormat`, `:498`) | identical |
| Factory Reset | confirm (warning says it erases the SD card) → "Formatting..." → "Resetting..." → done (`startFactoryReset`, `:465`; popups `:3520-3545`) | identical: erases the SD card first with the "Formatting..." step |

Result: Factory Reset and Format already work the same way for Sami Haven as for Sami 3. Nothing to change. Neither reads the camera model; SettingsScreen has no `samicam` or `cameraModel` check.

## Switch OFF or Sami 3 paired: Settings identical to before

With `isSamiHavenPaired === false`, every changed spot renders the same output as before:

- **Pre-Record and Post-Record:** neither row renders. The new popups can only open from them.
- **Sami Haven Record Threshold:** does not render. The original row renders without any change.
- **Night Vision:**
  - Modes are `['Off','On','Auto','Auto+']`. The last-index check is `modes.length - 1 = 3`, the same as the old `index === 3`.
  - The row's classes are the same strings as before.
  - The IR row renders.
- **Schedule editor:**
  - `minuteStep = 1`, so `(m + o·1 + 120) % 60` gives the same values as the old `(m + o + 60) % 60`, since o ≥ −2.
  - The day picker renders.
  - All Day and End Time keep their `border-b`.
  - `saveAndBack` saves the schedule exactly as before.
- **App Settings and the Recordings screen:** untouched. No analytics events were added.
- **Factory Reset and Format:** not changed.

## First-time info popup

- **Tracked per slider:** separate flags `preRecordInfoShown` and `postRecordInfoShown` (`App.tsx:416-417`).
- **Set only after a successful save:** each flag is set and the popup opened only in the success branch of its save (`SettingsScreen.tsx:836-856`). A failed save shows only "Save Failed" and leaves the flag `false`, so the next successful change still shows the info popup.
- **No save when the value has not changed:** for example, − at the minimum, or releasing the slider without moving it. These do not count as a change.
- **Kept in App state:** the flags survive closing and reopening Settings for the whole session.
- **Reset with Restart and Logout:** Restart (`window.location.reload()`) and Logout (unmount, then a fresh mount after login) reset them, like the switch and the theme.

## How a tester reaches the Sami Haven settings

1. On the first screen, turn on "Include Sami Haven (Foscam camera)", then choose iOS or Android.
2. In the onboarding, choose **Sami Haven** in Camera Selection and finish pairing. Alternatively, from the main app, open Settings > "Add Sami Camera" (or the Initial Setup banner), choose Sami Haven and finish pairing.
3. Open Settings > Camera Settings. The camera status must be Online for the full settings to show.
4. Using Skip, or choosing SAMi-3, pairs a Sami 3 and shows the normal settings.

## Notes, not changed

- **Leftover Auto+ selection: now fixed.** Every pairing applies the paired model's defaults (see "Camera settings follow the paired camera" below), so Night Vision becomes Auto when a Sami Haven is paired.
- **Factory Reset keeps the camera model.** After a reset `pairedCameraModel` is not cleared; the next pairing sets it again.

---

## Camera settings follow the paired camera

Added 2026-12-17. `npx tsc --noEmit` passes (exit 0). Only `App.tsx` changed in this step.

### Camera-level settings in App state, with their defaults

The defaults are constants in one place: `App.tsx:36-67`.
- Type: `CameraSettingsDefaults` (`:36-45`).
- `SAMI3_CAMERA_DEFAULTS` (`:46-55`).
- `SAMI_HAVEN_CAMERA_DEFAULTS` (`:56-63`): spreads the Sami 3 values and overrides only the Sami Haven fields.
- Lookup `CAMERA_DEFAULTS` (`:64-67`).
- The `useState` initial values (`:406-418`) now read `SAMI3_CAMERA_DEFAULTS`. They are the same values as before (Auto, Auto, Motion Only, 20, 0, 5, 10, false), so first load is unchanged.

| Setting (Camera Settings) | App state | Sami 3 default | Sami Haven default | Shown for |
|---|---|---|---|---|
| Night Vision Mode | `nightVisionMode` (`:406`) | Auto (`:47`) | Auto (`:58`) | both. Sami Haven shows only Off, On, Auto. |
| IR Illuminator Mode | `irIlluminatorMode` (`:407`) | Auto (`:48`) | Auto (inherited from Sami 3) | Sami 3 only. Hidden for Sami Haven. |
| Record Mode | `recordMode` (`:408`) | Motion Only (`:49`) | Motion Only (inherited) | both |
| Record Threshold (Sami 3, %) | `recordThreshold` (`:409`) | 20 (`:50`) | 20 (inherited, not shown) | Sami 3 |
| Record Threshold (Sami Haven, 5 positions) | `samiHavenRecordThreshold` (`:413`) | 0 = Lowest (`:51`, not shown) | 0 = Lowest, position 1 of 5 (`:59`) | Sami Haven |
| Pre-Record | `preRecord` (`:411`) | 5 (`:52`, not shown) | 5 sec (`:60`) | Sami Haven |
| Post-Record | `postRecord` (`:412`) | 10 (`:53`, not shown) | 10 sec (`:61`) | Sami Haven |
| Power Light Flash on Internet Viewer | `powerLightFlash` (`:418`) | off (`:54`) | off (inherited) | both |

**Not reset by pairing.** These are not camera defaults:
- `preRecordInfoShown` and `postRecordInfoShown` (`:416-417`): they stay per session.
- The camera password and hint: the pairing itself sets them.
- App Settings, the theme, the switch and `pairedCameraModel`.

**Camera settings that live in SettingsScreen's local state:**
- Record Schedule (`SettingsScreen.tsx:760`)
- Internet Viewing (`:558`)
- IP Address (`:668`)
- Camera Wi-Fi (`:875`)

These already go back to their initial values on every pairing:
- Every pairing goes through the onboarding.
- While the onboarding shows, App returns early (`App.tsx:2265`), so SettingsScreen unmounts.
- It mounts again from scratch afterwards.

For the same reason, the "last saved" values that the save-failure revert uses (`SettingsScreen.tsx:799`, `:814`, `:832-833`) start from the new defaults.

### Where the defaults are applied

The function is `applyCameraDefaults(model)` (`App.tsx:421-431`). It sets all eight states from `CAMERA_DEFAULTS[model]`. It is called right where `pairedCameraModel` is set:

| Pairing | Line |
|---|---|
| Onboarding finishes. This covers full onboarding, Settings > "Add Sami Camera" (`SettingsScreen.tsx:949`) and the Initial Setup banner (`App.tsx:2987`), which all open the same flow. | `App.tsx:2307-2308`, `setPairedCameraModel(model); applyCameraDefaults(model);` |
| Onboarding skipped. This pairs a Sami 3. | `App.tsx:2272-2273` |

It runs on every pairing, the same model included. Cancelling a re-pair (`onCancel`) is not a pairing, so the settings are kept.

### Cases

- **(a) Sami 3 paired, Auto+ chosen, then Sami Haven paired** (switch ON, Add Sami Camera, Sami Haven):
  - On completion: `pairedCameraModel = 'samicam'` and the Sami Haven defaults apply. Night Vision = Auto.
  - Settings shows Off, On and **Auto selected**, with no IR row.
  - Record Threshold shows "Lowest" (greyed out unless Record Mode is Motion Only; the default is Motion Only, so it is active).
  - Pre-Record shows "5 sec" and Post-Record "10 sec".
  - Record Mode is Motion Only and Power Light Flash is off.
- **(b) Sami Haven paired, Post-Record and Record Threshold changed (for example 2:30 min and High), then Sami 3 paired:**
  - On completion: `pairedCameraModel = 'sami3'` and the Sami 3 defaults apply.
  - Settings shows the Sami 3 controls: four Night Vision modes with Auto selected, the IR row on Auto, Record Mode Motion Only, Record Threshold **20%**, and no Pre-Record or Post-Record rows.
  - The hidden Sami Haven values also go back to defaults (Lowest, 5, 10). If a Sami Haven is paired later they would get reset again anyway.
- **(c) Sami Haven paired twice in a row:**
  - The second pairing applies the Sami Haven defaults again.
  - Any change made after the first pairing (Night Vision, Record Mode, Record Threshold, Pre-Record, Post-Record, Power Light Flash) goes back to Auto, Motion Only, Lowest, 5 sec, 10 sec, off.
  - Schedule, Internet Viewing, IP and Camera Wi-Fi go back to their initial values because Settings remounts.
  - The first-time info popups are **not** reset. If they were already shown this session, they do not appear again.
- **(d) Switch OFF, pairing from Settings** (Add Sami Camera or the banner):
  - The flow starts at step 2 on iOS or 13 on Android. Camera Selection never shows, so `cameraModel` stays `null` and `onComplete('sami3')` runs.
  - `pairedCameraModel = 'sami3'`, the Sami 3 defaults apply, and `isSamiHavenPaired` stays `false`.
  - Settings shows the usual Sami 3 controls with their initial values. The only visible effect compared with before is that changed camera settings go back to their initial values after re-pairing.

### Switch OFF or Sami 3: unchanged otherwise

- **First load:** same values as before.
- **Settings:** the screens and controls depend only on `isSamiHavenPaired`, which did not change.
- **The only new behavior** for Sami 3, and for the switch OFF, is the reset to initial values on each pairing (including Skip), as requested.
