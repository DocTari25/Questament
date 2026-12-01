import React from 'react';
import { RefreshCw, X } from 'lucide-react';
import { usePWAUpdates } from '../hooks/usePWAUpdates';

export const PWAUpdateBanner: React.FC = () => {
  const { updateAvailable, applyUpdate, dismissUpdate } = usePWAUpdates();

  if (!updateAvailable) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl border border-blue-200 bg-white p-4 shadow-xl flex items-start gap-3"
    >
      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
        <RefreshCw className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="flex-1 space-y-2">
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-stone-900">Questament Update Ready</p>
          <p className="text-xs text-stone-600 leading-relaxed">
            New lessons and improvements have downloaded in the background. Refresh to apply now.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void applyUpdate()}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800"
          >
            Update Now
          </button>
          <button
            type="button"
            onClick={dismissUpdate}
            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-stone-700 text-xs font-semibold hover:bg-[#EFEAE0]"
          >
            Later
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={dismissUpdate}
        aria-label="Dismiss update notification"
        className="text-stone-400 hover:text-stone-700 p-1"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
