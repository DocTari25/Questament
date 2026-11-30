import React, { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'default' }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'compact'
            ? 'min-h-[42px] px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-sm font-semibold hover:bg-blue-100 transition-colors inline-flex items-center gap-2 whitespace-nowrap'
            : 'min-h-[48px] px-4 py-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-sm font-semibold hover:bg-blue-100 transition-colors inline-flex items-center gap-2 whitespace-nowrap'
        }
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Install App</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#FAF7F0] border border-[#DFD7C8] shadow-2xl overflow-hidden my-auto">
            <div className="bg-white border-b border-[#E6DFD3] px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500">Offline-Ready Phone App</p>
                  <h2
                    id="pwa-install-guide-title"
                    className="font-display text-lg font-bold text-stone-900"
                  >
                    Install Questament on Your Device
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="min-h-[40px] min-w-[40px] rounded-xl border border-[#DCD4C6] bg-white text-stone-700 hover:bg-stone-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {isIOS ? (
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-2.5">
                  <p className="text-sm font-bold text-stone-900 inline-flex items-center gap-2">
                    <Share className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    iPhone &amp; iPad (Safari)
                  </p>
                  <ol className="text-sm text-stone-700 space-y-1.5 list-decimal list-inside">
                    <li>
                      Tap the <strong>Share</strong> icon in Safari’s bottom or top bar.
                    </li>
                    <li>
                      Scroll down and tap <strong>Add to Home Screen</strong>.
                    </li>
                    <li>
                      Tap <strong>Add</strong>—Questament will appear on your home screen.
                    </li>
                  </ol>
                </div>
              ) : isAndroid ? (
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-2.5">
                  <p className="text-sm font-bold text-stone-900">Android (Chrome / Edge)</p>
                  <ol className="text-sm text-stone-700 space-y-1.5 list-decimal list-inside">
                    <li>
                      Tap the browser menu icon (<strong>⋮</strong>) in the top right.
                    </li>
                    <li>
                      Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                    </li>
                    <li>
                      Confirm <strong>Install</strong> to download Questament directly to your
                      phone.
                    </li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 space-y-1.5">
                    <p className="text-sm font-bold text-stone-900">iPhone &amp; iPad (Safari)</p>
                    <p className="text-sm text-stone-700">
                      Open this app in Safari, tap <strong>Share</strong>, then tap{' '}
                      <strong>Add to Home Screen</strong>.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 space-y-1.5">
                    <p className="text-sm font-bold text-stone-900">Android (Chrome)</p>
                    <p className="text-sm text-stone-700">
                      Open this app in Chrome, tap <strong>⋮</strong> (or the install banner), and
                      choose <strong>Install app</strong>.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 space-y-1.5">
                    <p className="text-sm font-bold text-stone-900">Desktop (Chrome / Edge)</p>
                    <p className="text-sm text-stone-700">
                      Click the install icon in the browser address bar to install Questament as a
                      standalone app.
                    </p>
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5">
                <WifiOff className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                  Once opened, Questament caches stories, illustrations, translations, and your
                  progress locally so learners can use it with or without internet access.
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
