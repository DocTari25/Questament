import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

export function usePWAUpdates() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateRunner, setUpdateRunner] = useState<((reloadPage?: boolean) => Promise<void>) | null>(
    null
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    let intervalId: number | undefined;
    let visibilityHandler: (() => void) | undefined;

    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        setUpdateAvailable(true);
      },
      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;

        // Check for updates whenever the installed app comes back to foreground
        visibilityHandler = () => {
          if (document.visibilityState === 'visible') {
            void registration.update();
          }
        };
        document.addEventListener('visibilitychange', visibilityHandler);

        // Also check hourly while open
        intervalId = window.setInterval(() => {
          void registration.update();
        }, 60 * 60 * 1000);
      },
    });

    setUpdateRunner(() => updateSW);

    return () => {
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (visibilityHandler) document.removeEventListener('visibilitychange', visibilityHandler);
    };
  }, []);

  const applyUpdate = async () => {
    if (updateRunner) {
      await updateRunner(true);
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const dismissUpdate = () => {
    setUpdateAvailable(false);
  };

  return { updateAvailable, applyUpdate, dismissUpdate };
}
