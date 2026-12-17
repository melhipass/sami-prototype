import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

interface DisclaimerScreenProps {
  onAccept: () => void;
  onCancel: () => void;
  enableSentData: boolean;
  setEnableSentData: (v: boolean) => void;
}

export function DisclaimerScreen({ onAccept, onCancel, enableSentData, setEnableSentData }: DisclaimerScreenProps) {
  const disclaimers = [
    {
      title: 'Nocturnal movement monitor',
      description: 'Sami detects all types of nighttime movement regardless of origin.',
    },
    {
      title: 'No guarantee of effectiveness',
      description: 'SAMI TECHNOLOGIES, INC. does not guarantee effectiveness for any particular application. Use is at your own risk.',
    },
    {
      title: 'Not FDA-approved',
      description: 'Sami has not been approved by the FDA or any other government agency.',
    },
    {
      title: 'Not a medical device',
      description: 'Sami is not intended to prevent, diagnose, treat, or cure any disease or condition.',
    },
    {
      title: 'Consult your physician',
      description: 'Always seek the advice of your doctor with any medical questions.',
    },
  ];

  const [acceptedDisclaimers, setAcceptedDisclaimers] = useState<boolean[]>(
    new Array(disclaimers.length).fill(false)
  );
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const toggleDisclaimer = (index: number) => {
    const newAccepted = [...acceptedDisclaimers];
    newAccepted[index] = !newAccepted[index];
    setAcceptedDisclaimers(newAccepted);
  };

  const allAccepted = acceptedDisclaimers.every((accepted) => accepted) && agreedToTerms;

  const acceptedCount = acceptedDisclaimers.filter(Boolean).length;
  const allDisclaimersAccepted = acceptedCount === disclaimers.length;

  return (
    <div className="h-full flex flex-col overflow-hidden bg-app-surface pt-[88px]">
      <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar px-6 pb-8">
        <div className="flex flex-col items-center max-w-md w-full mx-auto">
          <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 mt-8 border-2 border-app-amber">
          <AlertTriangle className="w-10 h-10 text-app-amber" />
        </div>

        <h1 className="text-3xl mb-3 text-app-content text-center">Important disclaimers</h1>
        <p className="text-xl text-app-content-soft mb-6 text-center">Please review the following disclaimers</p>

        <div className="w-full mb-3 space-y-4">
          {disclaimers.map((disclaimer, index) => (
            <div
              key={index}
              className="bg-app-card rounded-xl p-4 border border-app-amber/30"
            >
              <div className="flex items-start gap-3 justify-between">
                <div className="flex-1 text-left">
                  <label
                    htmlFor={`disclaimer-${index}`}
                    className="text-base font-semibold text-app-content mb-1 block cursor-pointer"
                  >
                    {disclaimer.title}
                  </label>
                  <p className="text-base text-app-content-soft dark:text-app-content-faint">
                    {disclaimer.description}
                  </p>
                </div>
                <button
                  id={`disclaimer-${index}`}
                  onClick={() => toggleDisclaimer(index)}
                  className={`mt-1 w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${
                    acceptedDisclaimers[index] ? 'bg-app-navy' : 'bg-[#8089B3] dark:bg-app-toggle-off'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      acceptedDisclaimers[index] ? 'dark:bg-app-on-navy translate-x-6' : 'dark:bg-white translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Accepted / remaining counter (disclaimer toggles only) */}
        <p
          className={`w-full text-center text-base mb-6 font-bold dark:font-normal ${
            allDisclaimersAccepted
              ? 'text-app-mint-ink dark:text-[#BFE3D9]'
              : 'text-app-content-faint'
          }`}
        >
          {allDisclaimersAccepted
            ? `All ${disclaimers.length} accepted`
            : `${acceptedCount} of ${disclaimers.length} accepted · ${disclaimers.length - acceptedCount} remaining`}
        </p>

        <div className="space-y-3 w-full">
          {/* Optional usage-analytics consent — shares enableSentData with Settings > Usage Data; not part of allAccepted */}
          <div className="w-full flex items-start gap-3 mb-2">
            <input
              type="checkbox"
              id="analytics-consent"
              checked={enableSentData}
              onChange={(e) => setEnableSentData(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-app-line/20 dark:border-app-dk-border-strong bg-app-card checked:bg-[#293283] checked:border-[#293283] cursor-pointer flex-shrink-0"
              style={{ accentColor: '#293283' }}
            />
            <label htmlFor="analytics-consent" className="text-base text-app-content-soft text-left cursor-pointer">
              I authorize Sami to collect usage analytics to help find issues and improve the app. This does not include my videos or recordings.
            </label>
          </div>

          <div className="w-full flex items-start gap-3 mb-2">
            <input
              type="checkbox"
              id="terms-agreement"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-app-line/20 dark:border-app-dk-border-strong bg-app-card checked:bg-[#293283] checked:border-[#293283] cursor-pointer flex-shrink-0"
              style={{ accentColor: '#293283' }}
            />
            <label htmlFor="terms-agreement" className="text-base text-app-content-soft text-left cursor-pointer">
              I have read and agree to Sami's{' '}
              <a
                href="https://www.samialert.com/policies/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
                className="text-app-link dark:text-app-blue-accent-b hover:text-app-link/80 dark:hover:text-app-blue-accent-b/80 underline"
                onClick={(e) => e.stopPropagation()}
              >
                Terms and Conditions
              </a>
              {' '}and{' '}
              <a
                href="https://www.samialert.com/policies/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-app-link dark:text-app-blue-accent-b hover:text-app-link/80 dark:hover:text-app-blue-accent-b/80 underline"
                onClick={(e) => e.stopPropagation()}
              >
                Privacy Policy
              </a>
            </label>
          </div>

          <button
            onClick={onAccept}
            disabled={!allAccepted}
            className="!mt-9 w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>

          <button
            onClick={onCancel}
            className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
          >
            Cancel
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
