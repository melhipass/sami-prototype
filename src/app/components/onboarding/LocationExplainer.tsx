import { Shield } from 'lucide-react';

interface LocationExplainerProps {
  onContinue: () => void;
  onCancel: () => void;
  cameraModel?: 'sami3' | 'samicam';
}

export function LocationExplainer({ onContinue, onCancel, cameraModel = 'sami3' }: LocationExplainerProps) {
  return (
    <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
      <div className="flex flex-col items-center flex-1 max-w-md text-center">
        <div className="w-20 h-20 bg-app-card rounded-full flex items-center justify-center mb-8 border-2 border-app-quiet">
          <Shield className="w-10 h-10 text-app-quiet" />
        </div>

        <h1 className="text-3xl mb-4 text-app-content">Access Permissions</h1>

        <p className="text-lg text-app-content-soft mb-12 leading-relaxed">
          {cameraModel === 'samicam' ? (
            <>Sami needs your phone&apos;s camera to scan the QR code on your Sami Haven, and Bluetooth to find it. It also needs access to your location and Wi-Fi to identify available networks and help you connect your camera to your home network.</>
          ) : (
            <>Sami needs access to your location and Wi-Fi to identify available networks
          and help you connect your camera to your home network.</>
          )}
        </p>

        <div className="w-full space-y-3 mt-auto">
          <button
            onClick={onContinue}
            className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
          >
            Continue
          </button>

          <button
            onClick={onCancel}
            className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
