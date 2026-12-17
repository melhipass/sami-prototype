import { useState } from 'react';
import { Power, ArrowRight, X } from 'lucide-react';

interface PowerConnectionProps {
  onLightIsGreen: () => void;
  onLightIsNotGreen: () => void;
  onGoBack?: () => void;
  isAndroid?: boolean;
  cameraModel?: 'sami3' | 'samicam';
}

export function PowerConnection({ onLightIsGreen, onLightIsNotGreen, onGoBack, isAndroid = false, cameraModel = 'sami3' }: PowerConnectionProps) {
  const [showTroublePopup, setShowTroublePopup] = useState(false);

  // Sami Cam version: different instructions (voice "Hello", Red -> Blinking green, reset popup).
  // Rendered as a separate branch so the SAMi-3 version below is left exactly as it was.
  if (cameraModel === 'samicam') {
    return (
      <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
        <div className="flex flex-col items-center flex-1 max-w-[512px] w-full text-center">
          <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-5 border-2 border-app-amber">
            <Power className="w-10 h-10 text-app-amber" />
          </div>

          <h1 className="text-3xl mb-3 text-app-content">Setup your Sami Haven</h1>
          <p className="text-base font-bold dark:font-normal text-app-content-soft mx-[0px] mt-[0px] mb-7">Before you start, follow these steps</p>

          {/* Numbered steps (text only) */}
          <ol className="w-full mb-6 text-left">
            <li className="flex items-start gap-3 py-5">
              <span className="text-lg font-semibold text-app-content">1</span>
              <div>
                <p className="text-lg font-semibold text-app-content mb-1">Plug in your Sami Haven</p>
                <p className="text-base text-app-content-faint">Use the included USB-C power cable.</p>
              </div>
            </li>
            {/* Separator between the steps, as in Matt's version: 1px app-line at 14%, 20px above and below */}
            <li className="flex items-start gap-3 py-5 border-t border-app-line/14">
              <span className="text-lg font-semibold text-app-content">2</span>
              <div>
                <p className="text-lg font-semibold text-app-content mb-1">Wait until you hear &quot;Wi-Fi configuration ready&quot;</p>
                <p className="text-base text-app-content-faint">The light on the back of your camera should blink green.</p>
              </div>
            </li>
          </ol>

          <div className="space-y-3 w-full mt-auto">
            <button
              onClick={onLightIsGreen}
              className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
            >
              I heard the voice message
            </button>

            <button
              onClick={() => setShowTroublePopup(true)}
              className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
            >
              Didn&apos;t hear the voice message?
            </button>

            <button
              onClick={onGoBack}
              className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors mt-11"
            >
              Go back
            </button>
          </div>
        </div>

        {/* Reset popup — Sami Cam, both platforms */}
        {showTroublePopup && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-6">
            <div className="bg-app-card rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <h2 className="text-app-mint-ink text-xl font-semibold">Reset the camera</h2>
                <button onClick={() => setShowTroublePopup(false)} className="p-1 hover:bg-app-content/10 dark:hover:bg-app-dk-sunken rounded-lg transition-colors">
                  <X className="w-5 h-5 text-app-mint-ink dark:text-app-content-faint" />
                </button>
              </div>
              <div className="px-6 pb-6 overflow-y-auto">
                <p className="text-app-mint-ink dark:text-app-content-soft text-base leading-relaxed mb-4">
                  Press and hold the reset button for 3 to 5 seconds, until the camera says &quot;Reset successful&quot;.
                </p>
                <img
                  src="/assets/sami-cam-reset-button.jpg"
                  alt="Back of the Sami Haven showing the reset button"
                  className="w-full rounded-xl object-contain"
                />
              </div>
              <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
                <button
                  onClick={() => setShowTroublePopup(false)}
                  className="w-full py-4 text-lg font-semibold transition-colors hover:bg-app-content/10 dark:hover:bg-app-dk-sunken"
                  style={{ color: 'var(--app-navy)' }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
      <div className="flex flex-col items-center flex-1 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-4 border-2 border-app-amber">
          <Power className="w-10 h-10 text-app-amber" />
        </div>

        <h1 className="text-3xl mb-3 text-app-content">Verify Camera is Ready</h1>
        <p className="text-base font-bold dark:font-normal text-app-content-soft mx-[0px] mt-[0px] mb-[15px]">Confirm the Camera Power Light is green and that you&apos;re on the same Wi-Fi network.</p>

        {/* LED Status Flow */}
        <div className="w-full bg-app-card rounded-xl border border-app-amber/30 px-4 py-3 mb-4">
          <div className="flex items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-app-content/10 dark:bg-app-dk-border-strong border-2 border-gray-500 mb-1"></div>
              <span className="text-xs text-app-mint-ink dark:text-app-content-faint">Off</span>
            </div>
            <ArrowRight className="w-5 h-5 text-app-mint-ink dark:text-app-content-faint" />
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-[#B6594C] dark:bg-[#B95555] border-2 border-[#B6594C] dark:border-[#B95555] mb-1 shadow-lg shadow-[#B6594C]/50 dark:shadow-[#B95555]/50"></div>
              <span className="text-xs text-app-mint-ink dark:text-app-content-faint">Red</span>
            </div>
            <ArrowRight className="w-5 h-5 text-app-mint-ink dark:text-app-content-faint" />
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-app-quiet border-2 border-app-quiet mb-1 shadow-lg shadow-app-quiet/50"></div>
              <span className="text-xs text-app-mint-ink dark:text-app-content-faint">Green</span>
            </div>
          </div>
        </div>

        <div className="bg-app-card border border-app-quiet/30 rounded-xl p-6 w-full mx-[0px] mt-[0px] mb-[20px]">
          <p className="text-base font-bold dark:font-normal text-app-mint-ink dark:text-app-content-soft leading-relaxed">
            Pro tip: For better speed and a more reliable connection, leave the camera connected to the Sami Hub or your home Wi-Fi router with an Ethernet cable (LAN port).
          </p>
        </div>

        <div className="space-y-3 w-full mt-auto">
          <button
            onClick={onLightIsGreen}
            className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors"
          >
            Light is green
          </button>

          <button
            onClick={isAndroid ? onGoBack : onLightIsNotGreen}
            className="w-full bg-app-sunken text-app-content py-4 rounded-xl text-lg border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
          >
            {isAndroid ? 'Go Back' : 'Having trouble'}
          </button>
        </div>
      </div>

      {/* Trouble popup — Android only */}
      {showTroublePopup && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-6">
          <div className="bg-app-card rounded-2xl w-full max-w-md overflow-hidden border border-app-line/15 dark:border-app-dk-sunken">
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <h2 className="text-app-mint-ink text-xl font-semibold">Having Trouble?</h2>
              <button onClick={() => setShowTroublePopup(false)} className="p-1 hover:bg-app-content/10 dark:hover:bg-app-dk-sunken rounded-lg transition-colors">
                <X className="w-5 h-5 text-app-mint-ink dark:text-app-content-faint" />
              </button>
            </div>
            <div className="px-6 pb-6">
              <p className="text-app-mint-ink dark:text-app-content-soft text-base leading-relaxed">
                If you are having trouble please check the instructions included on the Sami Package or contact support.
              </p>
            </div>
            <div className="border-t border-app-line/15 dark:border-app-dk-sunken">
              <button
                onClick={() => setShowTroublePopup(false)}
                className="w-full py-4 text-lg font-semibold transition-colors hover:bg-app-content/10 dark:hover:bg-app-dk-sunken"
                style={{ color: 'var(--app-navy)' }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
