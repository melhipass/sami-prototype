import { Camera, Check } from 'lucide-react';

type CameraModel = 'sami3' | 'samicam';

interface CameraSelectionProps {
  selectedCamera: CameraModel | null;
  onSelect: (camera: CameraModel) => void;
  onContinue: () => void;
  onBack: () => void;
}

const CAMERAS: { id: CameraModel; name: string; photo: string }[] = [
  { id: 'sami3', name: 'SAMi-3', photo: '/assets/camera-sami3.png' },
  { id: 'samicam', name: 'Sami Haven', photo: '/assets/camera-samicam.png' },
];

export function CameraSelection({ selectedCamera, onSelect, onContinue, onBack }: CameraSelectionProps) {
  // Continue is enabled as soon as any camera is selected; the parent decides where
  // each camera goes (SAMi-3 and Sami Cam both have a path now).
  const canContinue = selectedCamera !== null;

  return (
    <div className="h-full flex flex-col overflow-hidden bg-app-surface pt-[88px]">
      <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar px-6 pb-8">
        <div className="flex flex-col items-center max-w-md w-full mx-auto text-center">
          <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center border-2 border-app-amber mt-8 mb-4">
            <Camera className="w-10 h-10 text-app-amber" />
          </div>

          <h1 className="text-3xl mb-3 text-app-content">Which Sami camera are you setting up?</h1>
          <p className="text-base font-bold dark:font-normal text-app-content-soft mb-8">
            Choose the camera you are setting up.
          </p>

          <div className="grid grid-cols-2 gap-3 w-full mb-8">
            {CAMERAS.map((camera) => {
              const isSelected = selectedCamera === camera.id;
              return (
                <button
                  key={camera.id}
                  onClick={() => onSelect(camera.id)}
                  aria-pressed={isSelected}
                  className={`rounded-2xl border-2 overflow-hidden transition-all text-left ${
                    isSelected
                      ? 'border-app-amber'
                      : 'border-app-line/15 dark:border-app-dk-sunken hover:border-app-line/20 dark:hover:border-app-dk-border-strong'
                  }`}
                >
                  {/* Full-bleed: the photos ship with the card's rounded top corners baked
                      in, so object-cover + the card's rounded-2xl overflow-hidden clips those
                      corner remnants (dark navy / cream tint) away in all three themes. */}
                  <div className="aspect-[5/4] bg-white">
                    <img
                      src={camera.photo}
                      alt={`${camera.name} camera`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-app-card p-4 flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-app-content">{camera.name}</span>
                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-app-amber flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white dark:text-app-cream-ink" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-app-content-faint/40 flex-shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="w-full space-y-3">
            <button
              onClick={onContinue}
              disabled={!canContinue}
              className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>

            <button
              onClick={onBack}
              className="w-full text-app-content-faint py-3 text-base hover:text-app-content transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
