import { useState, useEffect } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface CameraDevice {
  id: string;
  name: string;
  status: string;
  isNewCamera: boolean;
  // Only relevant when isNewCamera is false. Simulates a camera whose password was
  // set previously but with no hint saved, so the "no hint" case can be demoed.
  hasHint?: boolean;
  // Demo-only: whether the device is currently on a Sami network for this camera.
  // Drives the end-of-onboarding Wi-Fi prompt (shown only for non-Sami networks).
  onSamiNetwork?: boolean;
}

interface NetworkCheckProps {
  onComplete: (found: boolean, cameraName: string, cameras: CameraDevice[]) => void;
  onGoBack: () => void;
  isFirstAttempt?: boolean;
  selectedWifi?: string;
  platform?: 'ios' | 'android';
  // Demo-only: forces one of the connectivity error screens instead of running the search.
  // Progression through vpn -> no-wifi -> real search is controlled by the parent
  // (OnboardingFlow), which advances errorType each time onSearchAgain fires.
  errorType?: 'vpn' | 'no-wifi' | null;
  // Called when the user taps "Search Again" (or "Go to Settings") on one of the
  // connectivity error screens. Parent decides what to show next.
  onSearchAgain?: () => void;
  // Optional: when provided, a "Cancel" button is shown on the verifying/searching
  // spinner so the user can abort the wait (Android connections can take a while).
  onCancel?: () => void;
  cameraModel?: 'sami3' | 'samicam';
}

export function NetworkCheck({ onComplete, onGoBack, isFirstAttempt = false, selectedWifi, platform = 'ios', errorType = null, onSearchAgain, onCancel, cameraModel = 'sami3' }: NetworkCheckProps) {
  const [status, setStatus] = useState<'verifying' | 'searching' | 'found'>('verifying');
  const [networkName, setNetworkName] = useState(selectedWifi ?? 'Sami-5G');

  useEffect(() => {
    if (errorType) return; // Showing a connectivity error screen instead of running the search.

    let isMounted = true;

    // Simulate network verification
    const timer1 = setTimeout(() => {
      if (!isMounted) return;
      setStatus('searching');

      // Simulate camera search
      const timer2 = setTimeout(() => {
        if (!isMounted) return;

        const mockCameras: CameraDevice[] = isFirstAttempt ? [] : [
          { id: 'Sami-3c: 7812FFA01839', name: 'Sami-3c: 7812FFA01839', status: 'online', isNewCamera: true, onSamiNetwork: false },
          { id: 'Sami-3c: 7812FFA01840', name: 'Sami-3c: 7812FFA01840', status: 'offline', isNewCamera: false, hasHint: true, onSamiNetwork: true },
          { id: 'Sami-3c: 7812FFA01841', name: 'Sami-3c: 7812FFA01841', status: 'online', isNewCamera: false, hasHint: false, onSamiNetwork: false },
        ];

        // Simulate finding a camera
        setStatus('found');
        const timer3 = setTimeout(() => {
          if (!isMounted) return;
          onComplete(mockCameras.length > 0, mockCameras.length > 0 ? (cameraModel === 'samicam' ? 'Sami Haven' : 'Sami Camera') : '', mockCameras);
        }, 1000);
      }, 2500);
    }, 1500);

    return () => {
      isMounted = false;
    };
  }, [isFirstAttempt, errorType]);

  if (errorType === 'vpn') {
    return (
      <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
        <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-alert">
            <AlertCircle className="w-10 h-10 text-app-alert" />
          </div>

          <h1 className="text-3xl mb-3 text-app-content">VPN Detected</h1>
          <p className="text-base font-bold dark:font-normal text-app-content-faint mb-6">Your VPN may be blocking the camera search</p>

          <div className="w-full mb-8 bg-app-card rounded-xl p-6 border border-app-alert/30 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-app-alert flex-shrink-0 mt-0.5" />
            <p className="text-base font-bold dark:font-normal text-app-alert text-left">
              It looks like you are using a VPN. This can prevent the Sami app from having the necessary access to your local network. Please disable your VPN, then press Search Again.
            </p>
          </div>

          <div className="space-y-3 w-full mt-auto">
            <button
              onClick={onSearchAgain}
              className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
            >
              Search Again
            </button>
            <button
              onClick={onGoBack}
              className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (errorType === 'no-wifi') {
    return (
      <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
        <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-alert">
            <AlertCircle className="w-10 h-10 text-app-alert" />
          </div>

          <h1 className="text-3xl mb-3 text-app-content">No Wi-Fi Connection Found</h1>
          <p className="text-base font-bold dark:font-normal text-app-content-faint mb-6">Your device isn't connected to a Wi-Fi network</p>

          <div className="w-full mb-8 bg-app-card rounded-xl p-6 border border-app-alert/30 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-app-alert flex-shrink-0 mt-0.5" />
            <p className="text-base font-bold dark:font-normal text-app-alert text-left">
              No Wi-Fi connection found. Connect to your Wi-Fi network and try again
            </p>
          </div>

          <div className="space-y-3 w-full mt-auto">
            {platform === 'ios' && (
              <button
                onClick={onSearchAgain}
                title="Opens the device's Wi-Fi settings (native app only)"
                className="w-full text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:opacity-90 transition-colors"
                style={{ backgroundColor: 'var(--app-navy)' }}
              >
                Go to Settings
              </button>
            )}
            <button
              onClick={onSearchAgain}
              className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
            >
              Search Again
            </button>
            <button
              onClick={onGoBack}
              className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full bg-app-surface px-6">
      <div className="flex flex-col items-center max-w-md w-full text-center">
        <div className="w-20 h-20 bg-app-card rounded-full flex items-center justify-center mb-8 border-2 border-app-quiet">
          <RefreshCw className="w-10 h-10 text-app-quiet animate-spin" />
        </div>

        <h2 className="text-2xl mb-4 text-app-content">
          {cameraModel === 'samicam'
            ? 'Searching for your Sami Haven...'
            : (status === 'verifying' ? 'Verifying network...' : `Searching ${networkName} for cameras...`)}
        </h2>

        <p className="text-base text-app-content-soft">
          {cameraModel === 'samicam'
            ? 'This may take a few moments'
            : (status === 'verifying'
              ? 'Checking your network connection'
              : 'This may take a few moments')}
        </p>

        {onCancel && (
          <button
            onClick={onCancel}
            className="mt-8 w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
