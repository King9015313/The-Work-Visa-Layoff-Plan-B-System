import { useEffect, useRef, useState } from 'react';

const HOSTED_BUTTON_ID = 'VAFXKYK73HAA2';

interface PayPalHostedButtonInstance {
  render: (selector: string) => Promise<void> | void;
}

interface PayPalNamespace {
  HostedButtons?: (config: { hostedButtonId: string }) => PayPalHostedButtonInstance;
}

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

interface PayPalHostedButtonProps {
  containerId?: string;
  className?: string;
}

export function PayPalHostedButton({
  containerId = `paypal-container-${HOSTED_BUTTON_ID}`,
  className = '',
}: PayPalHostedButtonProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    let pollTimer: number | undefined;
    let attempts = 0;
    const maxAttempts = 60; // up to ~9 seconds if SDK is still loading

    const mountHostedButton = () => {
      if (cancelled || !containerRef.current) return;

      const hostedButtonsFactory = window.paypal?.HostedButtons;
      if (!hostedButtonsFactory) {
        attempts += 1;
        if (attempts >= maxAttempts) {
          setStatus('unavailable');
          return;
        }
        pollTimer = window.setTimeout(mountHostedButton, 150);
        return;
      }

      // Clear any stale nodes before rendering to prevent duplicate buttons on remount
      containerRef.current.replaceChildren();

      try {
        const result = hostedButtonsFactory({
          hostedButtonId: HOSTED_BUTTON_ID,
        }).render(`#${containerId}`);

        if (result && typeof (result as Promise<void>).then === 'function') {
          (result as Promise<void>)
            .then(() => {
              if (!cancelled) setStatus('ready');
            })
            .catch(() => {
              if (!cancelled) setStatus('unavailable');
            });
        } else if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) setStatus('unavailable');
      }
    };

    mountHostedButton();

    return () => {
      cancelled = true;
      if (pollTimer !== undefined) {
        window.clearTimeout(pollTimer);
      }
      if (containerRef.current) {
        containerRef.current.replaceChildren();
      }
    };
  }, [containerId]);

  return (
    <div className={`w-full ${className}`}>
      <div
        id={containerId}
        ref={containerRef}
        className="w-full min-h-[54px]"
        data-paypal-status={status}
      />

      {status === 'loading' && (
        <p className="mt-2 text-center text-[12px] text-[#64748B]">
          Loading secure PayPal checkout…
        </p>
      )}

      {status === 'unavailable' && (
        <div
          role="alert"
          className="mt-2 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-center text-[13px] text-[#991B1B]"
        >
          Unable to load the PayPal checkout button. Please disable any script blockers for{' '}
          <span className="font-mono">paypal.com</span> and refresh this page.
        </div>
      )}
    </div>
  );
}
