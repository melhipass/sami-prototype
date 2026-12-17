import { useState } from 'react';
import { Lock } from 'lucide-react';

interface PasswordManagementProps {
  passwordHint?: string;
  showErrorOnMount?: boolean;
  // Pre-fills the input with the password from the failed attempt, so the user
  // can see and correct it instead of retyping from scratch.
  initialPassword?: string;
  onSubmit: (password: string) => void;
  onCancel: () => void;
}

function generateRandomPassword(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
  let password = '';
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

function getPasswordStrength(password: string): { label: string; color: string } {
  if (password.length < 6) return { label: 'Weak', color: 'text-[#B6594C] dark:text-red-500 dark2-red-text' };
  if (password.length < 10) return { label: 'Medium', color: 'text-[#8C6C0F] dark:text-yellow-500' };
  return { label: 'Strong', color: 'text-green-500' };
}

export function PasswordManagement({ passwordHint, showErrorOnMount = false, initialPassword = '', onSubmit, onCancel }: PasswordManagementProps) {
  const [password, setPassword] = useState(initialPassword);
  const [showError, setShowError] = useState(showErrorOnMount);
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] = useState(false);

  const handleSubmit = () => {
    if (password.length >= 5) {
      onSubmit(password);
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setShowError(false);
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="flex flex-col items-center h-full overflow-y-auto bg-app-surface px-6 pt-24 pb-8 before:h-6 before:shrink">
      <div className="flex flex-col items-center flex-1 max-w-md text-center">
        <div className="w-20 h-20 bg-app-card rounded-2xl flex items-center justify-center mb-6 border-2 border-app-amber">
          <Lock className="w-10 h-10 text-app-amber" />
        </div>

        <h1 className="text-3xl mb-3 text-app-content">Camera Password</h1>
        <p className="text-xl text-app-content-soft mb-8">
          Enter camera password
        </p>

        {showError && (
          <div className="mb-4 px-4 py-3 bg-app-card dark:bg-[#B85555]/20 border border-app-alert/50 dark:border-[#B85555]/50 rounded-xl w-full">
            <p className="text-app-alert dark:text-[#F08080] text-base font-bold dark:font-normal text-center">Wrong password. Please try again.</p>
          </div>
        )}

        <div className="mb-8 w-full">
          <div className="relative">
            <input
              type="text"
              value={password}
              onChange={handlePasswordChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none bg-app-card text-app-content placeholder-gray-500 ${
                showError ? 'border-[#B6594C] focus:border-[#B6594C] dark:border-[#B85555] dark:focus:border-[#B85555]' : 'border-app-amber/30 focus:border-app-amber'
              }`}
              placeholder="Enter password"
            />
          </div>

          <button
            onClick={() => setShowForgotPasswordDialog(true)}
            className="mt-2 text-base text-app-link dark:text-app-blue-accent-b underline hover:text-app-link/80 dark:hover:text-app-blue-accent-b/80"
          >
            Forgot password?
          </button>
        </div>

        <div className="space-y-3 w-full mt-auto">
          <button
            onClick={handleSubmit}
            disabled={password.length < 5}
            className="w-full bg-app-navy text-white dark:text-app-on-navy py-4 rounded-xl text-lg shadow-lg hover:bg-app-navy-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

      {/* Forgot Password Dialog */}
      {showForgotPasswordDialog && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 px-6">
          <div className="bg-app-card rounded-2xl p-6 max-w-md w-full border-2 border-app-amber/30">
            <h2 className="text-2xl font-semibold text-app-mint-ink mb-4 text-center">Forgot Password</h2>

            {passwordHint && (
              <div className="mb-4">
                <label className="block text-base mb-2 text-app-mint-ink dark:text-app-content-faint text-left">Password Hint:</label>
                <div className="bg-app-sunken rounded-lg p-4">
                  <p className="text-app-content text-lg text-center">{passwordHint}</p>
                </div>
              </div>
            )}

            <div className="bg-app-quiet/10 border border-app-quiet/30 rounded-lg p-4 mb-6">
              <p className="text-base text-app-quiet-text text-center">
                💡 If you're connected to this camera on another device, you can check the Camera Password in Camera Settings on that device.
              </p>
            </div>

            <p className="text-base text-app-content-faint mb-6 text-center">
              Still can't remember? Contact customer service for help by clicking below or by going to www.samialert.com.
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setShowForgotPasswordDialog(false)}
                className="w-full bg-app-navy text-white dark:text-app-on-navy py-3 rounded-xl hover:bg-app-navy-700 transition-colors"
              >
                Try Again
              </button>

              <button
                onClick={() => {
                  // Open customer service link
                  window.open('https://support.samialert.com/hc/en-us/requests/new', '_blank');
                }}
                className="w-full bg-app-sunken text-app-content py-3 rounded-xl border border-app-line/15 dark:border-transparent hover:bg-app-content/10 dark:hover:bg-app-dk-border-strong transition-colors"
              >
                Contact Customer Service
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
