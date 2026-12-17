import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

interface ConnectivityTestProps {
  onComplete: (success: boolean) => void;
  shouldFail: boolean;
  cameraModel?: 'sami3' | 'samicam';
}

export function ConnectivityTest({ onComplete, shouldFail, cameraModel = 'sami3' }: ConnectivityTestProps) {
  const [attempt, setAttempt] = useState(1);
  const maxAttempts = 13;

  useEffect(() => {
    const timer = setInterval(() => {
      setAttempt((prev) => prev + 1);
    }, 1154); // 13 steps × ~1154ms ≈ 15s total

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (attempt > maxAttempts) {
      onComplete(!shouldFail);
    }
  }, [attempt, maxAttempts, shouldFail, onComplete]);

  const progress = (attempt / maxAttempts) * 100;

  return (
    <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
      <div className="flex flex-col items-center max-w-md text-center">
        <div className="w-20 h-20 bg-app-card rounded-full flex items-center justify-center mb-8 border-2 border-app-quiet">
          <RefreshCw className="w-10 h-10 text-app-quiet animate-spin" />
        </div>

        <h2 className="text-2xl mb-4 text-app-content">{cameraModel === 'samicam' ? 'Adding Camera' : 'Testing Camera Connection'}</h2>

        <p className="text-lg text-app-quiet-text mb-8">
          Step {attempt} of {maxAttempts}
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-xs bg-app-mint rounded-full h-3 overflow-hidden border border-app-amber/30">
          <div
            className="bg-app-amber h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-base text-app-content-faint mt-6">
          This may take up to a minute
        </p>
      </div>
    </div>
  );
}
