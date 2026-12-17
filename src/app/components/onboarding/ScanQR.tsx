import { useRef, useState } from 'react';
import { ScanLine, Flashlight, Image as ImageIcon } from 'lucide-react';
import { EnterCameraCode } from './EnterCameraCode';

interface ScanQRProps {
  onScan: () => void;
  // Demo-only: when true, the next manual-code submit shows the error instead of continuing.
  shouldFailManual: boolean;
  onManualSubmit: (code: string) => void;
  onBack: () => void;
}

export function ScanQR({ onScan, shouldFailManual, onManualSubmit, onBack }: ScanQRProps) {
  const [flashOn, setFlashOn] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAlbumPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Demo: choosing any image simulates a scan.
    if (e.target.files && e.target.files.length > 0) {
      e.target.value = ''; // allow picking the same file again
      onScan();
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden bg-app-surface pt-[88px]">
      <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar px-6 pb-8">
        <div className="flex flex-col items-center max-w-md w-full mx-auto text-center">
          <h1 className="text-3xl mb-3 text-app-content mt-8">Scan the QR code</h1>
          <p className="text-base font-bold dark:font-normal text-app-content-soft mb-6">
            It&apos;s on the back of your Sami Haven near where the power cable goes.
          </p>

          {/* Viewfinder (simulated live camera) — tapping it simulates a scan */}
          <button
            onClick={onScan}
            className="w-full aspect-[4/3] bg-[#1f2937] rounded-2xl mb-4 flex flex-col items-center justify-center gap-3 cursor-pointer"
          >
            <ScanLine className="w-20 h-20 text-app-amber" strokeWidth={1.25} />
            <span className="text-sm text-white/50">[ camera view ]</span>
          </button>

          {/* Flash (toggle) + Album */}
          <div className="grid grid-cols-2 gap-3 w-full mb-3">
            <button
              onClick={() => setFlashOn((v) => !v)}
              aria-pressed={flashOn}
              className={`py-4 rounded-xl text-lg border transition-colors flex items-center justify-center gap-2 ${
                flashOn
                  ? 'bg-app-amber/10 text-app-amber border-app-amber'
                  : 'bg-app-sunken text-app-content border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong'
              }`}
            >
              <Flashlight className="w-5 h-5" />
              Flash
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="py-4 rounded-xl text-lg border bg-app-sunken text-app-content border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors flex items-center justify-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              Album
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAlbumPick}
            className="hidden"
          />

          <button
            onClick={() => setShowManual(true)}
            className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
          >
            Enter code manually
          </button>

          <button
            onClick={onBack}
            className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors mt-3"
          >
            Go Back
          </button>
        </div>
      </div>

      {/* Enter code manually — popup over the scanner */}
      {showManual && (
        <EnterCameraCode
          shouldFail={shouldFailManual}
          onSubmit={onManualSubmit}
          onClose={() => setShowManual(false)}
        />
      )}
    </div>
  );
}
