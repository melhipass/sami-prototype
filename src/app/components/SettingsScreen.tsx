import { useState } from 'react';
import { ChevronLeft, ChevronRight, Wifi, Check, Eye, EyeOff, Lock, AlertCircle, RefreshCw } from 'lucide-react';
import { WiFiSelection } from '@/app/components/onboarding/WiFiSelection';
import { NetworkPassword } from '@/app/components/onboarding/NetworkPassword';
import { WifiTestingScreen } from '@/app/components/onboarding/WifiTestingScreen';
import { CameraWifiPicker } from '@/app/components/CameraWifiPicker';

const SETTINGS_ACCENT_COLOR = 'var(--app-navy)';
const SETTINGS_BG_COLOR = 'var(--app-surface)';
// Mobile Data section is hidden for now (we'll use it later). Set to true to show it again.
const SHOW_MOBILE_DATA_SECTION = false;

export interface SettingsScreenProps {
  // Navigation
  showSettings: boolean;
  setShowSettings: (v: boolean) => void;
  selectedOS: 'ios' | 'android' | null;
  // Prototype switch: when false, re-pairing skips Camera Selection (as before Sami Haven).
  includeSamiHaven: boolean;
  setShowOnboarding: (v: boolean) => void;
  setOnboardingInitialStep: (v: number) => void;
  setOnboardingSkipPermissions: (v: boolean) => void;

  // Device
  selectedDevice: string;
  setSelectedDevice: (v: string) => void;
  cameraPaired: boolean;
  setCameraPaired: (v: boolean) => void;
  showPairingPopup: boolean;
  setShowPairingPopup: (v: boolean) => void;
  showCameraSettings: boolean;
  setShowCameraSettings: (v: boolean) => void;
  savedCameraPassword: string;
  setSavedCameraPassword: (v: string) => void;
  savedCameraPasswordHint: string;
  setSavedCameraPasswordHint: (v: string) => void;

  // WiFi
  settingsWifiNetwork: string;
  setSettingsWifiNetwork: (v: string) => void;
  showSettingsWifiPicker: boolean;
  setShowSettingsWifiPicker: (v: boolean) => void;
  settingsWifiPickerStep: 'select' | 'password' | 'testing';
  setSettingsWifiPickerStep: (v: 'select' | 'password' | 'testing') => void;
  settingsWifiPendingSsid: string;
  setSettingsWifiPendingSsid: (v: string) => void;

  // Alarms
  enableAlarm: boolean;
  handleEnableAlarmToggle: () => void;
  motionThresholdSetting: number;
  setMotionThresholdSetting: (v: number) => void;
  alarmThresholdSetting: number;
  setAlarmThresholdSetting: (v: number) => void;
  sensitivityBoost: number;
  setSensitivityBoost: (v: number) => void;
  maxPauseTime: number;
  setMaxPauseTime: (v: number) => void;
  smartBorder: boolean;
  handleSmartBorderToggle: () => void;
  beepOnCameraFault: boolean;
  handleBeepOnCameraFaultToggle: (v: boolean) => void;
  beepOnAppNotActive: boolean;
  handleBeepOnAppNotActiveToggle: (v: boolean) => void;

  // Alarm threshold helpers
  incrementAlarmThreshold: (v: number) => number;
  decrementAlarmThreshold: (v: number) => number;
  formatAlarmThreshold: (v: number) => string;

  // Max pause time helpers
  maxPauseTimeValues: number[];
  incrementMaxPauseTime: (v: number) => number;
  decrementMaxPauseTime: (v: number) => number;
  formatMaxPauseTime: (v: number) => string;
  getMaxPauseTimeSliderIndex: (v: number) => number;
  getMaxPauseTimeFromSliderIndex: (v: number) => number;

  // Schedule
  enableAlarmSchedule: boolean;
  setEnableAlarmSchedule: (v: boolean) => void;
  alarmEnableHour: number;
  setAlarmEnableHour: (v: number) => void;
  alarmEnableMinute: number;
  setAlarmEnableMinute: (v: number) => void;
  alarmEnablePeriod: 'AM' | 'PM';
  setAlarmEnablePeriod: (v: 'AM' | 'PM') => void;
  showAlarmEnableTimePicker: boolean;
  setShowAlarmEnableTimePicker: (v: boolean) => void;
  alarmDisableHour: number;
  setAlarmDisableHour: (v: number) => void;
  alarmDisableMinute: number;
  setAlarmDisableMinute: (v: number) => void;
  alarmDisablePeriod: 'AM' | 'PM';
  setAlarmDisablePeriod: (v: 'AM' | 'PM') => void;
  showAlarmDisableTimePicker: boolean;
  setShowAlarmDisableTimePicker: (v: boolean) => void;
  formatTime: (hour: number, minute: number, period: 'AM' | 'PM') => string;

  // Audio
  alarmVolume: number;
  setAlarmVolume: (v: number) => void;
  alarmSound: string;
  setAlarmSound: (v: string) => void;
  alarmDuration: number;
  setAlarmDuration: (v: number) => void;
  vibrateOnAlarm: boolean;
  setVibrateOnAlarm: (v: boolean) => void;
  microphoneBoost: boolean;
  setMicrophoneBoost: (v: boolean) => void;
  microphoneNoiseReduction: boolean;
  setMicrophoneNoiseReduction: (v: boolean) => void;
  showMicrophoneBoostPopup: boolean;
  setShowMicrophoneBoostPopup: (v: boolean) => void;
  showMicrophoneNoiseReductionPopup: boolean;
  setShowMicrophoneNoiseReductionPopup: (v: boolean) => void;

  // Alarm duration helpers
  alarmDurationValues: number[];
  incrementAlarmDuration: (v: number) => number;
  decrementAlarmDuration: (v: number) => number;
  formatAlarmDuration: (v: number) => string;
  getAlarmDurationSliderIndex: (v: number) => number;
  getAlarmDurationFromSliderIndex: (v: number) => number;

  // Display
  screenTimeoutToClock: boolean;
  setScreenTimeoutToClock: (v: boolean) => void;
  timeoutDelay: number;
  setTimeoutDelay: (v: number) => void;
  timeoutDelayValues: number[];
  incrementTimeoutDelay: (v: number) => number;
  decrementTimeoutDelay: (v: number) => number;
  formatTimeoutDelay: (v: number) => string;
  getTimeoutDelaySliderIndex: (v: number) => number;
  getTimeoutDelayFromSliderIndex: (v: number) => number;

  // Recordings settings
  enableAutoRecording: boolean;
  setEnableAutoRecording: (v: boolean) => void;
  storageLimit: number;
  setStorageLimit: (v: number) => void;
  autoDeleteOlderVideos: boolean;
  setAutoDeleteOlderVideos: (v: boolean) => void;
  showAutoDeletePopup: boolean;
  setShowAutoDeletePopup: (v: boolean) => void;
  setShowStorageNotification: (v: boolean) => void;

  // Mobile data / analytics
  alwaysAllowMobileData: boolean;
  setAlwaysAllowMobileData: (v: boolean) => void;
  enableSentData: boolean;
  setEnableSentData: (v: boolean) => void;

  // Reset dialogs
  showResetDialog: boolean;
  setShowResetDialog: (v: boolean) => void;
  showEraseConfirmDialog: boolean;
  setShowEraseConfirmDialog: (v: boolean) => void;
  showResetAllConfirmDialog: boolean;
  setShowResetAllConfirmDialog: (v: boolean) => void;
  handleResetUserSettings: () => void;
  handleResetAllAppSettings: () => void;
  handleEraseAllContent: () => void;
  handleConfirmResetAllAppSettings: () => void;
  handleConfirmEraseAllContent: () => void;

  // Camera fault popups
  showCameraFaultPopup: boolean;
  closeCameraFaultPopup: () => void;
  showBeepCameraFaultInfo: boolean;
  setShowBeepCameraFaultInfo: (v: boolean) => void;
  showCameraNotFound: boolean;
  setShowCameraNotFound: (v: boolean) => void;

  // Beep app not active popups
  showBeepAppNotActivePopup: boolean;
  setShowBeepAppNotActivePopup: (v: boolean) => void;
  setBeepOnAppNotActive: (v: boolean) => void;
  showSilentSwitchPopup: boolean;
  setShowSilentSwitchPopup: (v: boolean) => void;
  closeSilentSwitchPopup: (action: 'disable' | 'ok') => void;

  // Smart border popups
  showSmartBorderPopup1: boolean;
  handleSmartBorderPopup1Ok: () => void;
  handleSmartBorderPopup1Cancel: () => void;
  showSmartBorderPopup2: boolean;
  handleSmartBorderPopup2Ok: () => void;
  handleSmartBorderPopup2Cancel: () => void;


  // QC section
  showQCSection: boolean;
  setShowQCSection: (v: boolean) => void;
  handleQCTitlePressStart: () => void;
  handleQCTitlePressEnd: () => void;
  displayData: boolean;
  setDisplayData: (v: boolean) => void;
  rapidTestMode: boolean;
  setRapidTestMode: (v: boolean) => void;
  burningMode: boolean;
  setBurningMode: (v: boolean) => void;
  minWifiQuality: number;
  setMinWifiQuality: (v: number) => void;
  devAWS: boolean;
  setDevAWS: (v: boolean) => void;

  // Camera settings
  nightVisionMode: 'Off' | 'On' | 'Auto' | 'Auto+';
  setNightVisionMode: (v: 'Off' | 'On' | 'Auto' | 'Auto+') => void;
  irIlluminatorMode: 'Off' | 'On' | 'Auto';
  setIrIlluminatorMode: (v: 'Off' | 'On' | 'Auto') => void;
  recordMode: 'Never' | 'Motion Only' | 'Everything';
  setRecordMode: (v: 'Never' | 'Motion Only' | 'Everything') => void;
  recordThreshold: number;
  setRecordThreshold: (v: number) => void;
  // Sami Haven only: true when the switch is ON and the paired camera is Sami Haven.
  isSamiHavenPaired: boolean;
  preRecord: number;
  setPreRecord: (v: number) => void;
  postRecord: number;
  setPostRecord: (v: number) => void;
  samiHavenRecordThreshold: number;
  setSamiHavenRecordThreshold: (v: number) => void;
  preRecordInfoShown: boolean;
  setPreRecordInfoShown: (v: boolean) => void;
  postRecordInfoShown: boolean;
  setPostRecordInfoShown: (v: boolean) => void;
  powerLightFlash: boolean;
  setPowerLightFlash: (v: boolean) => void;

}

export function SettingsScreen({
  showSettings,
  setShowSettings,
  selectedOS,
  includeSamiHaven,
  setShowOnboarding,
  setOnboardingInitialStep,
  setOnboardingSkipPermissions,
  selectedDevice,
  setSelectedDevice,
  cameraPaired,
  setCameraPaired,
  showPairingPopup,
  setShowPairingPopup,
  showCameraSettings,
  setShowCameraSettings,
  savedCameraPassword,
  setSavedCameraPassword,
  savedCameraPasswordHint,
  setSavedCameraPasswordHint,
  settingsWifiNetwork,
  setSettingsWifiNetwork,
  showSettingsWifiPicker,
  setShowSettingsWifiPicker,
  settingsWifiPickerStep,
  setSettingsWifiPickerStep,
  settingsWifiPendingSsid,
  setSettingsWifiPendingSsid,
  enableAlarm,
  handleEnableAlarmToggle,
  motionThresholdSetting,
  setMotionThresholdSetting,
  alarmThresholdSetting,
  setAlarmThresholdSetting,
  sensitivityBoost,
  setSensitivityBoost,
  maxPauseTime,
  setMaxPauseTime,
  smartBorder,
  handleSmartBorderToggle,
  beepOnCameraFault,
  handleBeepOnCameraFaultToggle,
  beepOnAppNotActive,
  handleBeepOnAppNotActiveToggle,
  incrementAlarmThreshold,
  decrementAlarmThreshold,
  formatAlarmThreshold,
  maxPauseTimeValues,
  incrementMaxPauseTime,
  decrementMaxPauseTime,
  formatMaxPauseTime,
  getMaxPauseTimeSliderIndex,
  getMaxPauseTimeFromSliderIndex,
  enableAlarmSchedule,
  setEnableAlarmSchedule,
  alarmEnableHour,
  setAlarmEnableHour,
  alarmEnableMinute,
  setAlarmEnableMinute,
  alarmEnablePeriod,
  setAlarmEnablePeriod,
  showAlarmEnableTimePicker,
  setShowAlarmEnableTimePicker,
  alarmDisableHour,
  setAlarmDisableHour,
  alarmDisableMinute,
  setAlarmDisableMinute,
  alarmDisablePeriod,
  setAlarmDisablePeriod,
  showAlarmDisableTimePicker,
  setShowAlarmDisableTimePicker,
  formatTime,
  alarmVolume,
  setAlarmVolume,
  alarmSound,
  setAlarmSound,
  alarmDuration,
  setAlarmDuration,
  vibrateOnAlarm,
  setVibrateOnAlarm,
  microphoneBoost,
  setMicrophoneBoost,
  microphoneNoiseReduction,
  setMicrophoneNoiseReduction,
  showMicrophoneBoostPopup,
  setShowMicrophoneBoostPopup,
  showMicrophoneNoiseReductionPopup,
  setShowMicrophoneNoiseReductionPopup,
  alarmDurationValues,
  incrementAlarmDuration,
  decrementAlarmDuration,
  formatAlarmDuration,
  getAlarmDurationSliderIndex,
  getAlarmDurationFromSliderIndex,
  screenTimeoutToClock,
  setScreenTimeoutToClock,
  timeoutDelay,
  setTimeoutDelay,
  timeoutDelayValues,
  incrementTimeoutDelay,
  decrementTimeoutDelay,
  formatTimeoutDelay,
  getTimeoutDelaySliderIndex,
  getTimeoutDelayFromSliderIndex,
  enableAutoRecording,
  setEnableAutoRecording,
  storageLimit,
  setStorageLimit,
  autoDeleteOlderVideos,
  setAutoDeleteOlderVideos,
  showAutoDeletePopup,
  setShowAutoDeletePopup,
  setShowStorageNotification,
  alwaysAllowMobileData,
  setAlwaysAllowMobileData,
  enableSentData,
  setEnableSentData,
  showResetDialog,
  setShowResetDialog,
  showEraseConfirmDialog,
  setShowEraseConfirmDialog,
  showResetAllConfirmDialog,
  setShowResetAllConfirmDialog,
  handleResetUserSettings,
  handleResetAllAppSettings,
  handleEraseAllContent,
  handleConfirmResetAllAppSettings,
  handleConfirmEraseAllContent,
  showCameraFaultPopup,
  closeCameraFaultPopup,
  showBeepCameraFaultInfo,
  setShowBeepCameraFaultInfo,
  showCameraNotFound,
  setShowCameraNotFound,
  showBeepAppNotActivePopup,
  setShowBeepAppNotActivePopup,
  setBeepOnAppNotActive,
  showSilentSwitchPopup,
  setShowSilentSwitchPopup,
  closeSilentSwitchPopup,
  showSmartBorderPopup1,
  handleSmartBorderPopup1Ok,
  handleSmartBorderPopup1Cancel,
  showSmartBorderPopup2,
  handleSmartBorderPopup2Ok,
  handleSmartBorderPopup2Cancel,
  showQCSection,
  setShowQCSection,
  handleQCTitlePressStart,
  handleQCTitlePressEnd,
  displayData,
  setDisplayData,
  rapidTestMode,
  setRapidTestMode,
  burningMode,
  setBurningMode,
  minWifiQuality,
  setMinWifiQuality,
  devAWS,
  setDevAWS,
  nightVisionMode,
  setNightVisionMode,
  irIlluminatorMode,
  setIrIlluminatorMode,
  recordMode,
  setRecordMode,
  recordThreshold,
  setRecordThreshold,
  isSamiHavenPaired,
  preRecord,
  setPreRecord,
  postRecord,
  setPostRecord,
  samiHavenRecordThreshold,
  setSamiHavenRecordThreshold,
  preRecordInfoShown,
  setPreRecordInfoShown,
  postRecordInfoShown,
  setPostRecordInfoShown,
  powerLightFlash,
  setPowerLightFlash,
}: SettingsScreenProps) {
  if (!showSettings) return null;

  const [showEditPasswordModal, setShowEditPasswordModal] = useState(false);
  const [editedPassword, setEditedPassword] = useState('');
  const [editedConfirmPassword, setEditedConfirmPassword] = useState('');
  const [editedPasswordHint, setEditedPasswordHint] = useState('');
  const [editPasswordError, setEditPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Single-field "Camera Password" popup — used when the app already knows a
  // password is wrong (Bad Password) and just needs the user to correct it,
  // same design as the onboarding Enter Password screen. Distinct from the
  // Edit Camera Password Modal above (3 fields), which is for voluntarily
  // changing the password from Settings, not for recovering from a rejection.
  const [showCameraPasswordPopup, setShowCameraPasswordPopup] = useState(false);
  const [cameraPasswordInput, setCameraPasswordInput] = useState('');
  const [showCameraPasswordForgot, setShowCameraPasswordForgot] = useState(false);

  function validateCameraPassword(password: string): { isValid: boolean; message: string } {
    const hasCapital = /[A-Z]/.test(password);
    const letterCount = (password.match(/[a-zA-Z]/g) || []).length;
    const numberCount = (password.match(/[0-9]/g) || []).length;
    if (!hasCapital) return { isValid: false, message: 'Password must contain at least one capital letter' };
    if (letterCount < 4) return { isValid: false, message: 'Password must contain at least 4 letters' };
    if (numberCount < 2) return { isValid: false, message: 'Password must contain at least 2 numbers' };
    return { isValid: true, message: '' };
  }

  const [showRemoveCameraConfirm, setShowRemoveCameraConfirm] = useState(false);
  const [showBadPasswordPopup, setShowBadPasswordPopup] = useState(false);

  // SD Card
  type SDStatus = 'Missing!' | 'Reading...' | 'Blank' | '1 Recording' | '42 recordings';
  const SD_STATUS_CYCLE: SDStatus[] = ['Missing!', 'Reading...', 'Blank', '1 Recording', '42 recordings'];
  const [sdStatus, setSdStatus] = useState<SDStatus>('42 recordings');
  const cycleSDStatus = () => setSdStatus(s => SD_STATUS_CYCLE[(SD_STATUS_CYCLE.indexOf(s) + 1) % SD_STATUS_CYCLE.length]);
  const [sdFormatAttempt, setSdFormatAttempt] = useState(0);
  type SDPopup = 'confirm-format' | 'format-failed' | 'format-complete' | null;
  const [sdPopup, setSdPopup] = useState<SDPopup>(null);
  const [sdFormatting, setSdFormatting] = useState(false);


  // Factory Reset
  type FactoryResetPopup = 'confirm' | 'done' | null;
  type FactoryResetProgress = 'formatting' | 'resetting' | null;
  const [factoryResetPopup, setFactoryResetPopup] = useState<FactoryResetPopup>(null);
  const [factoryResetProgress, setFactoryResetProgress] = useState<FactoryResetProgress>(null);

  const startFactoryReset = () => {
    setFactoryResetPopup(null);
    setFactoryResetProgress('formatting');
    setTimeout(() => {
      setFactoryResetProgress('resetting');
      setTimeout(() => {
        setFactoryResetProgress(null);
        setFactoryResetPopup('done');
      }, 2500);
    }, 2500);
  };

  const completeFactoryReset = () => {
    setFactoryResetPopup(null);
    setCameraPaired(false);
    setSelectedDevice('');
    setShowCameraSettings(false);
  };

  // Restart Camera
  type RebootPopup = 'confirm' | 'done' | null;
  const [rebootPopup, setRebootPopup] = useState<RebootPopup>(null);
  const [rebooting, setRebooting] = useState(false);

  const startReboot = () => {
    setRebootPopup(null);
    setRebooting(true);
    setTimeout(() => {
      setRebooting(false);
      setRebootPopup('done');
    }, 2500);
  };

  const startFormat = () => {
    setSdPopup(null);
    setSdFormatting(true);
    const attempt = sdFormatAttempt + 1;
    setSdFormatAttempt(attempt);
    setTimeout(() => {
      setSdFormatting(false);
      if (attempt === 1) {
        setSdPopup('format-failed');
      } else {
        setSdStatus('Blank');
        setSdPopup('format-complete');
      }
    }, 2500);
  };

  // Camera Status (tappable cycle for demo)
  type CameraStatus = 'Online' | 'Updating...' | 'Connecting' | 'Waiting for camera to start' | 'Bad Password' | 'Camera needs power cycling' | 'Offline';
  const CAMERA_STATUS_CYCLE: CameraStatus[] = ['Online', 'Updating...', 'Connecting', 'Waiting for camera to start', 'Bad Password', 'Camera needs power cycling', 'Offline'];
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>('Online');
  const cycleCameraStatus = () => {
    const idx = CAMERA_STATUS_CYCLE.indexOf(cameraStatus);
    const next = CAMERA_STATUS_CYCLE[(idx + 1) % CAMERA_STATUS_CYCLE.length];
    setCameraStatus(next);
    if (next === 'Bad Password') {
      // Demo only — the real app would never show this on a simple tap, only when a genuine connection failure occurs.
      setShowBadPasswordPopup(true);
    }
  };
  const cameraStatusColor = cameraStatus === 'Online' ? 'var(--app-quiet-text)'
    : cameraStatus === 'Bad Password' || cameraStatus === 'Camera needs power cycling' || cameraStatus === 'Offline' ? 'var(--app-alert)'
    : 'var(--app-amber)'; // Updating..., Connecting, Waiting for camera to start
  // Only Camera Status is shown for every state; Camera Password is also shown for Bad Password/Offline;
  // Camera Wi-Fi and the rest of the settings sections only show when fully Online.
  const showCameraPasswordRow = cameraStatus === 'Online' || cameraStatus === 'Bad Password' || cameraStatus === 'Offline';
  const showFullCameraSettings = cameraStatus === 'Online';

  // Camera Wi-Fi signal quality (tappable cycle for demo)
  type CameraSignal = 'Excellent' | 'Ok' | 'Bad' | 'Poor' | 'Wired' | 'NONE';
  const CAMERA_SIGNAL_CYCLE: CameraSignal[] = ['Excellent', 'Ok', 'Bad', 'Poor', 'Wired', 'NONE'];
  const [cameraSignal, setCameraSignal] = useState<CameraSignal>('Excellent');
  const cycleCameraSignal = () => {
    const idx = CAMERA_SIGNAL_CYCLE.indexOf(cameraSignal);
    setCameraSignal(CAMERA_SIGNAL_CYCLE[(idx + 1) % CAMERA_SIGNAL_CYCLE.length]);
  };
  const cameraSignalColor = cameraSignal === 'Excellent' ? 'var(--app-quiet)'
    : cameraSignal === 'Ok' ? 'var(--app-amber)'
    : cameraSignal === 'Wired' ? 'var(--app-quiet)'
    : 'var(--app-alert)'; // Bad, Poor, NONE
  // Same as cameraSignalColor but for TEXT: green branches use the darker, WCAG-AA text green.
  const cameraSignalTextColor = cameraSignal === 'Excellent' ? 'var(--app-quiet-text)'
    : cameraSignal === 'Ok' ? 'var(--app-amber)'
    : cameraSignal === 'Wired' ? 'var(--app-quiet-text)'
    : 'var(--app-alert)'; // Bad, Poor, NONE

  // Internet Viewing screen
  type IVStatus = '---' | 'Checking...' | 'No Internet Connection' | 'Router uPnP Disabled' | 'Online' | 'Camera Not Reachable';
  type IVProgress = 'configuring-port' | 'connecting' | 'disabling' | null;
  type IVPopup = 'upnp-failed' | 'no-internet' | 'warn-disable' | 'manual-port-error' | null;
  const [showIVScreen, setShowIVScreen] = useState(false);
  const [internetViewingEnabled, setInternetViewingEnabled] = useState(false);
  const [ivToggleBusy, setIvToggleBusy] = useState(false);
  const [ivEnableAttempt, setIvEnableAttempt] = useState(0);
  const [ivRouterMode, setIvRouterMode] = useState<'automatic' | 'manual'>('automatic');
  const [ivPortNumber, setIvPortNumber] = useState('');
  const [ivSavedPortNumber, setIvSavedPortNumber] = useState('');
  const [ivPortEditing, setIvPortEditing] = useState(false);
  const [ivStatus, setIvStatus] = useState<IVStatus>('---');
  const [ivProgress, setIvProgress] = useState<IVProgress>(null);
  const [ivPopup, setIvPopup] = useState<IVPopup>(null);
  const [ivCheckAttempt, setIvCheckAttempt] = useState(0);

  const ivCheckStatusAuto = () => {
    setIvStatus('Checking...');
    setTimeout(() => setIvStatus('Online'), 1500);
  };

  const ivCheckStatusManual = (routerMode: 'automatic' | 'manual') => {
    const next = ivCheckAttempt + 1;
    setIvCheckAttempt(next);
    setIvStatus('Checking...');
    setTimeout(() => {
      if (next === 1) {
        setIvStatus(routerMode === 'automatic' ? 'Router uPnP Disabled' : 'Camera Not Reachable');
      } else {
        setIvStatus('Online');
      }
    }, 1500);
  };

  const openIVScreen = () => {
    setShowIVScreen(true);
    // Pre-fill port number from saved value on open
    if (ivSavedPortNumber) setIvPortNumber(ivSavedPortNumber);
    if (internetViewingEnabled) ivCheckStatusAuto();
  };

  const ivRunEnable = (attempt: number, routerMode: 'automatic' | 'manual') => {
    setIvToggleBusy(true);
    if (attempt === 1) {
      // 1st attempt: No Internet Connection
      setIvProgress('configuring-port');
      setTimeout(() => {
        setIvProgress(null);
        setInternetViewingEnabled(false);
        setIvToggleBusy(false);
        setIvPopup('no-internet');
      }, 1500);
    } else if (attempt === 2) {
      // 2nd attempt: port setup failure
      setIvProgress('configuring-port');
      setTimeout(() => {
        setIvProgress(null);
        setInternetViewingEnabled(false);
        setIvToggleBusy(false);
        if (routerMode === 'automatic') {
          setIvStatus('Router uPnP Disabled');
          setIvPopup('upnp-failed');
        } else {
          setIvPopup('manual-port-error');
        }
      }, 2000);
    } else {
      // 3rd+ attempt: success
      setIvProgress('configuring-port');
      setTimeout(() => {
        setIvProgress('connecting');
        setTimeout(() => {
          setIvProgress(null);
          setInternetViewingEnabled(true);
          setIvToggleBusy(false);
          setIvStatus('Online');
        }, 2000);
      }, 2000);
    }
  };

  const handleIVToggle = () => {
    if (ivToggleBusy) return;
    if (!internetViewingEnabled) {
      const next = ivEnableAttempt + 1;
      setIvEnableAttempt(next);
      ivRunEnable(next, ivRouterMode);
    } else {
      // Disable: warn if "connected via internet" (status Online)
      if (ivStatus === 'Online') {
        setIvPopup('warn-disable');
      } else {
        ivConfirmDisable();
      }
    }
  };

  const ivConfirmDisable = () => {
    setIvPopup(null);
    setIvToggleBusy(true);
    setIvProgress('disabling');
    setTimeout(() => {
      setIvProgress(null);
      setInternetViewingEnabled(false);
      setIvStatus('---');
      setIvEnableAttempt(0);
      setIvCheckAttempt(0);
      setIvToggleBusy(false);
    }, 2000);
  };

  // IP Address
  type IpMode = 'automatic' | 'manual';
  interface IpConfig { ip: string; subnet: string; gateway: string; dnsProto: 'automatic' | 'manual'; dns1: string; dns2: string; }
  const [ipMode, setIpMode] = useState<IpMode>('automatic');
  const [showIpEditor, setShowIpEditor] = useState(false);
  const [ipEditorMode, setIpEditorMode] = useState<IpMode>('automatic');
  const [ipConfig, setIpConfig] = useState<IpConfig>({ ip: '', subnet: '', gateway: '', dnsProto: 'automatic', dns1: '', dns2: '' });
  const [ipEditorConfig, setIpEditorConfig] = useState<IpConfig>({ ip: '', subnet: '', gateway: '', dnsProto: 'automatic', dns1: '', dns2: '' });
  const [ipErrors, setIpErrors] = useState<Partial<Record<keyof IpConfig, string>>>({});
  const [showIpWarning, setShowIpWarning] = useState(false);
  const [ipRestartMsg, setIpRestartMsg] = useState(false);
  const [ipSaveError, setIpSaveError] = useState(false);
  // Prototype-only: the first "Make Change" confirmation simulates the
  // camera not responding, so the error state can be demoed; the next
  // attempt succeeds normally.
  const [ipSaveAttemptFailed, setIpSaveAttemptFailed] = useState(false);

  const isValidIp = (val: string) => /^(\d{1,3}\.){3}\d{1,3}$/.test(val) && val.split('.').every(n => Number(n) <= 255);

  // Error text matches legacy (HPDSAMi3IpTableViewController.m) word-for-word,
  // including its quirks: every field's example is "192.168.0.100" (even
  // Subnet Mask, which isn't actually a valid netmask shape — that's a
  // legacy bug we're intentionally replicating, not fixing here), and DNS 2
  // is the only field allowed to stay blank.
  const validateIpFields = (): boolean => {
    if (ipEditorMode === 'automatic') return true;
    const errs: Partial<Record<keyof IpConfig, string>> = {};
    if (!isValidIp(ipEditorConfig.ip)) errs.ip = 'IP Address is not valid (should be in the form: 192.168.0.100)';
    if (!isValidIp(ipEditorConfig.subnet)) errs.subnet = 'Subnet Mask is not valid (should be in the form: 192.168.0.100)';
    if (!isValidIp(ipEditorConfig.gateway)) errs.gateway = 'Router IP address is not valid (should be in the form: 192.168.0.100)';
    if (ipEditorConfig.dnsProto === 'manual') {
      // DNS 1 is required — an empty value falls through to the same
      // generic "is not valid" message as a malformed one (no separate
      // "required" message exists in legacy).
      if (!isValidIp(ipEditorConfig.dns1)) errs.dns1 = 'DNS 1 IP address is not valid (should be in the form: 192.168.0.100)';
      // DNS 2 is optional — only validated if the user actually entered something.
      if (ipEditorConfig.dns2 !== '' && !isValidIp(ipEditorConfig.dns2)) {
        errs.dns2 = 'DNS 2 IP address is not valid (should be in the form: 192.168.0.100)';
      }
    }
    setIpErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleIpSave = () => {
    if (!validateIpFields()) return;
    if (ipEditorMode === 'manual') {
      setShowIpWarning(true);
    } else {
      commitIpSave();
    }
  };

  const commitIpSave = () => {
    setShowIpWarning(false);
    if (!ipSaveAttemptFailed) {
      // Simulate the camera not responding on the first save attempt.
      setIpSaveAttemptFailed(true);
      setShowIpEditor(false);
      setIpSaveError(true);
      setTimeout(() => setIpSaveError(false), 5000);
      return;
    }
    setIpMode(ipEditorMode);
    setIpConfig({ ...ipEditorConfig });
    setShowIpEditor(false);
    setIpRestartMsg(true);
    setTimeout(() => setIpRestartMsg(false), 5000);
  };

  // Record Schedule
  type ScheduleDay = boolean; // Sun=0 .. Sat=6
  interface Schedule {
    enabled: boolean;
    allDay: boolean;
    startHour: number;
    startMinute: number;
    startPeriod: 'AM' | 'PM';
    endHour: number;
    endMinute: number;
    endPeriod: 'AM' | 'PM';
    days: [ScheduleDay, ScheduleDay, ScheduleDay, ScheduleDay, ScheduleDay, ScheduleDay, ScheduleDay];
  }
  const defaultScheduleEnabled = (): Schedule => ({
    enabled: true, allDay: true,
    startHour: 12, startMinute: 0, startPeriod: 'AM',
    endHour: 12, endMinute: 0, endPeriod: 'AM',
    days: [true, true, true, true, true, true, true],
  });
  const defaultScheduleDisabled = (): Schedule => ({
    enabled: false, allDay: true,
    startHour: 12, startMinute: 0, startPeriod: 'AM',
    endHour: 12, endMinute: 0, endPeriod: 'AM',
    days: [false, false, false, false, false, false, false],
  });
  const [schedules, setSchedules] = useState<Schedule[]>([defaultScheduleEnabled(), defaultScheduleDisabled(), defaultScheduleDisabled(), defaultScheduleDisabled()]);
  const [showScheduleList, setShowScheduleList] = useState(false);
  const [editingScheduleIdx, setEditingScheduleIdx] = useState<number | null>(null);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const [showScheduleStartPicker, setShowScheduleStartPicker] = useState(false);
  const [showScheduleEndPicker, setShowScheduleEndPicker] = useState(false);

  const scheduleSummary = (s: Schedule) => {
    if (!s.enabled) return 'Disabled';
    const allDays = s.days.every(Boolean);
    const dayLabels = ['Sun','Mon','Tues','Weds','Thurs','Fri','Sat'];
    const selectedDays = allDays ? 'Everyday' : dayLabels.filter((_, i) => s.days[i]).join(', ');
    const timeStr = s.allDay ? 'All day' : `On at ${s.startHour}:${s.startMinute.toString().padStart(2,'0')} ${s.startPeriod}, Off at ${s.endHour}:${s.endMinute.toString().padStart(2,'0')} ${s.endPeriod}`;
    return `${timeStr}, ${selectedDays}`;
  };

  const overallScheduleSummary = (): { text: string; color: string } => {
    if (schedules.every(s => !s.enabled)) return { text: 'Disabled', color: 'var(--app-alert)' };
    if (schedules.some(s => s.enabled && s.allDay && s.days.every(Boolean))) return { text: 'All day, Everyday', color: 'var(--app-quiet-text)' };
    return { text: 'Custom', color: 'var(--app-amber)' };
  };

  // Record Mode popup
  type RMPopup = { mode: 'Never' | 'Motion Only' | 'Everything'; title: string; message: string; hasCancel: boolean } | null;
  const [rmPopup, setRmPopup] = useState<RMPopup>(null);

  const rmMessages: Record<'Never' | 'Motion Only' | 'Everything', { title: string; message: string; hasCancel: boolean }> = {
    'Never':       { title: "Record Never",       message: "No recordings will be made.", hasCancel: true },
    'Motion Only': { title: "Record Motion Only", message: "Recordings will be made whenever there is motion and enabled by recording schedule.", hasCancel: false },
    'Everything':  { title: "Record Always",      message: "Everything will be recorded when enabled by recording schedule.", hasCancel: false },
  };

  // Night Vision / IR Illuminator popups
  type NVPopup = { mode: 'Off' | 'On' | 'Auto' | 'Auto+'; title: string; message: string; hasCancel: boolean } | null;
  type IRPopup = { mode: 'Off' | 'On' | 'Auto'; title: string; message: string; hasCancel: boolean } | null;
  const [nvPopup, setNvPopup] = useState<NVPopup>(null);
  const [irPopup, setIrPopup] = useState<IRPopup>(null);

  // Record Threshold save simulation
  const [savedRecordThreshold, setSavedRecordThreshold] = useState(recordThreshold);
  const [recordThresholdError, setRecordThresholdError] = useState(false);

  const attemptSaveRecordThreshold = (value: number) => {
    if (Math.random() < 0.2) {
      setRecordThresholdError(true);
      setRecordThreshold(savedRecordThreshold);
    } else {
      setRecordThresholdError(false);
      setSavedRecordThreshold(value);
    }
  };

  // Sami Haven Record Threshold: 5 named positions, same save simulation and error popup.
  const SAMI_HAVEN_THRESHOLD_LABELS = ['Lowest', 'Low', 'Medium', 'High', 'Highest'];
  const [savedSamiHavenRecordThreshold, setSavedSamiHavenRecordThreshold] = useState(samiHavenRecordThreshold);
  const attemptSaveSamiHavenRecordThreshold = (value: number) => {
    if (Math.random() < 0.2) {
      setRecordThresholdError(true);
      setSamiHavenRecordThreshold(savedSamiHavenRecordThreshold);
    } else {
      setRecordThresholdError(false);
      setSavedSamiHavenRecordThreshold(value);
    }
  };

  // Sami Haven Pre-Record / Post-Record: same save simulation as Record Threshold.
  // The info popup shows after the first successful save of each slider in the session.
  const formatPostRecord = (v: number) => {
    if (v < 60) return `${v} sec`;
    if (v % 60 === 0) return `${v / 60} min`;
    return `${Math.floor(v / 60)}:${(v % 60).toString().padStart(2, '0')} min`;
  };
  const [savedPreRecord, setSavedPreRecord] = useState(preRecord);
  const [savedPostRecord, setSavedPostRecord] = useState(postRecord);
  const [recordSaveError, setRecordSaveError] = useState<'Pre-Record' | 'Post-Record' | null>(null);
  const [recordInfoPopup, setRecordInfoPopup] = useState<{ which: 'Pre-Record' | 'Post-Record'; value: number } | null>(null);
  const attemptSavePreRecord = (value: number) => {
    if (value === savedPreRecord) return;
    if (Math.random() < 0.2) {
      setRecordSaveError('Pre-Record');
      setPreRecord(savedPreRecord);
    } else {
      setRecordSaveError(null);
      setSavedPreRecord(value);
      if (!preRecordInfoShown) { setPreRecordInfoShown(true); setRecordInfoPopup({ which: 'Pre-Record', value }); }
    }
  };
  const attemptSavePostRecord = (value: number) => {
    if (value === savedPostRecord) return;
    if (Math.random() < 0.2) {
      setRecordSaveError('Post-Record');
      setPostRecord(savedPostRecord);
    } else {
      setRecordSaveError(null);
      setSavedPostRecord(value);
      if (!postRecordInfoShown) { setPostRecordInfoShown(true); setRecordInfoPopup({ which: 'Post-Record', value }); }
    }
  };

  const nvMessages: Record<'Off' | 'On' | 'Auto' | 'Auto+', { title: string; message: string; hasCancel: boolean }> = {
    'Off':   { title: "Night Vision Off",   message: "Color image always. There will be little or no image when the room is dark. WARNING: The camera will not be able to alarm or record in a dark room.", hasCancel: true },
    'On':    { title: "Night Vision On",    message: "Black and white image always. Best motion alarm performance.", hasCancel: false },
    'Auto':  { title: "Night Vision Auto",  message: "Color during the day, black and white at night. Infrared is filtered for more natural colors but with possibly reduced motion detection performance.", hasCancel: false },
    'Auto+': { title: "Night Vision Auto+", message: "Color during the day, black and white at night. Color includes infrared so colors will be off but very good motion detection.", hasCancel: false },
  };

  const irMessages: Record<'Off' | 'On' | 'Auto', { title: string; message: string; hasCancel: boolean }> = {
    'Off':  { title: "Infrared Illuminators Off",  message: "The infrared illuminators will always be off. WARNING: the camera will not alarm or record in a dark room.", hasCancel: true },
    'On':   { title: "Infrared Illuminators On",   message: "The infrared illuminators will always be on. This may improve the image in a partially lit room. This may also reduce the infrared illuminator lifespan.", hasCancel: false },
    'Auto': { title: "Infrared Illuminators Auto", message: "The infrared illuminators will automatically switch on when the room is dark and off when lit.", hasCancel: false },
  };

  // Camera WiFi picker (separate from app WiFi in Network section).
  // The picker flow itself lives in the shared <CameraWifiPicker> component;
  // Settings only keeps the configured network (for the label) and the open flag.
  const [cameraWifiNetwork, setCameraWifiNetwork] = useState('Sami-5G');
  const [showCameraWifiPicker, setShowCameraWifiPicker] = useState(false);
  // Demo value for the device's current network (shown first + starred in the picker).
  const SETTINGS_DEVICE_NETWORK = 'Home-WiFi-5G';

  return (
    <div className="absolute inset-0 bg-app-surface z-30 flex flex-col">
      {/* Top black panel */}
      <div className="bg-app-surface py-4 flex items-center justify-between">
        <button
          onClick={() => setShowSettings(false)}
          className="ml-6 flex items-center gap-2 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <span
          className="text-app-content text-lg font-medium cursor-pointer select-none"
          onMouseDown={handleQCTitlePressStart}
          onMouseUp={handleQCTitlePressEnd}
          onMouseLeave={handleQCTitlePressEnd}
          onTouchStart={handleQCTitlePressStart}
          onTouchEnd={handleQCTitlePressEnd}
        >Settings</span>

        <button
          onClick={() => setShowResetDialog(true)}
          className="mr-6 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Settings content */}
      <div className="flex-1 bg-app-surface overflow-y-auto px-6">
        <div className="space-y-8 py-6">

          {/* Devices Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Devices</h3>
            <div className="bg-app-card rounded-lg overflow-hidden">
              <div className="space-y-1">
                {/* Sami Camera or Add Camera */}
                {cameraPaired ? (
                  <div
                    onClick={() => setSelectedDevice('sami-3c: 7812FFA01839')}
                    className="w-full px-4 py-4 text-app-content flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                      {selectedDevice === 'sami-3c: 7812FFA01839' && <Check className="w-5 h-5" style={{ color: SETTINGS_ACCENT_COLOR }} />}
                    </div>
                    <div className="flex-1">
                      <div className="leading-tight">Sami-3c: 7812FFA01839</div>
                      <div className="text-base text-app-content-faint mt-0.5">offline</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowCameraSettings(true);
                      }}
                      className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90"
                      style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                    >
                      Camera Settings
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      // Camera Selection only when Sami Haven is included; otherwise as before (iOS Setup Guide, Android Wi-Fi).
                      setOnboardingInitialStep(includeSamiHaven ? 18 : (selectedOS === 'android' ? 13 : 2));
                      setOnboardingSkipPermissions(true);
                      setShowSettings(false);
                      setShowOnboarding(true);
                    }}
                    className="w-full px-4 py-4 text-app-content flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                      {/* Empty space - cannot be selected */}
                    </div>
                    <div className="flex-1">
                      <div className="leading-tight">Add Sami Camera</div>
                    </div>
                    <ChevronRight className="w-10 h-10 text-app-content flex-shrink-0" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Network Section — Android only */}
          {selectedOS === 'android' && <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Network</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <button
                onClick={() => {
                  setSettingsWifiPickerStep('select');
                  setShowSettingsWifiPicker(true);
                }}
                className="w-full flex items-center justify-between py-4"
              >
                <div className="flex items-center gap-3">
                  <Wifi className="w-5 h-5 text-app-content-faint" />
                  <div className="text-left">
                    <span className="text-app-content block">Wi-Fi Network</span>
                    <span className="text-app-content-faint text-base">{settingsWifiNetwork}</span>
                  </div>
                </div>
                <ChevronRight className="w-10 h-10 text-app-content" />
              </button>
            </div>
          </div>}

          {cameraPaired && (
          <>
          {/* Alarms Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Alarms</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
              {/* Enable Alarm */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Enable Alarm</span>
                <button
                  onClick={handleEnableAlarmToggle}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    enableAlarm ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={enableAlarm ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      enableAlarm ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>

              {/* Motion Threshold */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Motion Threshold</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setMotionThresholdSetting(Math.max(0, motionThresholdSetting - 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${motionThresholdSetting}%`, backgroundColor: 'var(--app-navy)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={motionThresholdSetting}
                      onChange={(e) => setMotionThresholdSetting(Number(e.target.value))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${motionThresholdSetting}% - 10px)`, borderColor: 'var(--app-navy)' }}
                    />
                  </div>
                  <button
                    onClick={() => setMotionThresholdSetting(Math.min(100, motionThresholdSetting + 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">{motionThresholdSetting}%</span>
                </div>
              </div>

              {/* Alarm Threshold */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Alarm Threshold</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setAlarmThresholdSetting(decrementAlarmThreshold(alarmThresholdSetting))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${(alarmThresholdSetting / 900) * 100}%`, backgroundColor: 'var(--app-navy)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="900"
                      step="1"
                      value={alarmThresholdSetting}
                      onChange={(e) => setAlarmThresholdSetting(Number(e.target.value))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${(alarmThresholdSetting / 900) * 100}% - 10px)`, borderColor: 'var(--app-navy)' }}
                    />
                  </div>
                  <button
                    onClick={() => setAlarmThresholdSetting(incrementAlarmThreshold(alarmThresholdSetting))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">
                    {formatAlarmThreshold(alarmThresholdSetting)}
                  </span>
                </div>
              </div>

              {/* Sensitivity Boost */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Sensitivity Boost</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setSensitivityBoost(Math.max(0, sensitivityBoost - 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${sensitivityBoost}%`, backgroundColor: 'var(--app-navy)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={sensitivityBoost}
                      onChange={(e) => setSensitivityBoost(Number(e.target.value))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${sensitivityBoost}% - 10px)`, borderColor: 'var(--app-navy)' }}
                    />
                  </div>
                  <button
                    onClick={() => setSensitivityBoost(Math.min(100, sensitivityBoost + 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">{sensitivityBoost}%</span>
                </div>
              </div>

              {/* Max Pause Time */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Max Pause Time</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setMaxPauseTime(decrementMaxPauseTime(maxPauseTime))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${(getMaxPauseTimeSliderIndex(maxPauseTime) / 60) * 100}%`, backgroundColor: 'var(--app-slider-accent)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="60"
                      step="1"
                      value={getMaxPauseTimeSliderIndex(maxPauseTime)}
                      onChange={(e) => setMaxPauseTime(getMaxPauseTimeFromSliderIndex(Number(e.target.value)))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${(getMaxPauseTimeSliderIndex(maxPauseTime) / 60) * 100}% - 10px)`, borderColor: 'var(--app-slider-accent)' }}
                    />
                  </div>
                  <button
                    onClick={() => setMaxPauseTime(incrementMaxPauseTime(maxPauseTime))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">
                    {formatMaxPauseTime(maxPauseTime)}
                  </span>
                </div>
              </div>

              {/* Smart Border */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Smart Border <span className="text-base italic">(Smart Edge)</span></span>
                <button
                  onClick={handleSmartBorderToggle}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    smartBorder ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={smartBorder ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      smartBorder ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>

              {/* Beep on Camera Fault */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Beep on Camera Fault</span>
                <button
                  onClick={() => handleBeepOnCameraFaultToggle(!beepOnCameraFault)}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    beepOnCameraFault ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={beepOnCameraFault ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      beepOnCameraFault ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>

              {/* Beep on App Not Active */}
              <div className="flex items-center justify-between py-4">
                <span className="text-app-content">Beep on App Not Active</span>
                <button
                  onClick={() => handleBeepOnAppNotActiveToggle(!beepOnAppNotActive)}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    beepOnAppNotActive ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={beepOnAppNotActive ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      beepOnAppNotActive ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>
            </div>
            </div>
          </div>

          {/* Schedule Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Schedule</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
                {/* Enable Alarm Schedule */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content">Enable Alarm Schedule</span>
                  <button
                    onClick={() => setEnableAlarmSchedule(!enableAlarmSchedule)}
                    className={`w-14 h-8 rounded-full transition-colors relative ${
                      enableAlarmSchedule ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={enableAlarmSchedule ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        enableAlarmSchedule ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>

                {/* Alarm Enable Time */}
                <button
                  onClick={() => setShowAlarmEnableTimePicker(true)}
                  className="w-full flex items-center justify-between py-4 bg-transparent text-app-content transition-colors border-b border-app-line/15 dark:border-app-dk-sunken"
                >
                  <span className="text-app-content">Alarm Enable Time</span>
                  <div className="flex items-center gap-3">
                    <span className="text-app-content-faint">{formatTime(alarmEnableHour, alarmEnableMinute, alarmEnablePeriod)}</span>
                    <ChevronRight className="w-10 h-10 text-app-content" />
                  </div>
                </button>

                {/* Alarm Disable Time */}
                <button
                  onClick={() => setShowAlarmDisableTimePicker(true)}
                  className="w-full flex items-center justify-between py-4 bg-transparent text-app-content transition-colors"
                >
                  <span className="text-app-content">Alarm Disable Time</span>
                  <div className="flex items-center gap-3">
                    <span className="text-app-content-faint">{formatTime(alarmDisableHour, alarmDisableMinute, alarmDisablePeriod)}</span>
                    <ChevronRight className="w-10 h-10 text-app-content" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Audio Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Audio</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
              {/* Alarm Volume */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Alarm Volume</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setAlarmVolume(Math.max(0, alarmVolume - 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${alarmVolume}%`, backgroundColor: 'var(--app-slider-accent)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={alarmVolume}
                      onChange={(e) => setAlarmVolume(Number(e.target.value))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${alarmVolume}% - 10px)`, borderColor: 'var(--app-slider-accent)' }}
                    />
                  </div>
                  <button
                    onClick={() => setAlarmVolume(Math.min(100, alarmVolume + 1))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">{alarmVolume}%</span>
                </div>
              </div>

              {/* Alarm Sound */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Alarm Sound</span>
                <div className="flex">
                  {['A', 'B', 'C', 'D', 'E', 'F'].map((sound, index) => (
                    <button
                      key={sound}
                      onClick={() => setAlarmSound(sound)}
                      className={`px-4 py-2 transition-colors text-base ${
                        alarmSound === sound
                          ? 'text-white dark:text-app-on-navy'
                          : 'bg-app-content/10 dark:bg-app-dk-border-strong text-app-content hover:bg-app-muted'
                      } ${
                        index === 0 ? 'rounded-l' : ''
                      } ${
                        index === 5 ? 'rounded-r' : 'border-r border-app-line/15 dark:border-app-dk-sunken'
                      }`}
                      style={alarmSound === sound ? { backgroundColor: 'var(--app-slider-accent)' } : {}}
                    >
                      {sound}
                    </button>
                  ))}
                </div>
              </div>

              {/* Alarm Duration */}
              <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content text-lg w-48">Alarm Duration</span>
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <button
                    onClick={() => setAlarmDuration(decrementAlarmDuration(alarmDuration))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    −
                  </button>
                  <div className="relative w-64">
                    <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${(getAlarmDurationSliderIndex(alarmDuration) / 68) * 100}%`, backgroundColor: 'var(--app-slider-accent)' }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="68"
                      step="1"
                      value={getAlarmDurationSliderIndex(alarmDuration)}
                      onChange={(e) => setAlarmDuration(getAlarmDurationFromSliderIndex(Number(e.target.value)))}
                      className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                      style={{ margin: 0 }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                      style={{ left: `calc(${(getAlarmDurationSliderIndex(alarmDuration) / 68) * 100}% - 10px)`, borderColor: 'var(--app-slider-accent)' }}
                    />
                  </div>
                  <button
                    onClick={() => setAlarmDuration(incrementAlarmDuration(alarmDuration))}
                    className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                  >
                    +
                  </button>
                  <span className="text-app-content w-[80px] text-right">{formatAlarmDuration(alarmDuration)}</span>
                </div>
              </div>

              {/* Vibrate on Alarm */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Vibrate on Alarm</span>
                <button
                  onClick={() => setVibrateOnAlarm(!vibrateOnAlarm)}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    vibrateOnAlarm ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={vibrateOnAlarm ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      vibrateOnAlarm ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>

              {/* Microphone Boost */}
              <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                <span className="text-app-content">Microphone Boost</span>
                <button
                  onClick={() => {
                    if (!microphoneBoost) {
                      setShowMicrophoneBoostPopup(true);
                    } else {
                      setMicrophoneBoost(false);
                    }
                  }}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    microphoneBoost ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={microphoneBoost ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      microphoneBoost ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>

              {/* Microphone Noise Reduction */}
              <div className="flex items-center justify-between py-4">
                <span className="text-app-content">Microphone Noise Reduction</span>
                <button
                  onClick={() => {
                    if (!microphoneNoiseReduction) {
                      setShowMicrophoneNoiseReductionPopup(true);
                    } else {
                      setMicrophoneNoiseReduction(false);
                    }
                  }}
                  className={`w-14 h-8 rounded-full transition-colors relative ${
                    microphoneNoiseReduction ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                  }`}
                  style={microphoneNoiseReduction ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                      microphoneNoiseReduction ? 'right-1' : 'left-1 toggle-off-thumb'
                    }`}
                  />
                </button>
              </div>
            </div>
            </div>
          </div>

          {/* Display Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Display</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
                {/* Screen Timeout to Clock */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content">Screen Timeout to Clock</span>
                  <button
                    onClick={() => setScreenTimeoutToClock(!screenTimeoutToClock)}
                    className={`w-14 h-8 rounded-full transition-colors relative ${
                      screenTimeoutToClock ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={screenTimeoutToClock ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        screenTimeoutToClock ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>

                {/* Timeout Delay */}
                <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content text-lg w-48">Timeout Delay</span>
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <button
                      onClick={() => setTimeoutDelay(decrementTimeoutDelay(timeoutDelay))}
                      className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                    >
                      −
                    </button>
                    <div className="relative w-64">
                      <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{ width: `${(getTimeoutDelaySliderIndex(timeoutDelay) / (timeoutDelayValues.length - 1)) * 100}%`, backgroundColor: 'var(--app-slider-accent)' }}
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max={timeoutDelayValues.length - 1}
                        step="1"
                        value={getTimeoutDelaySliderIndex(timeoutDelay)}
                        onChange={(e) => setTimeoutDelay(getTimeoutDelayFromSliderIndex(Number(e.target.value)))}
                        className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                        style={{ margin: 0 }}
                      />
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                        style={{ left: `calc(${(getTimeoutDelaySliderIndex(timeoutDelay) / (timeoutDelayValues.length - 1)) * 100}% - 10px)`, borderColor: SETTINGS_ACCENT_COLOR }}
                      />
                    </div>
                    <button
                      onClick={() => setTimeoutDelay(incrementTimeoutDelay(timeoutDelay))}
                      className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                    >
                      +
                    </button>
                    <span className="text-app-content w-[80px] text-right">{formatTimeoutDelay(timeoutDelay)}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Recordings Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Recordings</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
                {/* Enable Automatic Recording Transfers */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content">Enable Automatic Recording Transfers</span>
                  <button
                    onClick={() => setEnableAutoRecording(!enableAutoRecording)}
                    className={`w-14 h-8 rounded-full transition-colors relative ${
                      enableAutoRecording ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={enableAutoRecording ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        enableAutoRecording ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>

                {/* Storage Limit */}
                <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content text-lg w-48">Storage Limit</span>
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <button
                      onClick={() => setStorageLimit(Math.max(1, storageLimit - 1))}
                      className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                    >
                      −
                    </button>
                    <div className="relative w-64">
                      <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{ width: `${((storageLimit - 1) / 499) * 100}%`, backgroundColor: SETTINGS_ACCENT_COLOR }}
                        />
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="500"
                        step="1"
                        value={storageLimit}
                        onChange={(e) => setStorageLimit(Number(e.target.value))}
                        className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                        style={{ margin: 0 }}
                      />
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                        style={{ left: `calc(${((storageLimit - 1) / 499) * 100}% - 10px)`, borderColor: SETTINGS_ACCENT_COLOR }}
                      />
                    </div>
                    <button
                      onClick={() => setStorageLimit(Math.min(500, storageLimit + 1))}
                      className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                    >
                      +
                    </button>
                    <span className="text-app-content w-[80px] text-right">{storageLimit}GB</span>
                  </div>
                </div>

                {/* Auto-Delete Older Videos */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content">Automatically-Delete Older Videos</span>
                  <button
                    onClick={() => {
                      if (!autoDeleteOlderVideos) {
                        setShowAutoDeletePopup(true);
                      } else {
                        setAutoDeleteOlderVideos(false);
                      }
                    }}
                    className={`w-14 h-8 rounded-full transition-colors relative ${
                      autoDeleteOlderVideos ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={autoDeleteOlderVideos ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        autoDeleteOlderVideos ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Mobile Data Section — hidden for now via SHOW_MOBILE_DATA_SECTION */}
          {SHOW_MOBILE_DATA_SECTION && (
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Mobile Data</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
                {/* Always Allow Mobile Data */}
                <div className="flex items-center justify-between py-4">
                  <span className="text-app-content">Always Allow Mobile Data</span>
                  <button
                    onClick={() => setAlwaysAllowMobileData(!alwaysAllowMobileData)}
                    className={`w-14 h-8 rounded-full transition-colors relative ${
                      alwaysAllowMobileData ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={alwaysAllowMobileData ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        alwaysAllowMobileData ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Anonymous Data Analytics Section */}
          <div>
            <h3 className="text-app-content text-xl font-bold mb-3 px-4">Usage Data</h3>
            <div className="bg-app-card rounded-lg overflow-hidden px-4">
              <div className="space-y-0">
                {/* Unable Sent Data */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-app-content flex-1 min-w-0">I authorize Sami to collect usage analytics to help find issues and improve the app. This does not include my videos or recordings.</span>
                  <button
                    onClick={() => setEnableSentData(!enableSentData)}
                    className={`w-14 h-8 rounded-full transition-colors relative flex-shrink-0 ${
                      enableSentData ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                    }`}
                    style={enableSentData ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div
                      className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                        enableSentData ? 'right-1' : 'left-1 toggle-off-thumb'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* QC Section (Easter Egg) */}
          {showQCSection && (
            <div>
              <h3 className="text-app-content text-xl font-bold mb-3 px-4">QC</h3>
              <div className="bg-app-card rounded-lg overflow-hidden px-4">
                <div className="space-y-0">
                  {/* Display Data */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content">Display Data</span>
                    <button
                      onClick={() => setDisplayData(!displayData)}
                      className={`w-14 h-8 rounded-full transition-colors relative ${
                        displayData ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                      }`}
                      style={displayData ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                          displayData ? 'translate-x-7' : 'translate-x-1 toggle-off-thumb'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Rapid Test Mode */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content">Rapid Test Mode</span>
                    <button
                      onClick={() => setRapidTestMode(!rapidTestMode)}
                      className={`w-14 h-8 rounded-full transition-colors relative ${
                        rapidTestMode ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                      }`}
                      style={rapidTestMode ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                          rapidTestMode ? 'translate-x-7' : 'translate-x-1 toggle-off-thumb'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Burning Mode */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content">Burning Mode</span>
                    <button
                      onClick={() => setBurningMode(!burningMode)}
                      className={`w-14 h-8 rounded-full transition-colors relative ${
                        burningMode ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                      }`}
                      style={burningMode ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                          burningMode ? 'translate-x-7' : 'translate-x-1 toggle-off-thumb'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Min Wi-Fi Quality */}
                  <div className="flex items-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-lg w-48">Min Wi-Fi Quality</span>
                    <div className="flex items-center gap-3 flex-1 justify-end">
                      <button
                        onClick={() => setMinWifiQuality(Math.max(50, minWifiQuality - 1))}
                        className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                      >
                        −
                      </button>
                      <div className="relative w-64">
                        <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                          <div
                            className="h-full transition-all duration-200"
                            style={{ width: `${((minWifiQuality - 50) / 100) * 100}%`, backgroundColor: SETTINGS_ACCENT_COLOR }}
                          />
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="150"
                          step="1"
                          value={minWifiQuality}
                          onChange={(e) => setMinWifiQuality(Number(e.target.value))}
                          className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
                          style={{ margin: 0 }}
                        />
                        <div
                          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg"
                          style={{ left: `calc(${((minWifiQuality - 50) / 100) * 100}% - 10px)`, borderColor: SETTINGS_ACCENT_COLOR }}
                        />
                      </div>
                      <button
                        onClick={() => setMinWifiQuality(Math.min(150, minWifiQuality + 1))}
                        className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content"
                      >
                        +
                      </button>
                      <span className="text-app-content w-[80px] text-right">{minWifiQuality}</span>
                    </div>
                  </div>

                  {/* Dev AWS */}
                  <div className="flex items-center justify-between py-4">
                    <span className="text-app-content">Dev AWS</span>
                    <button
                      onClick={() => setDevAWS(!devAWS)}
                      className={`w-14 h-8 rounded-full transition-colors relative ${
                        devAWS ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'
                      }`}
                      style={devAWS ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${
                          devAWS ? 'translate-x-7' : 'translate-x-1 toggle-off-thumb'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          </>
          )}

        </div>
      </div>

      {/* Pairing Popup */}
      {showPairingPopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg px-12 py-8 text-center">
            <div className="text-app-content text-2xl font-medium">Pairing Camera</div>
            <div className="mt-4">
              <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: SETTINGS_ACCENT_COLOR, borderTopColor: 'transparent' }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Dialog */}
      {showResetDialog && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[700px] overflow-hidden">
            {/* Options */}
            <div className="px-8 py-6 space-y-6">
              {/* Option 1 */}
              <div className="flex items-center justify-between gap-6 pb-6 border-b border-app-line/15 dark:border-app-dk-sunken">
                <div className="flex-1">
                  <p className="text-app-content text-base leading-relaxed">
                    Resets values for alarm, schedule, audio, display and recordings.
                  </p>
                </div>
                <button
                  onClick={handleResetUserSettings}
                  className="px-4 py-2 bg-app-sunken hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong text-app-content rounded-lg transition-colors whitespace-nowrap font-semibold text-base"
                >
                  Reset User Settings
                </button>
              </div>

              {/* Option 2 */}
              <div className="flex items-center justify-between gap-6 pb-6 border-b border-app-line/15 dark:border-app-dk-sunken">
                <div className="flex-1">
                  <p className="text-app-content text-base leading-relaxed">
                    Resets app settings, clears all locks and alarm tags and removes cameras.
                  </p>
                </div>
                <button
                  onClick={handleResetAllAppSettings}
                  className="px-4 py-2 bg-app-sunken hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong text-app-content rounded-lg transition-colors whitespace-nowrap font-semibold text-base"
                >
                  Reset App Settings
                </button>
              </div>

              {/* Option 3 */}
              <div className="flex items-center justify-between gap-6">
                <div className="flex-1">
                  <p className="text-app-content text-base leading-relaxed">
                    Resets app settings and deletes all recordings from the current Device.
                  </p>
                </div>
                <button
                  onClick={handleEraseAllContent}
                  className="px-4 py-2 bg-[#B6594C] hover:bg-[#B6594C]/90 dark:bg-red-600 dark:hover:bg-red-500 dark2-red-bg dark2-red-bg-hover text-white rounded-lg transition-colors whitespace-nowrap font-semibold text-base"
                >
                  Erase All Content
                </button>
              </div>
            </div>

            {/* Cancel Button */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={() => setShowResetDialog(false)}
                className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Erase All Content Confirmation Dialog */}
      {showEraseConfirmDialog && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[600px] overflow-hidden">
            {/* Title */}
            <div className="px-8 pt-6">
              <h2 className="text-app-content text-2xl font-semibold text-center">Are you sure?</h2>
            </div>

            {/* Description */}
            <div className="px-8 py-6">
              <p className="text-app-content text-lg leading-relaxed text-center">
                This will reset all the app settings and delete all recordings from the current Device, recordings will remain on your camera. The app will exit when done.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={handleConfirmEraseAllContent}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-[#B6594C] dark:text-red-500 dark2-red-text"
              >
                Erase All
              </button>
              <button
                onClick={() => setShowEraseConfirmDialog(false)}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold text-app-content-faint"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset All App Settings Confirmation Dialog */}
      {showResetAllConfirmDialog && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[650px] overflow-hidden">
            {/* Title */}
            <div className="px-8 pt-6">
              <h2 className="text-app-content text-2xl font-semibold text-center">Are you sure?</h2>
            </div>

            {/* Description */}
            <div className="px-8 py-6">
              <p className="text-app-content text-lg leading-relaxed text-center">
                This will reset the app settings. No recordings will be deleted but all locks and alarm flags will be cleared and cameras will be removed. The app will exit after reset.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={handleConfirmResetAllAppSettings}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-[#B6594C] dark:text-red-500 dark2-red-text"
              >
                Reset
              </button>
              <button
                onClick={() => setShowResetAllConfirmDialog(false)}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold text-app-content-faint"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera Fault Popup */}
      {showCameraFaultPopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Can't find Sami camera
            </div>

            {/* Description */}
            <div className="px-6 py-6">
              <p className="text-app-content text-center text-lg">
                Check that you are connected to the correct Wi-Fi network and that the camera is on. Searching now...
              </p>
            </div>

            {/* Ok Button */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={closeCameraFaultPopup}
                className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Beep on App Not Active - First Popup */}
      {showBeepAppNotActivePopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Beep on App Not Active
            </div>

            {/* Description */}
            <div className="px-6 py-6">
              <p className="text-app-content text-center text-lg">
                If the app stops running when the alarm is enabled you will get a notification.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={() => {
                  setShowBeepAppNotActivePopup(false);
                  setBeepOnAppNotActive(false);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-app-content-faint"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowBeepAppNotActivePopup(false);
                  setBeepOnAppNotActive(true);
                  setShowSilentSwitchPopup(true);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Silent Switch On - Second Popup */}
      {showSilentSwitchPopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Silent Switch On
            </div>

            {/* Description */}
            <div className="px-6 py-6">
              <p className="text-app-content text-center text-lg">
                You have enable "Beep on App Not Active" but your Device silent switch is on. It must be off for you to hear the alerts.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={() => closeSilentSwitchPopup('disable')}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-[#B6594C] dark:text-red-500 dark2-red-text"
              >
                Disable
              </button>
              <button
                onClick={() => closeSilentSwitchPopup('ok')}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Microphone Boost Popup */}
      {showMicrophoneBoostPopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Microphone Boost
            </div>

            {/* Description */}
            <div className="px-6 py-6">
              <p className="text-app-content text-center text-lg">
                This will increase the audio volume making it easier to hear quite sounds. Note: loud sounds may distort.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={() => {
                  setShowMicrophoneBoostPopup(false);
                  setMicrophoneBoost(false);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-app-content-faint"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowMicrophoneBoostPopup(false);
                  setMicrophoneBoost(true);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Microphone Noise Reduction Popup */}
      {showMicrophoneNoiseReductionPopup && (
        <div className="absolute inset-0 bg-black/70 z-40 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Microphone Noise Reduction
            </div>

            {/* Description */}
            <div className="px-6 py-6">
              <p className="text-app-content text-center text-lg">
                This will reduce the background noise you hear when room is quiet.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={() => {
                  setShowMicrophoneNoiseReductionPopup(false);
                  setMicrophoneNoiseReduction(false);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-app-content-faint"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowMicrophoneNoiseReductionPopup(false);
                  setMicrophoneNoiseReduction(true);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera Settings Screen Overlay */}
      {showCameraSettings && (
        <div
          className="absolute inset-0 bg-app-surface z-40 flex flex-col animate-slide-in-right"
          style={{
            animation: 'slideInRight 0.3s ease-out forwards'
          }}
        >
          {/* Top Navigation Bar */}
          <div className="bg-app-surface py-4 flex items-center justify-between">
            <button
              onClick={() => setShowCameraSettings(false)}
              className="ml-6 flex items-center gap-2 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            <span className="text-app-content text-lg font-medium">Camera Settings</span>

            <div className="mr-6 w-[72px]"></div>
          </div>

          {/* Content Area with Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6" style={{ backgroundColor: SETTINGS_BG_COLOR }}>
            <div className="py-6 space-y-8">

              {/* ── Camera Status / Password (no category header) ── */}
              <div>
                <div className="bg-app-card rounded-lg overflow-hidden px-4">
                  {/* Camera Status */}
                  <div className={`flex items-center justify-between py-4 ${showCameraPasswordRow ? 'border-b border-app-line/15 dark:border-app-dk-sunken' : ''}`}>
                    <span className="text-app-content text-base">Camera Status</span>
                    <div className="flex items-center gap-4">
                      <button onClick={cycleCameraStatus} className="hover:opacity-70 transition-opacity" title="Tap to cycle status states (demo)">
                        <span className="text-base font-medium" style={{ color: cameraStatusColor }}>{cameraStatus}</span>
                      </button>
                      <button
                        onClick={() => setShowRemoveCameraConfirm(true)}
                        className="px-4 py-2 bg-[#B6594C] hover:bg-[#B6594C]/80 dark:bg-[#B95555] dark:hover:bg-[#B95555]/80 text-white rounded transition-colors text-base"
                      >Remove</button>
                    </div>
                  </div>

                  {/* Camera Password */}
                  {showCameraPasswordRow && (
                    <div className={`flex items-center justify-between py-4 ${showFullCameraSettings ? 'border-b border-app-line/15 dark:border-app-dk-sunken' : ''}`}>
                      <span className="text-app-content text-base">Camera Password</span>
                      <div className="flex items-center gap-4">
                        <span className="text-app-content-soft text-base">{savedCameraPassword || 'Not set'}</span>
                        <button
                          onClick={() => {
                            if (cameraStatus === 'Bad Password') {
                              // Same recovery flow as the Bad Password popup's "Enter
                              // Password" — a single field to correct the rejected
                              // password, not the 3-field voluntary-change modal.
                              setCameraPasswordInput(savedCameraPassword || '');
                              setShowCameraPasswordPopup(true);
                              return;
                            }
                            setEditedPassword(savedCameraPassword || '');
                            setEditedConfirmPassword('');
                            setEditedPasswordHint(savedCameraPasswordHint || '');
                            setEditPasswordError('');
                            setShowPassword(false);
                            setShowEditPasswordModal(true);
                          }}
                          className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90"
                          style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                        >Edit</button>
                      </div>
                    </div>
                  )}

                  {/* Camera Wi-Fi */}
                  {showFullCameraSettings && (
                    <div className="flex items-center justify-between py-4">
                      <span className="text-app-content text-base">Camera Wi-Fi [{cameraWifiNetwork}]</span>
                      <div className="flex items-center gap-4">
                        <button onClick={cycleCameraSignal} className="flex items-center gap-2 hover:opacity-70 transition-opacity" title="Tap to cycle signal states (demo)">
                          {cameraSignal !== 'Wired' && cameraSignal !== 'NONE' && (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              {(cameraSignal === 'Excellent' || cameraSignal === 'Ok') && <path d="M1 11C1 11 5.5 6.5 12 6.5C18.5 6.5 23 11 23 11" stroke={cameraSignalColor} strokeWidth="2" strokeLinecap="round" fill="none" />}
                              {cameraSignal === 'Excellent' && <path d="M5 14C5 14 8 11 12 11C16 11 19 14 19 14" stroke={cameraSignalColor} strokeWidth="2" strokeLinecap="round" fill="none" />}
                              <path d="M8.5 16.5C8.5 16.5 10 15 12 15C14 15 15.5 16.5 15.5 16.5" stroke={cameraSignalColor} strokeWidth="2" strokeLinecap="round" fill="none" />
                              <circle cx="12" cy="20" r="1.5" fill={cameraSignalColor} />
                            </svg>
                          )}
                          <span className="text-base font-medium" style={{ color: cameraSignalTextColor }}>
                            {cameraSignal === 'Excellent' ? 'Signal is Excellent' : cameraSignal === 'Ok' ? 'Signal is Ok' : cameraSignal === 'Bad' ? 'Signal is Bad' : cameraSignal === 'Poor' ? 'Signal is Poor' : cameraSignal}
                          </span>
                        </button>
                        <button onClick={() => setShowCameraWifiPicker(true)} className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90" style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}>Change</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {showFullCameraSettings && (
                <>
              {/* ── Image ── */}
              <div>
                <h3 className="text-app-content text-xl font-bold mb-3 px-4">Image</h3>
                <div className="bg-app-card rounded-lg overflow-hidden px-4">
                  {/* Night Vision Mode */}
                  {/* Sami Haven: Off / On / Auto only, and no IR Illuminator Mode row */}
                  <div className={`flex items-center justify-between py-4 ${isSamiHavenPaired ? '' : 'border-b border-app-line/15 dark:border-app-dk-sunken'}`}>
                    <span className="text-app-content text-base">Night Vision Mode</span>
                    <div className="flex">
                      {(isSamiHavenPaired ? (['Off', 'On', 'Auto'] as const) : (['Off', 'On', 'Auto', 'Auto+'] as const)).map((mode, index, modes) => (
                        <button
                          key={mode}
                          onClick={() => { if (mode === nightVisionMode) return; setNvPopup({ mode, ...nvMessages[mode] }); }}
                          className={`px-4 py-2 transition-colors text-base ${nightVisionMode === mode ? 'text-white dark:text-app-on-navy' : 'bg-app-content/10 dark:bg-app-dk-border-strong text-app-content hover:bg-app-muted'} ${index === 0 ? 'rounded-l' : ''} ${index === modes.length - 1 ? 'rounded-r' : 'border-r border-app-line/15 dark:border-app-dk-sunken'}`}
                          style={nightVisionMode === mode ? { backgroundColor: 'var(--app-slider-accent)' } : {}}
                        >{mode}</button>
                      ))}
                    </div>
                  </div>

                  {/* IR Illuminator Mode */}
                  {!isSamiHavenPaired && (
                  <div className="flex items-center justify-between py-4">
                    <span className="text-app-content text-base">IR Illuminator Mode</span>
                    <div className="flex">
                      {(['Off', 'On', 'Auto'] as const).map((mode, index) => (
                        <button
                          key={mode}
                          onClick={() => { if (mode === irIlluminatorMode) return; setIrPopup({ mode, ...irMessages[mode] }); }}
                          className={`px-4 py-2 transition-colors text-base ${irIlluminatorMode === mode ? 'text-white dark:text-app-on-navy' : 'bg-app-content/10 dark:bg-app-dk-border-strong text-app-content hover:bg-app-muted'} ${index === 0 ? 'rounded-l' : ''} ${index === 2 ? 'rounded-r' : 'border-r border-app-line/15 dark:border-app-dk-sunken'}`}
                          style={irIlluminatorMode === mode ? { backgroundColor: 'var(--app-slider-accent)' } : {}}
                        >{mode}</button>
                      ))}
                    </div>
                  </div>
                  )}
                </div>
              </div>

              {/* ── Recordings ── */}
              <div>
                <h3 className="text-app-content text-xl font-bold mb-3 px-4">Recordings</h3>
                <div className="bg-app-card rounded-lg overflow-hidden px-4">
                  {/* Record Mode */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Record Mode</span>
                    <div className="flex">
                      {(['Never', 'Motion Only', 'Everything'] as const).map((mode, index) => (
                        <button
                          key={mode}
                          onClick={() => { if (mode === recordMode) return; setRmPopup({ mode, ...rmMessages[mode] }); }}
                          className={`px-4 py-2 transition-colors text-base ${recordMode === mode ? 'text-white dark:text-app-on-navy' : 'bg-app-content/10 dark:bg-app-dk-border-strong text-app-content hover:bg-app-muted'} ${index === 0 ? 'rounded-l' : ''} ${index === 2 ? 'rounded-r' : 'border-r border-app-line/15 dark:border-app-dk-sunken'}`}
                          style={recordMode === mode ? { backgroundColor: 'var(--app-slider-accent)' } : {}}
                        >{mode}</button>
                      ))}
                    </div>
                  </div>

                  {/* Record Threshold */}
                  {!isSamiHavenPaired && (() => {
                    const rtDisabled = recordMode !== 'Motion Only';
                    return (
                      <div className={`flex flex-col py-4 border-b border-app-line/15 dark:border-app-dk-sunken transition-opacity ${rtDisabled ? 'opacity-40' : ''}`}>
                        <div className="flex items-center">
                          <span className="text-app-content text-lg w-48">Record Threshold</span>
                          <div className="flex items-center gap-3 flex-1 justify-end">
                            <button disabled={rtDisabled} onClick={() => { const v = Math.max(0, recordThreshold - 5); setRecordThreshold(v); attemptSaveRecordThreshold(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content disabled:cursor-not-allowed">−</button>
                            <div className="relative w-64">
                              <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                                <div className="h-full transition-all duration-200" style={{ width: `${recordThreshold}%`, backgroundColor: 'var(--app-slider-accent)' }} />
                              </div>
                              <input type="range" min="0" max="100" step="5" disabled={rtDisabled} value={recordThreshold} onChange={(e) => { setRecordThresholdError(false); setRecordThreshold(Number(e.target.value)); }} onMouseUp={(e) => attemptSaveRecordThreshold(Number((e.target as HTMLInputElement).value))} onTouchEnd={(e) => attemptSaveRecordThreshold(Number((e.target as HTMLInputElement).value))} className={`absolute top-0 left-0 w-full h-1 opacity-0 ${rtDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}`} style={{ margin: 0 }} />
                              <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg" style={{ left: `calc(${recordThreshold}% - 10px)`, borderColor: 'var(--app-slider-accent)' }} />
                            </div>
                            <button disabled={rtDisabled} onClick={() => { const v = Math.min(100, recordThreshold + 5); setRecordThreshold(v); attemptSaveRecordThreshold(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content disabled:cursor-not-allowed">+</button>
                            <span className="text-app-content w-[80px] text-right">{recordThreshold}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Record Threshold — Sami Haven: 5 named positions (Lowest .. Highest) */}
                  {isSamiHavenPaired && (() => {
                    const rtDisabled = recordMode !== 'Motion Only';
                    const pct = (samiHavenRecordThreshold / 4) * 100;
                    return (
                      <div className={`flex flex-col py-4 border-b border-app-line/15 dark:border-app-dk-sunken transition-opacity ${rtDisabled ? 'opacity-40' : ''}`}>
                        <div className="flex items-center">
                          <span className="text-app-content text-lg w-48">Record Threshold</span>
                          <div className="flex items-center gap-3 flex-1 justify-end">
                            <button disabled={rtDisabled} onClick={() => { const v = Math.max(0, samiHavenRecordThreshold - 1); setSamiHavenRecordThreshold(v); attemptSaveSamiHavenRecordThreshold(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content disabled:cursor-not-allowed">−</button>
                            <div className="relative w-64">
                              <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                                <div className="h-full transition-all duration-200" style={{ width: `${pct}%`, backgroundColor: 'var(--app-slider-accent)' }} />
                              </div>
                              <input type="range" min="0" max="4" step="1" disabled={rtDisabled} value={samiHavenRecordThreshold} onChange={(e) => { setRecordThresholdError(false); setSamiHavenRecordThreshold(Number(e.target.value)); }} onMouseUp={(e) => attemptSaveSamiHavenRecordThreshold(Number((e.target as HTMLInputElement).value))} onTouchEnd={(e) => attemptSaveSamiHavenRecordThreshold(Number((e.target as HTMLInputElement).value))} className={`absolute top-0 left-0 w-full h-1 opacity-0 ${rtDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}`} style={{ margin: 0 }} />
                              <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg" style={{ left: `calc(${pct}% - 10px)`, borderColor: 'var(--app-slider-accent)' }} />
                            </div>
                            <button disabled={rtDisabled} onClick={() => { const v = Math.min(4, samiHavenRecordThreshold + 1); setSamiHavenRecordThreshold(v); attemptSaveSamiHavenRecordThreshold(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content disabled:cursor-not-allowed">+</button>
                            <span className="text-app-content w-[80px] text-right">{SAMI_HAVEN_THRESHOLD_LABELS[samiHavenRecordThreshold]}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Pre-Record and Post-Record — Sami Haven only, always enabled (independent of Record Mode) */}
                  {isSamiHavenPaired && ([
                    { label: 'Pre-Record', value: preRecord, min: 1, max: 5, step: 1, set: setPreRecord, save: attemptSavePreRecord, text: `${preRecord} sec` },
                    { label: 'Post-Record', value: postRecord, min: 10, max: 300, step: 5, set: setPostRecord, save: attemptSavePostRecord, text: formatPostRecord(postRecord) },
                  ]).map((r) => {
                    const pct = ((r.value - r.min) / (r.max - r.min)) * 100;
                    return (
                      <div key={r.label} className="flex flex-col py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                        <div className="flex items-center">
                          <span className="text-app-content text-lg w-48">{r.label}</span>
                          <div className="flex items-center gap-3 flex-1 justify-end">
                            <button onClick={() => { const v = Math.max(r.min, r.value - r.step); r.set(v); r.save(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content">−</button>
                            <div className="relative w-64">
                              <div className="h-1 bg-app-sunken rounded-full overflow-hidden">
                                <div className="h-full transition-all duration-200" style={{ width: `${pct}%`, backgroundColor: 'var(--app-slider-accent)' }} />
                              </div>
                              <input type="range" min={r.min} max={r.max} step={r.step} value={r.value} onChange={(e) => { setRecordSaveError(null); r.set(Number(e.target.value)); }} onMouseUp={(e) => r.save(Number((e.target as HTMLInputElement).value))} onTouchEnd={(e) => r.save(Number((e.target as HTMLInputElement).value))} className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer" style={{ margin: 0 }} />
                              <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 pointer-events-none shadow-lg" style={{ left: `calc(${pct}% - 10px)`, borderColor: 'var(--app-slider-accent)' }} />
                            </div>
                            <button onClick={() => { const v = Math.min(r.max, r.value + r.step); r.set(v); r.save(v); }} className="w-8 h-8 bg-[#EAEBF3] dark:bg-app-sunken hover:bg-[#D9DEEB] dark:hover:bg-app-dk-border-strong rounded flex items-center justify-center text-app-content">+</button>
                            <span className="text-app-content w-[80px] text-right">{r.text}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Record Schedule */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Record Schedule</span>
                    <div className="flex items-center gap-4">
                      {(() => { const s = overallScheduleSummary(); return <span className="text-base font-medium" style={{ color: s.color }}>{s.text}</span>; })()}
                      <button onClick={() => { setEditingScheduleIdx(0); setEditingSchedule({ ...schedules[0], days: [...schedules[0].days] as Schedule['days'] }); setShowScheduleList(true); }} className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90" style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}>Edit</button>
                    </div>
                  </div>

                  {/* SD Card */}
                  <div className="flex items-center justify-between py-4">
                    <span className="text-app-content text-base">SD Card</span>
                    <div className="flex items-center gap-4">
                      <button onClick={cycleSDStatus} className="hover:opacity-70 transition-opacity" title="Tap to cycle SD states (demo)">
                        <span className="text-base font-medium" style={{ color: sdStatus === 'Missing!' ? 'var(--app-alert)' : sdStatus === 'Reading...' ? 'var(--app-amber)' : sdStatus === 'Blank' ? 'var(--app-amber)' : 'var(--app-quiet-text)' }}>{sdStatus}</span>
                      </button>
                      <button onClick={() => setSdPopup('confirm-format')} className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90" style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}>Format</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Network Connection ── */}
              <div>
                <h3 className="text-app-content text-xl font-bold mb-3 px-4">Network Connection</h3>
                <div className="bg-app-card rounded-lg overflow-hidden px-4">
                  {/* Internet Viewing */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Internet Viewing</span>
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-base" style={{ color: internetViewingEnabled ? 'var(--app-quiet-text)' : 'var(--app-alert)' }}>{internetViewingEnabled ? 'Enabled' : 'Disabled'}</span>
                      <button
                        onClick={openIVScreen}
                        className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90"
                        style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                      >{internetViewingEnabled ? 'Edit' : 'Enable'}</button>
                    </div>
                  </div>

                  {/* Power Light Flash on Internet Viewer */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Power Light Flash on Internet Viewer</span>
                    <button
                      onClick={() => setPowerLightFlash(!powerLightFlash)}
                      className={`w-14 h-8 rounded-full transition-colors relative ${powerLightFlash ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'}`}
                      style={powerLightFlash ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${powerLightFlash ? 'right-1' : 'left-1 toggle-off-thumb'}`} />
                    </button>
                  </div>

                  {/* IP Address */}
                  <div className="flex flex-col py-4">
                    <div className="flex items-center justify-between">
                      <span className="text-app-content text-base">IP Address</span>
                      <div className="flex items-center gap-4">
                        <span className="text-app-content-soft text-base">{ipMode === 'automatic' ? 'Automatic' : 'Manual'}</span>
                        <button onClick={() => { if (!ipSaveError) { setIpEditorMode(ipMode); setIpEditorConfig({ ...ipConfig }); } setIpSaveError(false); setIpErrors({}); setShowIpEditor(true); }} className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90" style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}>Edit</button>
                      </div>
                    </div>
                    {ipRestartMsg && <p className="text-base mt-2" style={{ color: 'var(--app-quiet-text)' }}>The camera is now restarting and should reconnect within 60 seconds.</p>}
                    {ipSaveError && <p className="text-base mt-2" style={{ color: 'var(--app-alert)' }}>Couldn't save network settings, camera didn't respond.</p>}
                  </div>
                </div>
              </div>

              {/* ── General ── */}
              <div>
                <h3 className="text-app-content text-xl font-bold mb-3 px-4">General</h3>
                <div className="bg-app-card rounded-lg overflow-hidden px-4">
                  {/* Restart Camera */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Restart Camera</span>
                    <button
                      onClick={() => setRebootPopup('confirm')}
                      className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90"
                      style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                    >Reboot</button>
                  </div>

                  {/* Factory Reset */}
                  <div className="flex items-center justify-between py-4">
                    <span className="text-app-content text-base">Factory Reset</span>
                    <button
                      onClick={() => setFactoryResetPopup('confirm')}
                      className="px-4 py-2 text-white dark:text-app-on-navy rounded transition-colors text-base hover:opacity-90"
                      style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                    >Reset</button>
                  </div>
                </div>
              </div>
                </>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Settings WiFi Picker Overlay */}
      {showSettingsWifiPicker && (
        <div className="absolute inset-0 z-40">
          {settingsWifiPickerStep === 'select' && (
            <WiFiSelection
              showSubtitle={false}
              onSelect={(ssid, secured, password) => {
                setSettingsWifiPendingSsid(ssid);
                // Open network, or a hidden network whose password was already
                // typed: skip the password step and go straight to testing.
                if (!secured || password !== undefined) {
                  setSettingsWifiPickerStep('testing');
                } else {
                  setSettingsWifiPickerStep('password');
                }
              }}
              onCancel={() => {
                setShowSettingsWifiPicker(false);
                setSettingsWifiPickerStep('select');
              }}
            />
          )}
          {settingsWifiPickerStep === 'password' && (
            <NetworkPassword
              ssid={settingsWifiPendingSsid}
              onSubmit={() => setSettingsWifiPickerStep('testing')}
              onCancel={() => setSettingsWifiPickerStep('select')}
            />
          )}
          {settingsWifiPickerStep === 'testing' && (
            <WifiTestingScreen
              onComplete={() => {
                setSettingsWifiNetwork(settingsWifiPendingSsid);
                setShowSettingsWifiPicker(false);
                setSettingsWifiPickerStep('select');
              }}
            />
          )}
        </div>
      )}

      {/* Smart Border Popup 1 */}
      {showSmartBorderPopup1 && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[600px] overflow-hidden">
            {/* Title */}
            <div className="px-8 pt-6">
              <h2 className="text-app-content text-2xl font-semibold text-center">Enable Smart Border</h2>
            </div>

            {/* Description */}
            <div className="px-8 py-6">
              <p className="text-app-content text-lg leading-relaxed text-center">
                Smart Border suppresses the alarm when Motion is detected starting from the Border Region and going to the Center Monitored Area. Usually used to ignore when a caregiver or a pet enters a room.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={handleSmartBorderPopup1Cancel}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-app-content-faint"
              >
                Cancel
              </button>
              <button
                onClick={handleSmartBorderPopup1Ok}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smart Border Popup 2 */}
      {showSmartBorderPopup2 && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[600px] overflow-hidden">
            {/* Title */}
            <div className="px-8 pt-6">
              <h2 className="text-app-content text-2xl font-semibold text-center">Changes on Border Functionality</h2>
            </div>

            {/* Description */}
            <div className="px-8 py-6">
              <p className="text-app-content text-lg leading-relaxed text-center">
                Enabling Smart Border means the app will only ignore motion in the border region if it starts there. If motion starts in the center and moves into the border region, it will still trigger an alert.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken grid grid-cols-2">
              <button
                onClick={handleSmartBorderPopup2Cancel}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken text-app-content-faint"
              >
                Cancel
              </button>
              <button
                onClick={handleSmartBorderPopup2Ok}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alarm Enable Time Picker */}
      {showAlarmEnableTimePicker && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Alarm Enable Time
            </div>

            {/* Pickers */}
            <div className="flex items-center justify-center gap-4 py-8 px-8">
              {/* Hour Picker */}
              <div className="flex flex-col items-center">
                {/* Show 2 hours above */}
                {[-2, -1].map(offset => {
                  const hour = alarmEnableHour + offset;
                  const displayHour = hour <= 0 ? hour + 12 : hour;
                  return (
                    <button
                      key={`hour-${offset}`}
                      onClick={() => setAlarmEnableHour(displayHour)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {displayHour}
                    </button>
                  );
                })}

                {/* Selected hour */}
                <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">
                  {alarmEnableHour === 0 ? 12 : alarmEnableHour}
                </div>

                {/* Show 2 hours below */}
                {[1, 2].map(offset => {
                  const hour = alarmEnableHour + offset;
                  const displayHour = hour > 12 ? hour - 12 : hour;
                  return (
                    <button
                      key={`hour-${offset}`}
                      onClick={() => setAlarmEnableHour(displayHour)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {displayHour}
                    </button>
                  );
                })}
              </div>

              <div className="text-app-content text-4xl font-semibold">:</div>

              {/* Minute Picker */}
              <div className="flex flex-col items-center">
                {/* Show 2 minutes above */}
                {[-2, -1].map(offset => {
                  const minute = (alarmEnableMinute + offset + 60) % 60;
                  return (
                    <button
                      key={`minute-${offset}`}
                      onClick={() => setAlarmEnableMinute(minute)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {minute.toString().padStart(2, '0')}
                    </button>
                  );
                })}

                {/* Selected minute */}
                <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">
                  {alarmEnableMinute.toString().padStart(2, '0')}
                </div>

                {/* Show 2 minutes below */}
                {[1, 2].map(offset => {
                  const minute = (alarmEnableMinute + offset) % 60;
                  return (
                    <button
                      key={`minute-${offset}`}
                      onClick={() => setAlarmEnableMinute(minute)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {minute.toString().padStart(2, '0')}
                    </button>
                  );
                })}
              </div>

              {/* AM/PM Picker */}
              <div className="flex flex-col items-center ml-4">
                {/* Empty space for alignment */}
                <div className="h-[52px]"></div>

                {/* Show opposite option above if PM is selected */}
                {alarmEnablePeriod === 'PM' ? (
                  <button
                    onClick={() => setAlarmEnablePeriod('AM')}
                    className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                  >
                    AM
                  </button>
                ) : (
                  <div className="h-[52px]"></div>
                )}

                {/* Selected period */}
                <button
                  onClick={() => setAlarmEnablePeriod(alarmEnablePeriod === 'AM' ? 'PM' : 'AM')}
                  className="text-app-content text-4xl font-semibold py-2 w-20 text-center"
                >
                  {alarmEnablePeriod}
                </button>

                {/* Show opposite option below if AM is selected */}
                {alarmEnablePeriod === 'AM' ? (
                  <button
                    onClick={() => setAlarmEnablePeriod('PM')}
                    className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                  >
                    PM
                  </button>
                ) : (
                  <div className="h-[52px]"></div>
                )}

                {/* Empty space for alignment */}
                <div className="h-[52px]"></div>
              </div>
            </div>

            {/* Done Button */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={() => setShowAlarmEnableTimePicker(false)}
                className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alarm Disable Time Picker */}
      {showAlarmDisableTimePicker && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
            {/* Title */}
            <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              Alarm Disable Time
            </div>

            {/* Pickers */}
            <div className="flex items-center justify-center gap-4 py-8 px-8">
              {/* Hour Picker */}
              <div className="flex flex-col items-center">
                {/* Show 2 hours above */}
                {[-2, -1].map(offset => {
                  const hour = alarmDisableHour + offset;
                  const displayHour = hour <= 0 ? hour + 12 : hour;
                  return (
                    <button
                      key={`hour-${offset}`}
                      onClick={() => setAlarmDisableHour(displayHour)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {displayHour}
                    </button>
                  );
                })}

                {/* Selected hour */}
                <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">
                  {alarmDisableHour === 0 ? 12 : alarmDisableHour}
                </div>

                {/* Show 2 hours below */}
                {[1, 2].map(offset => {
                  const hour = alarmDisableHour + offset;
                  const displayHour = hour > 12 ? hour - 12 : hour;
                  return (
                    <button
                      key={`hour-${offset}`}
                      onClick={() => setAlarmDisableHour(displayHour)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {displayHour}
                    </button>
                  );
                })}
              </div>

              <div className="text-app-content text-4xl font-semibold">:</div>

              {/* Minute Picker */}
              <div className="flex flex-col items-center">
                {/* Show 2 minutes above */}
                {[-2, -1].map(offset => {
                  const minute = (alarmDisableMinute + offset + 60) % 60;
                  return (
                    <button
                      key={`minute-${offset}`}
                      onClick={() => setAlarmDisableMinute(minute)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {minute.toString().padStart(2, '0')}
                    </button>
                  );
                })}

                {/* Selected minute */}
                <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">
                  {alarmDisableMinute.toString().padStart(2, '0')}
                </div>

                {/* Show 2 minutes below */}
                {[1, 2].map(offset => {
                  const minute = (alarmDisableMinute + offset) % 60;
                  return (
                    <button
                      key={`minute-${offset}`}
                      onClick={() => setAlarmDisableMinute(minute)}
                      className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                    >
                      {minute.toString().padStart(2, '0')}
                    </button>
                  );
                })}
              </div>

              {/* AM/PM Picker */}
              <div className="flex flex-col items-center ml-4">
                {/* Empty space for alignment */}
                <div className="h-[52px]"></div>

                {/* Show opposite option above if PM is selected */}
                {alarmDisablePeriod === 'PM' ? (
                  <button
                    onClick={() => setAlarmDisablePeriod('AM')}
                    className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                  >
                    AM
                  </button>
                ) : (
                  <div className="h-[52px]"></div>
                )}

                {/* Selected period */}
                <button
                  onClick={() => setAlarmDisablePeriod(alarmDisablePeriod === 'AM' ? 'PM' : 'AM')}
                  className="text-app-content text-4xl font-semibold py-2 w-20 text-center"
                >
                  {alarmDisablePeriod}
                </button>

                {/* Show opposite option below if AM is selected */}
                {alarmDisablePeriod === 'AM' ? (
                  <button
                    onClick={() => setAlarmDisablePeriod('PM')}
                    className="text-app-content-faint text-xl py-1 w-20 text-center hover:text-app-content-faint transition-colors"
                  >
                    PM
                  </button>
                ) : (
                  <div className="h-[52px]"></div>
                )}

                {/* Empty space for alignment */}
                <div className="h-[52px]"></div>
              </div>
            </div>

            {/* Done Button */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={() => setShowAlarmDisableTimePicker(false)}
                className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Remove Camera Confirmation Popup */}
      {showRemoveCameraConfirm && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-6">
              <p className="text-app-content-soft text-base leading-relaxed text-center">
                Are you sure you want to remove this camera? If you want to reconnect again without needing to reset the camera, save this password: <span className="text-app-content font-semibold">{savedCameraPassword || 'N/A'}</span>.
              </p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button
                onClick={() => setShowRemoveCameraConfirm(false)}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Keep
              </button>
              <button
                onClick={() => {
                  setCameraPaired(false);
                  setSelectedDevice('');
                  setShowCameraSettings(false);
                  setShowRemoveCameraConfirm(false);
                }}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold text-[#B6594C] dark:text-[#B95555]"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bad Password Popup (demo only — cycling Camera Status to "Bad Password" simulates this; in the real app it would only appear after a genuine connection failure) */}
      {showBadPasswordPopup && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[600px] overflow-hidden">
            {/* Title */}
            <div className="px-8 pt-6">
              <h2 className="text-app-content text-2xl font-semibold text-center">Bad Password</h2>
            </div>

            {/* Description */}
            <div className="px-8 py-6">
              <p className="text-app-content text-lg leading-relaxed text-center">
                Your camera password is incorrect. Enter the correct password in Camera Settings. If you don't know the password connect the camera to your router with an Ethernet wire and press the camera's reset button. Then press Try Again.
              </p>
            </div>

            {/* Buttons */}
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex flex-col">
              <button
                onClick={() => {
                  setShowBadPasswordPopup(false);
                  setCameraPasswordInput(savedCameraPassword || '');
                  setShowCameraPasswordPopup(true);
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold w-full border-b border-app-line/15 dark:border-app-dk-sunken"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Enter Password
              </button>
              <button
                onClick={() => {
                  setShowBadPasswordPopup(false);
                  setCameraStatus('Online');
                }}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold w-full border-b border-app-line/15 dark:border-app-dk-sunken"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Try Again
              </button>
              <button
                onClick={() => setShowBadPasswordPopup(false)}
                className="text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold w-full text-app-content-faint"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Record Schedule — Schedule Editor */}
      {showScheduleList && editingScheduleIdx !== null && editingSchedule && (() => {
        const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        // Sami Haven minute wheel offers only :00 and :30.
        const minuteStep = isSamiHavenPaired ? 30 : 1;
        const fmt = (h: number, m: number, p: 'AM'|'PM') => `${h === 0 ? 12 : h}:${m.toString().padStart(2,'0')} ${p}`;

        const setDay = (idx: number, val: boolean) => {
          const newDays = [...editingSchedule.days] as Schedule['days'];
          newDays[idx] = val;
          const anySelected = newDays.some(Boolean);
          setEditingSchedule({ ...editingSchedule, days: newDays, enabled: anySelected ? editingSchedule.enabled : false });
        };

        const saveAndBack = () => {
          const updated = [...schedules];
          // Sami Haven has no day picker: the window always applies to every day.
          updated[editingScheduleIdx] = isSamiHavenPaired
            ? { ...editingSchedule, days: [true, true, true, true, true, true, true] }
            : editingSchedule;
          setSchedules(updated);
          setEditingScheduleIdx(null);
          setEditingSchedule(null);
          setShowScheduleList(false);
        };

        return (
          <div className="absolute inset-0 bg-app-surface z-50 flex flex-col">
            <div className="bg-app-surface py-4 flex items-center justify-between">
              <button
                onClick={saveAndBack}
                className="ml-6 flex items-center gap-2 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
              <span className="text-app-content text-lg font-medium">Record Schedule</span>
              <div className="mr-6 w-[72px]" />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              <div className="bg-app-card rounded-lg overflow-hidden px-4">
                {/* Enabled toggle */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content">Enabled</span>
                  <button
                    onClick={() => {
                      const nowEnabled = !editingSchedule.enabled;
                      const newDays = editingSchedule.days.some(Boolean)
                        ? editingSchedule.days
                        : [true,true,true,true,true,true,true] as Schedule['days'];
                      setEditingSchedule({ ...editingSchedule, enabled: nowEnabled, days: newDays });
                    }}
                    className={`w-14 h-8 rounded-full transition-colors relative ${editingSchedule.enabled ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'}`}
                    style={editingSchedule.enabled ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${editingSchedule.enabled ? 'right-1' : 'left-1 toggle-off-thumb'}`} />
                  </button>
                </div>

                {/* All Day toggle */}
                <div className={`flex items-center justify-between py-4 ${isSamiHavenPaired && editingSchedule.allDay ? '' : 'border-b border-app-line/15 dark:border-app-dk-sunken'}`}>
                  <span className="text-app-content">All Day</span>
                  <button
                    onClick={() => {
                      const newAllDay = !editingSchedule.allDay;
                      setEditingSchedule({
                        ...editingSchedule, allDay: newAllDay,
                        startHour: newAllDay ? 0 : 9, startMinute: 0, startPeriod: newAllDay ? 'AM' : 'PM',
                        endHour: newAllDay ? 12 : 7, endMinute: 0, endPeriod: newAllDay ? 'PM' : 'AM',
                      });
                    }}
                    className={`w-14 h-8 rounded-full transition-colors relative ${editingSchedule.allDay ? '' : 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track'}`}
                    style={editingSchedule.allDay ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                  >
                    <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${editingSchedule.allDay ? 'right-1' : 'left-1 toggle-off-thumb'}`} />
                  </button>
                </div>

                {/* Start time */}
                {!editingSchedule.allDay && (
                  <button
                    onClick={() => setShowScheduleStartPicker(true)}
                    className="w-full flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken"
                  >
                    <span className="text-app-content">Start Time</span>
                    <div className="flex items-center gap-3">
                      <span className="text-app-content-faint">{fmt(editingSchedule.startHour, editingSchedule.startMinute, editingSchedule.startPeriod)}</span>
                      <ChevronRight className="w-10 h-10 text-app-content" />
                    </div>
                  </button>
                )}

                {/* End time */}
                {!editingSchedule.allDay && (
                  <button
                    onClick={() => setShowScheduleEndPicker(true)}
                    className={`w-full flex items-center justify-between py-4 ${isSamiHavenPaired ? '' : 'border-b border-app-line/15 dark:border-app-dk-sunken'}`}
                  >
                    <span className="text-app-content">End Time</span>
                    <div className="flex items-center gap-3">
                      <span className="text-app-content-faint">{fmt(editingSchedule.endHour, editingSchedule.endMinute, editingSchedule.endPeriod)}</span>
                      <ChevronRight className="w-10 h-10 text-app-content" />
                    </div>
                  </button>
                )}

                {/* Day selector (not shown for Sami Haven) */}
                {!isSamiHavenPaired && (
                <div className="py-4">
                  <span className="text-app-content text-base block mb-3">Days</span>
                  <div className="flex gap-1">
                    {dayLabels.map((day, i) => (
                      <button
                        key={day}
                        onClick={() => {
                          const newVal = !editingSchedule.days[i];
                          setDay(i, newVal);
                          if (newVal && !editingSchedule.enabled) {
                            setEditingSchedule(prev => prev ? { ...prev, enabled: true, days: [...prev.days].map((d, idx) => idx === i ? true : d) as Schedule['days'] } : prev);
                          }
                        }}
                        className={`flex-1 py-2 rounded text-base font-medium transition-colors ${editingSchedule.days[i] ? 'text-white dark:text-app-on-navy' : 'bg-app-content/10 dark:bg-app-dk-border-strong text-app-content hover:bg-app-muted'}`}
                        style={editingSchedule.days[i] ? { backgroundColor: 'var(--app-slider-accent)' } : {}}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                )}
              </div>
            </div>

            {/* Start Time Picker */}
            {showScheduleStartPicker && (
              <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
                <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
                  <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">Start Time</div>
                  <div className="flex items-center justify-center gap-4 py-8 px-8">
                    {/* Hour */}
                    <div className="flex flex-col items-center">
                      {[-2,-1].map(o => { const h = editingSchedule.startHour + o; const d = h <= 0 ? h + 12 : h; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, startHour: d})} className="text-app-content-faint text-xl py-1 w-20 text-center">{d}</button>; })}
                      <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">{editingSchedule.startHour === 0 ? 12 : editingSchedule.startHour}</div>
                      {[1,2].map(o => { const h = editingSchedule.startHour + o; const d = h > 12 ? h - 12 : h; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, startHour: d})} className="text-app-content-faint text-xl py-1 w-20 text-center">{d}</button>; })}
                    </div>
                    <div className="text-app-content text-4xl font-semibold">:</div>
                    {/* Minute */}
                    <div className="flex flex-col items-center">
                      {[-2,-1].map(o => { const m = (editingSchedule.startMinute + o * minuteStep + 120) % 60; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, startMinute: m})} className="text-app-content-faint text-xl py-1 w-20 text-center">{m.toString().padStart(2,'0')}</button>; })}
                      <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">{editingSchedule.startMinute.toString().padStart(2,'0')}</div>
                      {[1,2].map(o => { const m = (editingSchedule.startMinute + o * minuteStep) % 60; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, startMinute: m})} className="text-app-content-faint text-xl py-1 w-20 text-center">{m.toString().padStart(2,'0')}</button>; })}
                    </div>
                    {/* AM/PM */}
                    <div className="flex flex-col items-center gap-3 ml-4">
                      {(['AM','PM'] as const).map(p => (
                        <button key={p} onClick={() => setEditingSchedule({...editingSchedule, startPeriod: p})}
                          className={`px-5 py-3 rounded-lg text-lg font-semibold transition-colors ${editingSchedule.startPeriod === p ? 'text-white dark:text-app-on-navy' : 'bg-app-sunken text-app-content-faint border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong'}`}
                          style={editingSchedule.startPeriod === p ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                        >{p}</button>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
                    <button onClick={() => setShowScheduleStartPicker(false)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Done</button>
                  </div>
                </div>
              </div>
            )}

            {/* End Time Picker */}
            {showScheduleEndPicker && (
              <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
                <div className="bg-app-card rounded-lg w-[500px] overflow-hidden">
                  <div className="text-app-content text-xl font-semibold text-center py-4 border-b border-app-line/15 dark:border-app-dk-sunken">End Time</div>
                  <div className="flex items-center justify-center gap-4 py-8 px-8">
                    {/* Hour */}
                    <div className="flex flex-col items-center">
                      {[-2,-1].map(o => { const h = editingSchedule.endHour + o; const d = h <= 0 ? h + 12 : h; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, endHour: d})} className="text-app-content-faint text-xl py-1 w-20 text-center">{d}</button>; })}
                      <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">{editingSchedule.endHour === 0 ? 12 : editingSchedule.endHour}</div>
                      {[1,2].map(o => { const h = editingSchedule.endHour + o; const d = h > 12 ? h - 12 : h; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, endHour: d})} className="text-gray-700 text-xl py-1 w-20 text-center">{d}</button>; })}
                    </div>
                    <div className="text-app-content text-4xl font-semibold">:</div>
                    {/* Minute */}
                    <div className="flex flex-col items-center">
                      {[-2,-1].map(o => { const m = (editingSchedule.endMinute + o * minuteStep + 120) % 60; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, endMinute: m})} className="text-app-content-faint text-xl py-1 w-20 text-center">{m.toString().padStart(2,'0')}</button>; })}
                      <div className="text-app-content text-4xl font-semibold py-2 w-20 text-center">{editingSchedule.endMinute.toString().padStart(2,'0')}</div>
                      {[1,2].map(o => { const m = (editingSchedule.endMinute + o * minuteStep) % 60; return <button key={o} onClick={() => setEditingSchedule({...editingSchedule, endMinute: m})} className="text-app-content-faint text-xl py-1 w-20 text-center">{m.toString().padStart(2,'0')}</button>; })}
                    </div>
                    {/* AM/PM */}
                    <div className="flex flex-col items-center gap-3 ml-4">
                      {(['AM','PM'] as const).map(p => (
                        <button key={p} onClick={() => setEditingSchedule({...editingSchedule, endPeriod: p})}
                          className={`px-5 py-3 rounded-lg text-lg font-semibold transition-colors ${editingSchedule.endPeriod === p ? 'text-white dark:text-app-on-navy' : 'bg-app-sunken text-app-content-faint border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong'}`}
                          style={editingSchedule.endPeriod === p ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
                        >{p}</button>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
                    <button onClick={() => setShowScheduleEndPicker(false)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Done</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Internet Viewing Screen */}
      {showIVScreen && (
        <div className="absolute inset-0 bg-app-surface z-50 flex flex-col" style={{ animation: 'slideInRight 0.3s ease-out forwards' }}>
          {/* Top Navigation Bar — matches Camera Settings header */}
          <div className="bg-app-surface py-4 flex items-center justify-between flex-shrink-0">
            <button
              onClick={() => setShowIVScreen(false)}
              className="ml-6 flex items-center gap-2 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Camera Settings</span>
            </button>
            <span className="text-app-content text-lg font-medium">Internet Viewing</span>
            <div className="mr-6 w-[150px]" />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6" style={{ backgroundColor: SETTINGS_BG_COLOR }}>
            {/* Instructional text */}
            <p className="text-app-content-faint text-base leading-relaxed py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              When enabled you can connect to the camera with the Sami app over the internet. For security be sure you have set up a good camera password. We recommend a mix of upper and lower case, numbers, and symbols.
            </p>

            {/* Enable Internet Access toggle */}
            <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              <span className="text-app-content text-base">Enable Internet Access</span>
              <button
                onClick={handleIVToggle}
                disabled={ivToggleBusy}
                className={`w-14 h-8 rounded-full transition-colors relative ${ivToggleBusy ? 'opacity-50 cursor-not-allowed' : ''} ${!internetViewingEnabled ? 'bg-[#8089B3] dark:bg-app-dk-faint toggle-off-track' : ''}`}
                style={internetViewingEnabled ? { backgroundColor: SETTINGS_ACCENT_COLOR } : {}}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-app-on-navy rounded-full transition-transform ${internetViewingEnabled ? 'right-1' : 'left-1 toggle-off-thumb'}`} />
              </button>
            </div>

            {internetViewingEnabled && (
              <>
                {/* Status row */}
                <div
                  className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken cursor-pointer"
                  onClick={() => {
                    if (ivStatus === 'Router uPnP Disabled') {
                      const next = ivEnableAttempt + 1;
                      setIvEnableAttempt(next);
                      ivRunEnable(next, ivRouterMode);
                    } else {
                      ivCheckStatusManual(ivRouterMode);
                    }
                  }}
                >
                  <span className="text-app-content text-base">Status - touch to check again</span>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-medium" style={{
                      color: ivStatus === 'Online' ? 'var(--app-quiet-text)'
                        : ivStatus === 'Checking...' ? 'var(--app-amber)'
                        : ivStatus === '---' ? '#888'
                        : 'var(--app-alert)'
                    }}>{ivStatus}</span>
                    <RefreshCw className="w-4 h-4 text-app-content-faint" />
                  </div>
                </div>

                {/* Configure Router */}
                <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <span className="text-app-content text-base">Configure Router</span>
                  <div className="flex rounded-lg overflow-hidden border border-app-line/20 dark:border-app-dk-border-strong">
                    {(['automatic', 'manual'] as const).map(m => (
                      <button
                        key={m}
                        onClick={() => {
                          setIvRouterMode(m);
                          if (m === 'automatic') {
                            setIvPortNumber(''); // clear port field when switching to Automatic
                            if (internetViewingEnabled) {
                              const next = ivEnableAttempt + 1;
                              setIvEnableAttempt(next);
                              ivRunEnable(next, 'automatic');
                            }
                          }
                        }}
                        className="px-4 py-2 text-base font-medium transition-colors"
                        style={ivRouterMode === m ? { backgroundColor: SETTINGS_ACCENT_COLOR, color: 'var(--app-on-navy, #ffffff)' } : { backgroundColor: '#1a1a1a', color: '#888' }}
                      >
                        {m === 'automatic' ? 'Automatic' : 'Manual'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Port Number (Manual only) */}
                {ivRouterMode === 'manual' && (
                  <div className="py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-app-content text-base">Port Number</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        placeholder="e.g. 8080"
                        value={ivPortNumber}
                        onFocus={() => setIvPortEditing(true)}
                        onChange={e => setIvPortNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 5))}
                        className="flex-1 px-4 py-3 rounded-lg bg-app-surface text-app-content border border-app-line/20 dark:border-app-dk-border-strong focus:border-app-blue-accent focus:outline-none text-base"
                      />
                      {ivPortEditing && (
                        <>
                          <button
                            onClick={() => { setIvPortNumber(ivSavedPortNumber); setIvPortEditing(false); }}
                            className="px-4 py-2 rounded-lg text-base text-app-content-soft bg-app-sunken hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
                          >Cancel</button>
                          <button
                            onClick={() => {
                              setIvPortEditing(false);
                              const num = Number(ivPortNumber);
                              if (!ivPortNumber || num < 2 || num > 65535) {
                                setIvPortNumber(ivSavedPortNumber);
                                ivCheckStatusManual(ivRouterMode);
                              } else {
                                setIvSavedPortNumber(ivPortNumber);
                                const next = ivEnableAttempt + 1;
                                setIvEnableAttempt(next);
                                ivRunEnable(next, 'manual');
                              }
                            }}
                            className="px-4 py-2 rounded-lg text-base text-white dark:text-app-on-navy hover:opacity-90 transition-colors"
                            style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
                          >Done</button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Progress overlay — matches Preparing Video popup style */}
          {ivProgress && (
            <div className="absolute inset-0 bg-black/70 z-10 flex items-center justify-center">
              <div className="bg-app-card rounded-lg w-[480px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
                <div className="px-8 pt-6 pb-2">
                  <h2 className="text-app-content text-xl font-semibold text-center">
                    {ivProgress === 'configuring-port' && (ivRouterMode === 'automatic' ? 'Opening Port...' : 'Configuring Port...')}
                    {ivProgress === 'connecting' && 'Connecting...'}
                    {ivProgress === 'disabling' && 'Disabling Internet...'}
                  </h2>
                </div>
                <div className="px-8 py-6 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 bg-app-card rounded-full flex items-center justify-center border-2 border-app-quiet">
                    <RefreshCw className="w-12 h-12 text-app-quiet animate-spin" />
                  </div>
                  <p className="text-app-content-soft text-base text-center leading-snug">
                    {ivProgress === 'configuring-port' && (ivRouterMode === 'automatic' ? 'Opening a port for the camera through your router to the internet...' : 'Configuring port...')}
                    {ivProgress === 'connecting' && 'Connecting your camera to the internet...'}
                    {ivProgress === 'disabling' && 'Please wait...'}
                  </p>
                </div>
                {(ivProgress === 'connecting' || (ivProgress === 'configuring-port' && ivRouterMode === 'automatic')) && (
                  <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
                    <button
                      onClick={() => { setIvProgress(null); setIvToggleBusy(false); setInternetViewingEnabled(false); }}
                      className="w-full text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                      style={{ color: SETTINGS_ACCENT_COLOR }}
                    >Cancel</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* IV Popups */}
          {ivPopup === 'no-internet' && (
            <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center">
              <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
                <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">No Internet Connection</h2></div>
                <div className="px-8 py-5"><p className="text-app-content-soft text-base leading-relaxed text-center">Your camera must be connected to a network with access to the internet to enable this.</p></div>
                <div className="border-t border-app-line/15 dark:border-app-dk-sunken"><button onClick={() => setIvPopup(null)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button></div>
              </div>
            </div>
          )}
          {ivPopup === 'upnp-failed' && (
            <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center">
              <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
                <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">UPnP Failed</h2></div>
                <div className="px-8 py-5"><p className="text-app-content-soft text-base leading-relaxed text-center">Your router did not accept the UPnP port setting. Enable UPnP on your router and try again or manually configure the port.</p></div>
                <div className="border-t border-app-line/15 dark:border-app-dk-sunken"><button onClick={() => setIvPopup(null)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button></div>
              </div>
            </div>
          )}
          {ivPopup === 'manual-port-error' && (
            <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center">
              <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
                <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">Port Configuration Failed</h2></div>
                <div className="px-8 py-5"><p className="text-app-content-soft text-base leading-relaxed text-center">Couldn&apos;t configure the manual port. Please try again.</p></div>
                <div className="border-t border-app-line/15 dark:border-app-dk-sunken"><button onClick={() => setIvPopup(null)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button></div>
              </div>
            </div>
          )}
          {ivPopup === 'warn-disable' && (
            <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center">
              <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
                <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">Warning</h2></div>
                <div className="px-8 py-5"><p className="text-app-content-soft text-base leading-relaxed text-center">You are connected via the Internet now. If you disable this you will be disconnected and will not be able to reconnect until you connect via local Wi-Fi.</p></div>
                <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
                  <button onClick={() => setIvPopup(null)} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken" style={{ color: SETTINGS_ACCENT_COLOR }}>Cancel</button>
                  <button onClick={ivConfirmDisable} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: 'var(--app-alert)' }}>Disable</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* IP Address Editor */}
      {showIpEditor && (
        <div className="absolute inset-0 bg-app-surface z-50 flex flex-col" style={{ animation: 'slideInRight 0.3s ease-out forwards' }}>
          {/* Top Navigation Bar — matches Internet Viewing / Camera Settings header */}
          <div className="bg-app-surface py-4 flex items-center justify-between flex-shrink-0">
            <button
              onClick={() => setShowIpEditor(false)}
              className="ml-6 flex items-center gap-2 px-4 py-2 bg-app-navy dark:bg-app-sunken hover:bg-app-navy-700 dark:hover:bg-app-dk-border-strong rounded-lg text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Camera Settings</span>
            </button>
            <span className="text-app-content text-lg font-medium">IP Address</span>
            <button
              onClick={handleIpSave}
              className="mr-6 px-4 py-2 rounded-lg text-base font-semibold text-white dark:text-app-on-navy hover:opacity-90 transition-colors"
              style={{ backgroundColor: SETTINGS_ACCENT_COLOR }}
            >
              Save
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6" style={{ backgroundColor: SETTINGS_BG_COLOR }}>
            {/* Mode toggle */}
            <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
              <span className="text-app-content text-base">Mode</span>
              <div className="flex rounded-lg overflow-hidden border border-app-line/20 dark:border-app-dk-border-strong">
                {(['automatic', 'manual'] as IpMode[]).map(m => (
                  <button
                    key={m}
                    onClick={() => { setIpEditorMode(m); setIpErrors({}); }}
                    className="px-4 py-2 text-base font-medium transition-colors"
                    style={ipEditorMode === m ? { backgroundColor: SETTINGS_ACCENT_COLOR, color: 'var(--app-on-navy, #ffffff)' } : { backgroundColor: '#1a1a1a', color: '#888' }}
                  >
                    {m === 'automatic' ? 'Automatic' : 'Manual'}
                  </button>
                ))}
              </div>
            </div>

            {ipEditorMode === 'manual' && (() => {
              const ipField = (label: string, key: 'ip' | 'subnet' | 'gateway' | 'dns1' | 'dns2', placeholder: string) => (
                <div key={key} className="py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-app-content text-base">{label}</span>
                  </div>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder={placeholder}
                    value={ipEditorConfig[key] as string}
                    onChange={e => {
                      const val = e.target.value.replace(/[^0-9.]/g, '');
                      setIpEditorConfig(c => ({ ...c, [key]: val }));
                      setIpErrors(er => ({ ...er, [key]: undefined }));
                    }}
                    className={`w-full px-4 py-3 rounded-lg bg-app-surface text-app-content border focus:outline-none text-base ${ipErrors[key] ? 'border-app-alert' : 'border-app-line/20 dark:border-app-dk-border-strong focus:border-app-blue-accent'}`}
                  />
                  {ipErrors[key] && <p className="text-base mt-1" style={{ color: 'var(--app-alert)' }}>{ipErrors[key]}</p>}
                </div>
              );
              return (
                <>
                  {ipField('IP Address', 'ip', '192.168.0.100')}
                  {ipField('Subnet Mask', 'subnet', '255.255.255.0')}
                  {ipField('Router', 'gateway', '192.168.0.1')}

                  {/* Configure DNS */}
                  <div className="flex items-center justify-between py-4 border-b border-app-line/15 dark:border-app-dk-sunken">
                    <span className="text-app-content text-base">Configure DNS</span>
                    <div className="flex rounded-lg overflow-hidden border border-app-line/20 dark:border-app-dk-border-strong">
                      {(['automatic', 'manual'] as const).map(p => (
                        <button
                          key={p}
                          onClick={() => setIpEditorConfig(c => ({ ...c, dnsProto: p }))}
                          className="px-4 py-2 text-base font-medium transition-colors"
                          style={ipEditorConfig.dnsProto === p ? { backgroundColor: SETTINGS_ACCENT_COLOR, color: 'var(--app-on-navy, #ffffff)' } : { backgroundColor: '#1a1a1a', color: '#888' }}
                        >
                          {p === 'automatic' ? 'Automatic' : 'Manual'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {ipEditorConfig.dnsProto === 'manual' && (
                    <>
                      {ipField('DNS 1', 'dns1', '8.8.8.8')}
                      {ipField('DNS 2', 'dns2', '8.8.4.4')}
                    </>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* IP Address — Warning popup before save */}
      {showIpWarning && (
        <div className="absolute inset-0 bg-black/70 z-[60] flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">Warning</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">Make sure your settings are correct. If not the camera may not reconnect and need to be reset.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button onClick={() => setShowIpWarning(false)} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken" style={{ color: SETTINGS_ACCENT_COLOR }}>Cancel</button>
              <button onClick={commitIpSave} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: 'var(--app-alert)' }}>Make Change</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Factory Reset ─────────────────────────────────────────── */}

      {factoryResetPopup === 'confirm' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">Warning: This will completely reset your Sami camera to factory defaults including erasing all recordings on the SD card. This cannot be undone. It WILL NOT affect the recordings already saved to your device.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button onClick={() => setFactoryResetPopup(null)} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken" style={{ color: SETTINGS_ACCENT_COLOR }}>Cancel</button>
              <button onClick={startFactoryReset} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: 'var(--app-alert)' }}>Factory Reset</button>
            </div>
          </div>
        </div>
      )}

      {factoryResetProgress && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[480px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">
                {factoryResetProgress === 'formatting' ? 'Formatting...' : 'Resetting...'}
              </h2>
            </div>
            <div className="px-8 py-6 flex justify-center">
              <div className="w-24 h-24 bg-app-card rounded-full flex items-center justify-center border-2 border-app-quiet">
                <RefreshCw className="w-12 h-12 text-app-quiet animate-spin" />
              </div>
            </div>
          </div>
        </div>
      )}

      {factoryResetPopup === 'done' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">The camera has been reset and is restarting. You can un-plug it now or wait for it to finish restarting and re-add it.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button onClick={completeFactoryReset} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button>
            </div>
          </div>
        </div>
      )}

      {/* ── end Factory Reset ──────────────────────────────────────── */}

      {/* ── Restart Camera ────────────────────────────────────────── */}

      {rebootPopup === 'confirm' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">This will restart your Sami camera. No settings will be affected.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button onClick={() => setRebootPopup(null)} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken" style={{ color: SETTINGS_ACCENT_COLOR }}>Cancel</button>
              <button onClick={startReboot} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: 'var(--app-alert)' }}>Reboot</button>
            </div>
          </div>
        </div>
      )}

      {rebooting && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[480px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">Rebooting...</h2>
            </div>
            <div className="px-8 py-6 flex flex-col items-center">
              <div className="w-24 h-24 bg-app-card rounded-full flex items-center justify-center border-2 border-app-quiet">
                <RefreshCw className="w-12 h-12 text-app-quiet animate-spin" />
              </div>
            </div>
          </div>
        </div>
      )}

      {rebootPopup === 'done' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">The camera has been rebooted and is restarting.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={() => { setRebootPopup(null); setShowCameraSettings(false); }}
                className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >Ok</button>
            </div>
          </div>
        </div>
      )}

      {/* ── end Restart Camera ─────────────────────────────────────── */}

      {/* ── SD Card ───────────────────────────────────────────────── */}

      {/* SD Card — Confirm Format */}
      {sdPopup === 'confirm-format' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">Warning: this will reformat and erase the SD card on your camera. This cannot be undone. It WILL NOT affect the recordings already saved to your device.</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button onClick={() => setSdPopup(null)} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken" style={{ color: SETTINGS_ACCENT_COLOR }}>Cancel</button>
              <button onClick={startFormat} className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold" style={{ color: 'var(--app-alert)' }}>Format SD</button>
            </div>
          </div>
        </div>
      )}

      {/* SD Card — Formatting progress (Preparing Video style) */}
      {sdFormatting && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[480px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">Formatting...</h2>
            </div>
            <div className="px-8 py-6 flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-app-card rounded-full flex items-center justify-center border-2 border-app-quiet">
                <RefreshCw className="w-12 h-12 text-app-quiet animate-spin" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SD Card — Format failed */}
      {sdPopup === 'format-failed' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">Format failed!</h2></div>
            <div className="px-8 py-5"><p className="text-app-content-soft text-base leading-relaxed text-center">The microSD card is either missing or bad.</p></div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken"><button onClick={() => setSdPopup(null)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button></div>
          </div>
        </div>
      )}

      {/* SD Card — Format complete */}
      {sdPopup === 'format-complete' && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2"><h2 className="text-app-content text-xl font-semibold text-center">Format complete!</h2></div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken mt-4"><button onClick={() => setSdPopup(null)} className="w-full text-lg py-4 hover:bg-app-sunken transition-colors font-semibold" style={{ color: SETTINGS_ACCENT_COLOR }}>Ok</button></div>
          </div>
        </div>
      )}

      {/* ── end SD Card ────────────────────────────────────────────── */}

      {/* Record Threshold Error Popup */}
      {recordThresholdError && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">Save Failed</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">
                Couldn&apos;t save Record Threshold. Please check your connection and try again.
              </p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button
                onClick={() => setRecordThresholdError(false)}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pre-Record / Post-Record Save Failed Popup (Sami Haven) — same as Record Threshold */}
      {recordSaveError && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">Save Failed</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">
                Couldn&apos;t save {recordSaveError}. Please check your connection and try again.
              </p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button
                onClick={() => setRecordSaveError(null)}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pre-Record / Post-Record Info Popup (Sami Haven, first change per session) */}
      {recordInfoPopup && (() => {
        const isPre = recordInfoPopup.which === 'Pre-Record';
        const recommended = isPre ? 5 : 10;
        return (
          <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
            <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
              <div className="px-8 pt-6 pb-2">
                <h2 className="text-app-content text-xl font-semibold text-center">{recordInfoPopup.which}</h2>
              </div>
              <div className="px-8 py-5">
                <p className="text-app-content-soft text-base leading-relaxed text-center">
                  {isPre
                    ? 'Seconds of video saved before motion is detected.'
                    : 'Seconds the camera keeps recording after motion is detected. A higher value creates longer recordings.'}
                </p>
                {recordInfoPopup.value !== recommended && (
                  <p className="text-app-content-soft text-base leading-relaxed text-center mt-3">
                    Changed from recommended ({recommended} sec).
                  </p>
                )}
              </div>
              <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
                <button
                  onClick={() => setRecordInfoPopup(null)}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Record Mode Popup */}
      {rmPopup && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">{rmPopup.title}</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">{rmPopup.message}</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              {rmPopup.hasCancel && (
                <button
                  onClick={() => setRmPopup(null)}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  Cancel
                </button>
              )}
              <button
                onClick={() => { setRecordMode(rmPopup.mode); setRmPopup(null); }}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Night Vision Mode Popup */}
      {nvPopup && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">{nvPopup.title}</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">{nvPopup.message}</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              {nvPopup.hasCancel && (
                <button
                  onClick={() => setNvPopup(null)}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  Cancel
                </button>
              )}
              <button
                onClick={() => {
                  const mode = nvPopup.mode;
                  setNightVisionMode(mode);
                  // Auto-update IR Illuminator Mode
                  setIrIlluminatorMode(mode === 'Off' ? 'Off' : 'Auto');
                  setNvPopup(null);
                }}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IR Illuminator Mode Popup */}
      {irPopup && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="px-8 pt-6 pb-2">
              <h2 className="text-app-content text-xl font-semibold text-center">{irPopup.title}</h2>
            </div>
            <div className="px-8 py-5">
              <p className="text-app-content-soft text-base leading-relaxed text-center">{irPopup.message}</p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              {irPopup.hasCancel && (
                <button
                  onClick={() => setIrPopup(null)}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  Cancel
                </button>
              )}
              <button
                onClick={() => {
                  setIrIlluminatorMode(irPopup.mode);
                  setIrPopup(null);
                }}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shared Camera Wi-Fi picker (select -> password -> warning -> connecting -> success) */}
      <CameraWifiPicker
        open={showCameraWifiPicker}
        currentNetwork={SETTINGS_DEVICE_NETWORK}
        isWired={cameraSignal === 'Wired'}
        accentColor={SETTINGS_ACCENT_COLOR}
        onCancel={() => setShowCameraWifiPicker(false)}
        onComplete={(ssid) => { setCameraWifiNetwork(ssid); setShowCameraWifiPicker(false); }}
      />

      {/* Edit Camera Password Modal */}
      {showEditPasswordModal && (() => {
        const validation = validateCameraPassword(editedPassword);
        const passwordsMatch = editedPassword === editedConfirmPassword && editedConfirmPassword.length > 0;
        const canSave = validation.isValid && passwordsMatch;

        const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const val = e.target.value;
          setEditedPassword(val);
          if (val.length > 0) {
            const v = validateCameraPassword(val);
            if (!v.isValid) { setEditPasswordError(v.message); return; }
          }
          if (editedConfirmPassword.length > 0 && val !== editedConfirmPassword) {
            setEditPasswordError('Passwords do not match');
          } else {
            setEditPasswordError('');
          }
        };

        const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const val = e.target.value;
          setEditedConfirmPassword(val);
          if (val.length > 0 && editedPassword !== val) {
            setEditPasswordError('Passwords do not match');
          } else {
            setEditPasswordError('');
          }
        };

        return (
          <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
            <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
              {/* Icon + title */}
              <div className="flex flex-col items-center pt-8 pb-2 px-8">
                <div className="w-16 h-16 bg-app-surface rounded-2xl flex items-center justify-center mb-4 border-2 border-app-amber">
                  <Lock className="w-8 h-8 text-app-amber" />
                </div>
                <h2 className="text-app-content text-xl font-semibold text-center mb-2">Edit Camera Password</h2>
                <p className="text-app-content-faint text-base text-center">Password must contain a capital letter, at least 4 letters and 2 numbers</p>
              </div>

              {/* Fields */}
              <div className="px-8 py-5 space-y-4">
                <div>
                  <label className="block text-base mb-2 text-app-content-faint text-left">
                    Password: <span className="text-sm text-app-alert">(required)</span>
                  </label>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editedPassword}
                      onChange={handleNewPasswordChange}
                      autoFocus
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none bg-app-surface text-app-content placeholder-gray-500 ${editPasswordError ? 'border-app-alert focus:border-app-alert' : 'border-app-amber/30 focus:border-app-amber'}`}
                      placeholder="New password"
                    />
                    <input
                      type="text"
                      value={editedConfirmPassword}
                      onChange={handleConfirmPasswordChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none bg-app-surface text-app-content placeholder-gray-500 ${editPasswordError ? 'border-app-alert focus:border-app-alert' : 'border-app-amber/30 focus:border-app-amber'}`}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-base mb-2 text-app-content-faint text-left">
                    Password Hint: <span className="text-sm text-app-content-faint">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={editedPasswordHint}
                    onChange={(e) => setEditedPasswordHint(e.target.value.slice(0, 30))}
                    maxLength={30}
                    className="w-full px-4 py-3 border border-app-amber/30 rounded-xl focus:outline-none focus:border-app-amber bg-app-surface text-app-content placeholder-gray-500"
                    placeholder="Password hint (e.g., my first pet's name)"
                  />
                  <p className="text-sm text-app-content-faint mt-1 text-left">This will help you remember your password ({editedPasswordHint.length}/30)</p>
                </div>
                {editPasswordError && (
                  <p className="text-base text-app-alert">{editPasswordError}</p>
                )}
              </div>

              {/* Buttons */}
              <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
                <button
                  onClick={() => setShowEditPasswordModal(false)}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  Cancel
                </button>
                <button
                  disabled={!canSave}
                  onClick={() => {
                    setSavedCameraPassword(editedPassword);
                    setSavedCameraPasswordHint(editedPasswordHint);
                    setShowEditPasswordModal(false);
                  }}
                  className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ color: SETTINGS_ACCENT_COLOR }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Camera Password Popup (single field) — reached from the Bad Password
          popup's "Enter Password" button. Same design as the onboarding
          Enter Password screen (Camera Password / Enter camera password /
          Forgot password?), since here the app just needs the corrected
          password, not a brand-new one with confirmation + hint. */}
      {showCameraPasswordPopup && (
        <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-app-card rounded-lg w-[520px] overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="flex flex-col items-center pt-8 pb-2 px-8">
              <div className="w-16 h-16 bg-app-surface rounded-2xl flex items-center justify-center mb-4 border-2 border-app-amber">
                <Lock className="w-8 h-8 text-app-amber" />
              </div>
              <h2 className="text-app-content text-xl font-semibold text-center mb-2">Camera Password</h2>
              <p className="text-app-content-faint text-base text-center">Enter camera password</p>
            </div>

            <div className="px-8 py-5">
              <input
                type="text"
                value={cameraPasswordInput}
                onChange={(e) => setCameraPasswordInput(e.target.value)}
                autoFocus
                className="w-full px-4 py-3 border rounded-xl focus:outline-none bg-app-surface text-app-content placeholder-gray-500 border-app-amber/30 focus:border-app-amber"
                placeholder="Enter password"
              />
              <button
                onClick={() => setShowCameraPasswordForgot(true)}
                className="mt-2 text-base underline w-full text-center"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Forgot password?
              </button>
            </div>

            <div className="border-t border-app-line/15 dark:border-app-dk-sunken flex">
              <button
                onClick={() => setShowCameraPasswordPopup(false)}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold border-r border-app-line/15 dark:border-app-dk-sunken"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Cancel
              </button>
              <button
                disabled={cameraPasswordInput.length < 2}
                onClick={() => {
                  setSavedCameraPassword(cameraPasswordInput);
                  setShowCameraPasswordPopup(false);
                  setCameraStatus('Online');
                }}
                className="flex-1 text-lg py-4 hover:bg-app-sunken transition-colors text-center font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ color: SETTINGS_ACCENT_COLOR }}
              >
                Continue
              </button>
            </div>

            {/* Forgot Password Dialog */}
            {showCameraPasswordForgot && (
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 px-6">
                <div className="bg-app-card rounded-2xl p-6 max-w-md w-full border-2 border-app-amber/30">
                  <h2 className="text-xl font-semibold text-app-content mb-4 text-center">Forgot Password</h2>

                  {savedCameraPasswordHint && (
                    <div className="mb-4">
                      <label className="block text-base mb-2 text-app-content-faint text-left">Password Hint:</label>
                      <div className="bg-app-sunken rounded-lg p-4">
                        <p className="text-app-content text-lg text-center">{savedCameraPasswordHint}</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-app-quiet/10 border border-app-quiet/30 rounded-lg p-4 mb-6">
                    <p className="text-base text-app-quiet-text text-center">
                      💡 If you're connected to this camera on another device, you can check the Camera Password in Camera Settings on that device.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => setShowCameraPasswordForgot(false)}
                      className="w-full bg-app-navy text-white dark:text-app-on-navy py-3 rounded-xl hover:bg-app-navy-700 transition-colors"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={() => window.open('https://support.samialert.com/hc/en-us/requests/new', '_blank')}
                      className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
                    >
                      Contact Customer Service
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
