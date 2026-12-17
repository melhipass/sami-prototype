import { useState, useEffect, useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import { WelcomeScreen } from './WelcomeScreen';
import { LocationExplainer } from './LocationExplainer';
import { DisclaimerScreen } from './DisclaimerScreen';
import { SetupGuide } from './SetupGuide';
import { CameraSelection } from './CameraSelection';
import { ScanQR } from './ScanQR';
import { NetworkCheck } from './NetworkCheck';
import { CameraIdentified } from './CameraIdentified';
import { PowerConnection } from './PowerConnection';
import { CreatePassword } from './CreatePassword';
import { PasswordManagement } from './PasswordManagement';
import { ConnectivityTest } from './ConnectivityTest';
import { WiFiSelection } from './WiFiSelection';
import { NetworkPassword } from './NetworkPassword';
import { WifiTestingScreen } from './WifiTestingScreen';
import { OnboardingStepper } from './OnboardingStepper';
import { CameraConnected } from './CameraConnected';
import { CameraWifiPicker } from '@/app/components/CameraWifiPicker';

interface OnboardingFlowProps {
  // Reports which camera was paired (SAMi-3 unless Sami Haven was chosen in Camera Selection).
  onComplete: (cameraModel: 'sami3' | 'samicam') => void;
  onSkip?: () => void;
  onCancel?: () => void;
  initialStep?: number;
  skipPermissions?: boolean;
  platform?: 'ios' | 'android';
  currentWifi?: string;
  savedPasswordHint?: string;
  onPasswordHintSaved?: (hint: string) => void;
  onPasswordSaved?: (password: string) => void;
  enableSentData: boolean;
  setEnableSentData: (v: boolean) => void;
  // Prototype switch: false = flow without Sami Haven (no Camera Selection, SAMi-3 assumed).
  includeSamiHaven: boolean;
}

interface CameraDevice {
  id: string;
  name: string;
  status: string;
  isNewCamera: boolean;
  hasHint?: boolean;
  onSamiNetwork?: boolean;
}

export function OnboardingFlow({ onComplete, onSkip, onCancel, initialStep = 0, skipPermissions = false, platform = 'ios', currentWifi, savedPasswordHint = '', onPasswordHintSaved, onPasswordSaved, enableSentData, setEnableSentData, includeSamiHaven }: OnboardingFlowProps) {
  const isAndroid = platform === 'android';
  const [step, setStep] = useState<number>(initialStep);
  // Which camera the user is pairing. Chosen on the Camera Selection screen (step 18);
  // starts null each time the flow mounts, so it resets whenever onboarding starts.
  const [cameraModel, setCameraModel] = useState<'sami3' | 'samicam' | null>(null);
  // Sami Cam QR step demo counters (reset to 0 on every flow mount): the first scan and
  // the first manual-code submit fail, the second succeeds.
  const [qrScanAttempt, setQrScanAttempt] = useState(0);
  const [manualCodeAttempt, setManualCodeAttempt] = useState(0);
  // Sami Cam: show the "No Wi-Fi Connection Found" error once before the Wi-Fi selection.
  const [noWifiShown, setNoWifiShown] = useState(0);
  const [locationGranted, setLocationGranted] = useState(false);
  const [cameraFound, setCameraFound] = useState(false);
  const [cameraName, setCameraName] = useState('Sami Camera');
  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [isNewCamera, setIsNewCamera] = useState(true);
  const [password, setPassword] = useState('');
  const [createdPassword, setCreatedPassword] = useState('');
  const [passwordHint, setPasswordHint] = useState(savedPasswordHint);
  const [connectionType, setConnectionType] = useState<'hub' | 'wifi'>('hub');
  const [isFirstNetworkCheck, setIsFirstNetworkCheck] = useState(true);
  // Demo-only sequence: 0 = show "No Wi-Fi Connection Found", 1 = show "VPN Detected",
  // 2+ = run the real search (which will show "No Cameras Found" once, then succeed).
  const [networkCheckAttempt, setNetworkCheckAttempt] = useState(0);
  const [selectedWifi, setSelectedWifi] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiPasswordAttempt, setWifiPasswordAttempt] = useState(0);
  const [wifiShowErrorOnReturn, setWifiShowErrorOnReturn] = useState(false);
  const [cameraPasswordAttempt, setCameraPasswordAttempt] = useState(0);
  const [cameraShowErrorOnReturn, setCameraShowErrorOnReturn] = useState(false);
  // Whether the selected camera's device is on a Sami network (demo). Drives the
  // end-of-onboarding Wi-Fi prompt: only non-Sami networks are offered Wi-Fi setup.
  const [selectedCameraOnSami, setSelectedCameraOnSami] = useState(false);
  // End-of-onboarding Wi-Fi flow (iOS only): the "Camera connected" screen (step 17)
  // offers to open the shared Camera Wi-Fi picker popup on top of it.
  const [showOnboardingWifiPicker, setShowOnboardingWifiPicker] = useState(false);
  // Device's current network for the picker (starred/first). Sami camera => Sami-5G.
  const deviceCurrentNetwork = selectedCameraOnSami ? 'Sami-5G' : 'Home-WiFi-5G';
  // ConnectivityTest keeps firing onComplete after it finishes; since a non-Sami
  // success now keeps onboarding mounted (to show the Wi-Fi prompt) instead of
  // leaving immediately, guard so the success path is handled only once per test.
  const testCompletionHandled = useRef(false);

  const handleLearnMore = () => {
    // Open Sami website or info page
    window.open('https://samicam.com', '_blank');
  };

  const handleDisclaimerAccept = () => {
    if (includeSamiHaven) {
      setStep(18); // Camera Selection (choose which camera) comes right after Disclaimers
    } else if (isAndroid) {
      setStep(13); // Android: WiFi selection first
    } else {
      setStep(2); // iOS: Setup Guide
    }
  };

  // Continue from Camera Selection (enabled once any camera is selected).
  // SAMi-3 keeps its existing path (Setup Guide on iOS, Wi-Fi selection on Android).
  // Sami Cam goes to the Setup Guide (step 2) on BOTH platforms.
  const handleCameraSelectionContinue = () => {
    if (cameraModel === 'samicam') {
      setStep(2); // Sami Cam: Setup Guide on both iOS and Android
    } else if (cameraModel === 'sami3') {
      setStep(isAndroid ? 13 : 2); // Exactly what happened right after Disclaimers before
    }
  };

  const handleCameraSelectionBack = () => {
    if (skipPermissions && onCancel) {
      onCancel(); // Re-pairing from Settings: exit the flow
    } else {
      setStep(1); // Full onboarding: back to Disclaimers
    }
  };

  const handleSetupGuideContinue = () => {
    setStep(3); // Power Connection
  };

  const handleSetupGuideCancel = () => {
    if (!includeSamiHaven) {
      // Without Sami Haven: same destinations as before Camera Selection existed.
      if (skipPermissions && onCancel) {
        onCancel();
      } else if (isAndroid) {
        setStep(13); // Go back to WiFi selection
      } else {
        setStep(0); // Go back to welcome screen
      }
    } else if (cameraModel === 'samicam') {
      setStep(18); // Sami Cam: back to Camera Selection on both platforms
    } else if (!isAndroid) {
      setStep(18); // iOS: back to Camera Selection (full onboarding and Settings)
    } else if (skipPermissions && onCancel) {
      onCancel();
    } else {
      setStep(13); // Android: go back to WiFi selection
    }
  };

  const handleLightIsGreen = () => {
    if (isAndroid) {
      // Android has pre-configured permissions. Sami Cam goes to Scan QR; SAMi-3 searches.
      setStep(cameraModel === 'samicam' ? 20 : 7);
    } else {
      setStep(4); // Location Explainer (iOS shows Permissions in both onboarding and pairing)
    }
  };

  // Wi-Fi selection step for Sami Cam: iOS uses the shared picker popup (step 23),
  // Android uses the onboarding Wi-Fi screen (step 13).
  const samiCamWifiStep = isAndroid ? 13 : 23;

  // After a successful scan/code, show the demo sequence once per flow (step 26 "No Cameras
  // Found" -> step 24 "No Wi-Fi Connection Found" -> step 25 "VPN Detected"), then go
  // straight to the Wi-Fi selection on later successes.
  const handleScanSuccess = () => {
    // Sami Cam demo, shown once per flow. The error screens appear directly (no Searching
    // before them); Searching (step 7) appears once, after the errors, before the Wi-Fi.
    if (noWifiShown === 0) {
      setStep(26); // Camera Not Found (marked as shown by its "Scan Again" button)
    } else if (noWifiShown === 1) {
      setNoWifiShown(2);
      setStep(24); // No Wi-Fi Connection Found -> VPN Detected -> Searching -> Wi-Fi
    } else {
      setStep(7); // Searching -> Wi-Fi selection
    }
  };

  // Sami Cam: the Wi-Fi has been configured. Treat the camera as a new one (found by
  // Bluetooth, so no list applies) and go straight to Create Password.
  const handleSamiCamWifiConfigured = () => {
    setIsNewCamera(true);
    setSelectedCameraOnSami(false);
    setStep(9); // Create Password
  };

  // Sami Cam Scan QR demo: first scan (viewfinder or album) fails to the error screen,
  // subsequent scans succeed and continue toward the Wi-Fi selection.
  const handleQrScan = () => {
    if (qrScanAttempt === 0) {
      setQrScanAttempt(1);
      setStep(22); // Not a Sami Cam code (error)
    } else {
      handleScanSuccess();
    }
  };

  const handleLightIsNotGreen = () => {
    setStep(2); // Go back to Setup Guide
  };

  const handleLocationPermission = () => {
    // Simulate system permission request
    setTimeout(() => {
      setLocationGranted(true);
      setStep(6); // Move to Local Network Permission
    }, 500);
  };

  const handleLocalNetworkPermission = () => {
    // Simulate system permission request
    setTimeout(() => {
      // Sami Cam goes to Scan QR after permissions; SAMi-3 goes straight to the search.
      setStep(cameraModel === 'samicam' ? 20 : 7);
    }, 500);
  };

  const handleManualCodeSubmit = () => {
    // Demo: the first submit fails (error shown by the screen), the second succeeds.
    if (manualCodeAttempt === 0) {
      setManualCodeAttempt(1);
    } else {
      handleScanSuccess();
    }
  };

  const handleCameraPermission = () => {
    // Simulate the camera permission being granted, then continue to the Bluetooth
    // permission popup (27).
    setTimeout(() => {
      setStep(27);
    }, 500);
  };

  const handleNetworkCheckComplete = (found: boolean, name: string, camerasList: CameraDevice[]) => {
    setCameraFound(found);
    setCameraName(name);
    setCameras(camerasList);
    setIsFirstNetworkCheck(false);
    if (cameraModel === 'samicam') {
      // Searching finished: go to the Wi-Fi selection (the demo errors already ran before it).
      setStep(samiCamWifiStep);
    } else {
      setStep(8); // Camera Identified (always go here, even if no cameras found)
    }
  };

  const handleCameraConfirm = (isNew: boolean, hasHint: boolean = true, onSamiNetwork: boolean = false) => {
    setIsNewCamera(isNew);
    setSelectedCameraOnSami(onSamiNetwork);
    // Whether the camera is new (default password) or already has a user-set password
    // determines the next screen, regardless of whether this is first-time onboarding
    // or re-pairing from Settings.
    if (isNew) {
      setStep(9); // Create Password
    } else {
      setCameraPasswordAttempt(0); // Reset: first attempt at entering the existing password
      setCameraShowErrorOnReturn(false);
      // Demo-only: lets a specific camera simulate "existing password, no hint saved"
      // regardless of whatever hint may already be stored from earlier in the session.
      setPasswordHint(hasHint ? savedPasswordHint : '');
      setStep(10); // Password Management
    }
  };

  const handleCreatePassword = (pwd: string, hint: string) => {
    setCreatedPassword(pwd);
    setPasswordHint(hint);
    setPassword(pwd); // Use the created password directly
    setCameraPasswordAttempt(1); // A freshly created password always connects successfully

    // Save the password hint to parent component
    if (onPasswordHintSaved) {
      onPasswordHintSaved(hint);
    }

    // Save the password to parent component
    if (onPasswordSaved) {
      onPasswordSaved(pwd);
    }

    testCompletionHandled.current = false; // Fresh connectivity test
    setStep(11); // Skip password re-entry, go directly to Connectivity Test
  };

  const handlePasswordSubmit = (pwd: string) => {
    setPassword(pwd);
    setCameraShowErrorOnReturn(false);
    testCompletionHandled.current = false; // Fresh connectivity test
    setStep(11); // Connectivity Test
  };

  const handleTestComplete = (success: boolean) => {
    if (success) {
      if (testCompletionHandled.current) return; // ConnectivityTest fires repeatedly; act once
      testCompletionHandled.current = true;
      // iOS only: if the camera's device is on a non-Sami network, show the
      // "Camera connected" screen to offer Wi-Fi setup before opening the app.
      // Sami networks (and Android) go straight in.
      if (cameraModel !== 'samicam' && !isAndroid && !selectedCameraOnSami) {
        setStep(17); // Camera connected screen
      } else {
        // Sami Cam (iOS and Android) skips the "Camera connected" screen and opens the app.
        onComplete(cameraModel ?? 'sami3'); // Go directly to main app
      }
    } else {
      setCameraPasswordAttempt(1); // First attempt always fails; retry always succeeds
      setCameraShowErrorOnReturn(true);
      setStep(10); // Back to Password Management, with the error shown
    }
  };

  const handleSearchAgain = () => {
    setIsFirstNetworkCheck(false); // Subsequent searches should find cameras
    setStep(7); // Go back to Network Check
  };

  // Advances the demo error sequence inside NetworkCheck: No Wi-Fi Connection Found ->
  // VPN Detected -> real search (No Cameras Found, then success).
  const handleNetworkCheckSearchAgain = () => {
    setNetworkCheckAttempt((prev) => prev + 1);
  };

  // Labels vary by platform and whether coming from Settings (skipPermissions)
  const getStepperConfig = (): { labels: string[]; index: number } | null => {
    const isSamiCam = cameraModel === 'samicam';
    // Scan QR (20), the error (22), the demo screens (26 "No Cameras Found", 24, 25) and
    // the iOS Wi-Fi picker (23) are in Connect; the manual-entry popup lives over step 20.
    // For Sami Cam the Android Wi-Fi screens (13, 14, 15) come AFTER the QR, so they also
    // move to Connect.
    const inConnect = step === 7 || step === 8 || step === 9 || step === 10 || step === 11 || step === 17
      || step === 20 || step === 22 || step === 23 || step === 24 || step === 25 || step === 26 || (isSamiCam && (step === 13 || step === 14 || step === 15));
    // For SAMi-3 the Wi-Fi screens live in the first working step (Prepare on Android).
    const inPrepareWifi = !isSamiCam && (step === 13 || step === 14 || step === 15);
    // Android first working step: "Prepare" with Sami Haven, "Wi-Fi" without it (as before).
    const androidPrep = includeSamiHaven ? 'Prepare' : 'Wi-Fi';

    if (skipPermissions) {
      // Re-pairing from Settings: hide Disclaimers and Permissions steps
      if (isAndroid) {
        // Labels: Prepare, Verify, Connect. Camera Selection (18) and the Sami Cam Setup Guide (2) live in Prepare.
        if (step === 18 || step === 2 || inPrepareWifi) return { labels: [androidPrep, 'Verify', 'Connect'], index: 0 };
        if (step === 3) return { labels: [androidPrep, 'Verify', 'Connect'], index: 1 };
        if (inConnect) return { labels: [androidPrep, 'Verify', 'Connect'], index: 2 };
      } else {
        // Labels: Guide, Permissions, Connect. Camera Selection (18) lives in Guide.
        if (step === 18 || step === 2 || step === 3) return { labels: ['Guide', 'Permissions', 'Connect'], index: 0 };
        if (step === 4 || step === 5 || step === 6 || step === 16 || step === 19 || step === 27) return { labels: ['Guide', 'Permissions', 'Connect'], index: 1 };
        if (inConnect) return { labels: ['Guide', 'Permissions', 'Connect'], index: 2 };
      }
      return null;
    }

    // Full onboarding flow
    if (isAndroid) {
      // Camera Selection (18) and the Sami Cam Setup Guide (2) live in Prepare (formerly "Wi-Fi").
      if (step === 1) return { labels: ['Disclaimers', androidPrep, 'Verify', 'Connect'], index: 0 };
      if (step === 18 || step === 2 || inPrepareWifi) return { labels: ['Disclaimers', androidPrep, 'Verify', 'Connect'], index: 1 };
      if (step === 3) return { labels: ['Disclaimers', androidPrep, 'Verify', 'Connect'], index: 2 };
      if (inConnect) return { labels: ['Disclaimers', androidPrep, 'Verify', 'Connect'], index: 3 };
    } else {
      // Camera Selection (18) lives in Guide.
      if (step === 1) return { labels: ['Disclaimers', 'Guide', 'Permissions', 'Connect'], index: 0 };
      if (step === 18 || step === 2 || step === 3) return { labels: ['Disclaimers', 'Guide', 'Permissions', 'Connect'], index: 1 };
      if (step === 4 || step === 5 || step === 6 || step === 12 || step === 16 || step === 19 || step === 27) return { labels: ['Disclaimers', 'Guide', 'Permissions', 'Connect'], index: 2 };
      if (inConnect) return { labels: ['Disclaimers', 'Guide', 'Permissions', 'Connect'], index: 3 };
    }
    return null; // Hide on welcome screen
  };

  const stepperConfig = getStepperConfig();

  return (
    <div className="absolute inset-0 z-50 onboarding-scope">
      {stepperConfig && (
        <OnboardingStepper
          currentIndex={stepperConfig.index}
          labels={stepperConfig.labels}
        />
      )}
      {step === 0 && (
        <WelcomeScreen
          onLearnMore={handleLearnMore}
          onConfigure={() => setStep(1)}
          onSkip={onSkip ?? (() => onComplete('sami3'))}
          platform={platform}
        />
      )}
      {step === 1 && (
        <DisclaimerScreen
          onAccept={handleDisclaimerAccept}
          onCancel={() => setStep(0)}
          enableSentData={enableSentData}
          setEnableSentData={setEnableSentData}
        />
      )}
      {step === 18 && includeSamiHaven && (
        <CameraSelection
          selectedCamera={cameraModel}
          onSelect={setCameraModel}
          onContinue={handleCameraSelectionContinue}
          onBack={handleCameraSelectionBack}
        />
      )}
      {step === 2 && (
        <SetupGuide
          connectionType={connectionType}
          cameraModel={cameraModel ?? 'sami3'}
          onContinue={handleSetupGuideContinue}
          onCancel={handleSetupGuideCancel}
          cancelLabel={isAndroid ? 'Back' : 'Cancel'}
        />
      )}
      {step === 3 && (
        <PowerConnection
          onLightIsGreen={handleLightIsGreen}
          onLightIsNotGreen={handleLightIsNotGreen}
          onGoBack={() => setStep(cameraModel === 'samicam' ? 2 : 13)}
          isAndroid={isAndroid}
          cameraModel={cameraModel ?? 'sami3'}
        />
      )}
      {step === 4 && (
        <LocationExplainer cameraModel={cameraModel ?? 'sami3'} onContinue={() => setStep(isAndroid ? 5 : (cameraModel === 'samicam' ? 19 : 16))} onCancel={() => setStep(3)} />
      )}
      {step === 5 && (
        <div className="flex items-center justify-center h-full bg-app-surface px-6">
          <div className="bg-app-card rounded-2xl p-6 max-w-sm w-full shadow-2xl border-2 border-app-amber/30">
            <h2 className="text-xl mb-4 text-center text-app-content">Allow Location Sharing</h2>
            <div className="space-y-3">
              <button
                onClick={handleLocationPermission}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Allow Once
              </button>
              <button
                onClick={handleLocationPermission}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Allow While Using App
              </button>
              <button
                onClick={() => setStep(12)}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Do Not Allow
              </button>
            </div>
          </div>
        </div>
      )}
      {step === 6 && (
        <div className="flex items-center justify-center h-full bg-app-surface px-6">
          <div className="bg-app-card rounded-2xl p-6 max-w-sm w-full shadow-2xl border-2 border-app-quiet/30">
            <h2 className="text-xl mb-4 text-center text-app-content">Allow Sami to look for local network devices.</h2>
            <div className="space-y-3">
              <button
                onClick={handleLocalNetworkPermission}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Allow
              </button>
              <button
                onClick={() => setStep(12)}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Do Not Allow
              </button>
            </div>
          </div>
        </div>
      )}
      {/* iOS Sami Cam only: camera permission popup (needed to scan the QR code later) */}
      {step === 19 && (
        <div className="flex items-center justify-center h-full bg-app-surface px-6">
          <div className="bg-app-card rounded-2xl p-6 max-w-sm w-full shadow-2xl border-2 border-app-amber/30">
            <h2 className="text-xl mb-4 text-center text-app-content">Allow Sami to access your camera?</h2>
            <p className="text-base text-app-content-soft text-center mb-4">
              If not allowed, you won&apos;t be able to use the camera to scan QR codes.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleCameraPermission}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Allow
              </button>
              <button
                onClick={() => setStep(12)}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Don&apos;t Allow
              </button>
            </div>
          </div>
        </div>
      )}
      {step === 27 && (
        <div className="flex items-center justify-center h-full bg-app-surface px-6">
          <div className="bg-app-card rounded-2xl p-6 max-w-sm w-full shadow-2xl border-2 border-app-amber/30">
            <h2 className="text-xl mb-4 text-center text-app-content">Allow Sami to use Bluetooth?</h2>
            <p className="text-base text-app-content-soft text-center mb-4">
              Sami uses Bluetooth to find and connect to your Sami Haven.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => setStep(5)}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Allow
              </button>
              <button
                onClick={() => setStep(12)}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Don&apos;t Allow
              </button>
            </div>
          </div>
        </div>
      )}
      {step === 7 && (
        <NetworkCheck
          onComplete={handleNetworkCheckComplete}
          onGoBack={() => setStep(cameraModel === 'samicam' ? 20 : (isAndroid ? 13 : 2))}
          isFirstAttempt={cameraModel === 'samicam' ? false : isFirstNetworkCheck}
          selectedWifi={isAndroid && selectedWifi ? selectedWifi : undefined}
          platform={platform}
          errorType={cameraModel === 'samicam'
            ? null
            : (networkCheckAttempt === 0 ? 'no-wifi' : networkCheckAttempt === 1 ? 'vpn' : null)}
          onSearchAgain={handleNetworkCheckSearchAgain}
          onCancel={isAndroid ? () => setStep(cameraModel === 'samicam' ? 20 : 13) : undefined}
          cameraModel={cameraModel ?? 'sami3'}
        />
      )}
      {step === 8 && (
        <CameraIdentified
          cameraName={cameraName}
          cameras={cameras}
          onAdd={handleCameraConfirm}
          onSearchAgain={handleSearchAgain}
          onCancel={() => setStep(cameraModel === 'samicam' ? samiCamWifiStep : (isAndroid ? 13 : 2))}
          cameraModel={cameraModel ?? 'sami3'}
        />
      )}
      {step === 9 && (
        <CreatePassword
          onSubmit={handleCreatePassword}
          onCancel={() => setStep(cameraModel === 'samicam' ? samiCamWifiStep : 8)}
        />
      )}
      {step === 10 && (
        <PasswordManagement
          passwordHint={passwordHint}
          showErrorOnMount={cameraShowErrorOnReturn}
          initialPassword={password}
          onSubmit={handlePasswordSubmit}
          onCancel={() => setStep(8)}
        />
      )}
      {step === 11 && (
        <ConnectivityTest
          onComplete={handleTestComplete}
          shouldFail={cameraPasswordAttempt === 0}
          cameraModel={cameraModel ?? 'sami3'}
        />
      )}
      {step === 13 && (
        <WiFiSelection
          cameraModel={cameraModel ?? 'sami3'}
          title={skipPermissions ? 'Confirm Wi-Fi Network' : 'Select Wi-Fi Network'}
          onSelect={(ssid, secured, password) => {
            setSelectedWifi(ssid);
            setWifiPasswordAttempt(0);
            // Skip password if open network, or re-pairing with same WiFi
            if (!secured || (skipPermissions && currentWifi && ssid === currentWifi)) {
              if (cameraModel === 'samicam') {
                handleSamiCamWifiConfigured();
              } else {
                setStep(isAndroid ? 3 : 2);
              }
            } else if (password !== undefined) {
              // Hidden network: password already typed, skip the password screen
              // and go straight to Wi-Fi testing (first attempt still fails, retry succeeds).
              setWifiPassword(password);
              setWifiShowErrorOnReturn(false);
              setStep(15);
            } else {
              setStep(14);
            }
          }}
          onCancel={() => {
            if (includeSamiHaven) {
              setStep(cameraModel === 'samicam' ? 20 : 18);
            } else if (skipPermissions && onCancel) {
              onCancel(); // Without Sami Haven: same as before Camera Selection existed
            } else {
              setStep(0);
            }
          }}
        />
      )}
      {step === 14 && (
        <NetworkPassword
          ssid={selectedWifi}
          showErrorOnMount={wifiShowErrorOnReturn}
          initialPassword={wifiPassword}
          onSubmit={(pwd) => {
            setWifiPassword(pwd);
            setWifiShowErrorOnReturn(false);
            setStep(15);
          }}
          onCancel={() => {
            setWifiShowErrorOnReturn(false);
            setStep(13);
          }}
        />
      )}
      {step === 15 && (
        <WifiTestingScreen
          onComplete={() => {
            if (wifiPasswordAttempt === 0) {
              setWifiPasswordAttempt(1);
              setWifiShowErrorOnReturn(true);
              setStep(14);
            } else if (cameraModel === 'samicam') {
              handleSamiCamWifiConfigured();
            } else {
              setStep(isAndroid ? 3 : 2);
            }
          }}
          onCancel={isAndroid ? () => {
            setWifiPasswordAttempt(0);
            setWifiShowErrorOnReturn(false);
            setStep(13);
          } : undefined}
        />
      )}
      {/* Sami Cam only: Scan QR (the manual-entry popup lives inside this screen) */}
      {step === 20 && (
        <ScanQR
          onScan={handleQrScan}
          shouldFailManual={manualCodeAttempt === 0}
          onManualSubmit={handleManualCodeSubmit}
          onBack={() => setStep(3)}
        />
      )}
      {/* Sami Cam only: Not a Sami Cam code (error) */}
      {step === 22 && (
        <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
          <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-alert">
              <AlertCircle className="w-10 h-10 text-app-alert" />
            </div>

            <h1 className="text-3xl mb-3 text-app-content">Not a Sami Haven Code</h1>

            <div className="w-full mb-8 bg-app-card rounded-xl p-6 border border-app-alert/30 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-app-alert flex-shrink-0 mt-0.5" />
              <p className="text-base font-bold dark:font-normal text-app-alert text-left">
                The code you scanned doesn&apos;t belong to a Sami Haven. Scan the QR code on the sticker on the back of the camera. If you are setting up a SAMi-3, go back and choose SAMi-3.
              </p>
            </div>

            <div className="space-y-3 w-full mt-auto">
              <button
                onClick={() => setStep(20)}
                className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
              >
                Scan Again
              </button>
              <button
                onClick={() => { setCameraModel(null); setStep(18); }}
                className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
              >
                I have a SAMi-3
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Sami Cam only: one-time demo sequence before Wi-Fi selection (26 -> 24 -> 25) */}
      {step === 26 && (
        <CameraIdentified
          cameraName=""
          cameras={[]}
          onAdd={() => {}}
          onSearchAgain={() => { setNoWifiShown(1); setStep(20); }}
          onCancel={() => setStep(20)}
          cameraModel={cameraModel ?? 'sami3'}
        />
      )}
      {step === 24 && (
        <NetworkCheck
          errorType="no-wifi"
          platform={platform}
          onComplete={() => {}}
          onSearchAgain={() => setStep(25)}
          onGoBack={() => setStep(20)}
        />
      )}
      {step === 25 && (
        <NetworkCheck
          errorType="vpn"
          platform={platform}
          onComplete={() => {}}
          onSearchAgain={() => setStep(7)}
          onGoBack={() => setStep(20)}
        />
      )}
      {/* iOS Sami Cam only: Wi-Fi selection via the shared picker over a plain background */}
      {step === 23 && (
        <div className="h-full w-full bg-app-surface" />
      )}
      <CameraWifiPicker
        open={step === 23}
        currentNetwork="Home-WiFi-5G"
        isWired={false}
        cameraModel="samicam"
        onCancel={() => setStep(20)}
        onComplete={handleSamiCamWifiConfigured}
      />
      {step === 12 && (
        <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
          <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-alert">
              <AlertCircle className="w-10 h-10 text-app-alert" />
            </div>

            <h1 className="text-3xl mb-4 text-app-content">Permissions Required</h1>
            <p className="text-base text-app-content-soft mb-8 leading-relaxed">
              {cameraModel === 'samicam' ? (
                <>Sami needs Camera, Bluetooth, Location and Local Network permissions to scan the QR code on your Sami Haven and to discover and connect to it. Please go to your device&apos;s Settings &gt; Sami &gt; Permissions and enable Camera, Bluetooth, Location and Local Network access, then close and reopen the app.</>
              ) : (
                <>Sami needs Location and Network permissions to discover and connect to your Sami camera.
              Please go to your device's Settings &gt; Sami &gt; Permissions and enable Location and Local Network access, then close and reopen the app.</>
              )}
            </p>

            <div className="space-y-3 w-full mt-auto">
              <button
                onClick={() => setStep(cameraModel === 'samicam' ? 19 : 5)}
                title="Opens the device's Settings app (native app only)"
                className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
              >
                Go to Settings
              </button>

              <button
                onClick={() => setStep(0)}
                className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
              >
                Exit Setup
              </button>
            </div>
          </div>
        </div>
      )}
      {/* iOS-only: simulated "Location Services off" error shown right after Access Permissions */}
      {step === 16 && (
        <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
          <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-alert">
              <AlertCircle className="w-10 h-10 text-app-alert" />
            </div>

            <h1 className="text-3xl mb-4 text-app-content">Permissions Required</h1>
            <p className="text-base text-app-content-soft mb-8 leading-relaxed">
              Sami needs Location Services turned on to continue. Go to Settings &gt; Privacy &amp; Security &gt; Location Services and turn it on.
            </p>

            <div className="space-y-3 w-full mt-auto">
              <button
                onClick={() => setStep(5)}
                title="Opens the device's Settings app (native app only)"
                className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
              >
                Go to Settings
              </button>

              <button
                onClick={() => setStep(0)}
                className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
              >
                Exit Setup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* iOS only: end-of-onboarding "Camera connected" screen (non-Sami network) */}
      {step === 17 && (
        <CameraConnected
          onSetupWifi={() => setShowOnboardingWifiPicker(true)}
          onContinueEthernet={() => onComplete(cameraModel ?? 'sami3')}
        />
      )}

      {/* Shared Camera Wi-Fi picker, opened from the Camera connected screen (wired mode).
          Cancelling anywhere just closes it; the user stays on the Camera connected screen. */}
      <CameraWifiPicker
        open={showOnboardingWifiPicker}
        currentNetwork={deviceCurrentNetwork}
        isWired={true}
        onCancel={() => setShowOnboardingWifiPicker(false)}
        onComplete={() => { setShowOnboardingWifiPicker(false); onComplete(cameraModel ?? 'sami3'); }}
      />
    </div>
  );
}
