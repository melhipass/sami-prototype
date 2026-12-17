import { Info } from 'lucide-react';

interface WelcomeScreenProps {
  onLearnMore: () => void;
  onConfigure: () => void;
  onSkip: () => void;
  platform?: 'ios' | 'android';
}

export function WelcomeScreen({ onLearnMore, onConfigure, onSkip, platform = 'ios' }: WelcomeScreenProps) {
  const isAndroid = platform === 'android';

  return (
    <div className="flex flex-col items-center h-full bg-app-surface px-6 pt-[72px] pb-[34px]">
      {/* Layout: logo at the top, title + lead in the middle (mt-auto on the title and on the
          buttons splits the free space evenly), buttons near the bottom. */}
      <div className="flex flex-col items-center max-w-md w-full flex-1 text-center">
        <img src="/assets/Sami_symbol_blue.svg" alt="Sami" className="w-28 h-auto dark:hidden" />
        <img src="/assets/Sami_symbol_white.svg" alt="" aria-hidden="true" className="w-28 h-auto hidden dark:block" />

        <h1 className="text-4xl mt-auto mb-4 text-app-content">
          Helping families
          <br />
          sleep without fear.
        </h1>

        <p className="text-xl text-app-content-soft">
          Touchless nighttime monitoring.
          <br />
          Real peace of mind.
        </p>

        {/* Android only: the original hardware card (Matt's design covers iOS only) */}
        {isAndroid && (
          <div className="bg-app-card border border-app-quiet/30 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3 mb-4">
              <Info className="w-6 h-6 text-app-mint-ink dark:text-app-alert flex-shrink-0 mt-1" />
              <p className="text-base font-bold dark:font-normal text-app-mint-ink dark:text-app-alert text-left leading-relaxed">
                This tablet is configured exclusively for Sami use. Please follow the instructions on your package to connect the Sami Camera before you start.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3 w-full mt-auto">
          <button
            onClick={onConfigure}
            className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
          >
            Continue
          </button>

          {!isAndroid && (
            <button
              onClick={() => window.open('https://www.samialert.com/', '_blank')}
              className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
            >
              Learn More
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
