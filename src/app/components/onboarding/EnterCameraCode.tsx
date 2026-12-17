import { useState } from 'react';
import { X } from 'lucide-react';

interface EnterCameraCodeProps {
  // Demo-only: when true, the next submit shows the error instead of continuing.
  shouldFail: boolean;
  onSubmit: (code: string) => void;
  onClose: () => void;
}

// Popup shown over the Scan QR screen (step 20). Reuses the popup pattern from
// PowerConnection and the input/error pattern from NetworkPassword.
export function EnterCameraCode({ shouldFail, onSubmit, onClose }: EnterCameraCodeProps) {
  const [code, setCode] = useState('');
  const [showError, setShowError] = useState(false);

  const handleSubmit = () => {
    if (code.length !== 24) return;
    setShowError(shouldFail);
    onSubmit(code);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center px-6 pt-16 pb-6 overflow-y-auto">
      <div className="bg-app-card rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2 className="text-app-mint-ink text-xl font-semibold">Enter the camera code</h2>
          <button onClick={onClose} className="p-1 hover:bg-app-content/10 dark:hover:bg-app-dk-sunken rounded-lg transition-colors">
            <X className="w-5 h-5 text-app-mint-ink dark:text-app-content-faint" />
          </button>
        </div>

        <div className="px-6 pb-4 overflow-y-auto">
          <p className="text-base text-app-content-faint mb-6">
            Type the UID printed below the QR code on the sticker on the back of your Sami Haven.
          </p>

          {showError && (
            <div className="mb-4 px-4 py-3 bg-app-card dark:bg-[#B85555]/20 border border-app-alert/50 dark:border-[#B85555]/50 rounded-xl">
              <p className="text-app-alert dark:text-[#F08080] text-base font-bold dark:font-normal text-center">That UID isn&apos;t valid. Please check it and try again.</p>
            </div>
          )}

          <div>
            <label className="block text-base mb-2 text-app-content-faint">
              Camera UID
            </label>
            <div className="relative">
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 24));
                  setShowError(false);
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none bg-app-card text-app-content placeholder-gray-600 ${showError ? 'border-[#B6594C] focus:border-[#B6594C] dark:border-[#B85555] dark:focus:border-[#B85555]' : 'border-app-line/20 dark:border-app-dk-border-strong focus:border-app-blue-accent-b'}`}
                placeholder="Enter UID"
                autoFocus
              />
            </div>
            <p className="text-base text-app-content-faint mt-2">24 letters and numbers</p>
          </div>
        </div>

        <div className="border-t border-app-line/15 dark:border-app-dk-sunken px-6 py-4 space-y-3">
          <button
            onClick={handleSubmit}
            disabled={code.length !== 24}
            className="w-full bg-app-navy text-white dark:text-app-on-navy py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-app-navy-700 transition-colors"
          >
            Continue
          </button>
          <button
            onClick={onClose}
            className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
