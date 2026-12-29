import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { assetUrl } from '../lib/assets';

let cachedDisplayTransitionSupport;
function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

const TelegramQrDialog = forwardRef(function TelegramQrDialog(_, ref) {
  const dialogRef = useRef(null);

  const closeAnimated = async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 1500)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  };

  useImperativeHandle(ref, () => ({
    open() {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.removeAttribute('data-closing');
        dialog.showModal();
      }
    },
    close: closeAnimated,
  }));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleCancel = (e) => {
      e.preventDefault();
      closeAnimated();
    };

    dialog.addEventListener('cancel', handleCancel);

    let handleBackdropClick;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          closeAnimated();
        }
      };
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      if (handleBackdropClick) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id="telegramQrModal"
      className="qr-dialog"
      aria-labelledby="qrModalTitle"
      {...{ closedby: 'any' }}
    >
      <button
        type="button"
        className="qr-close"
        aria-label="Close dialog"
        onClick={closeAnimated}
      >
        <X size={18} />
      </button>
      <h3 id="qrModalTitle">Telegram QR Code</h3>
      <p className="qr-user mono">{PROFILE.telegramHandle}</p>
      <p className="qr-sub">Scan with your phone camera or the Telegram app to connect.</p>
      <div className="qr-box">
        <img
          src={assetUrl('/images/telegram-qr.svg')}
          alt={`Telegram QR code for ${PROFILE.telegramHandle}`}
          fetchPriority="low"
          width="220"
          height="220"
        />
      </div>
      <a
        href={PROFILE.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-block"
      >
        Open in Telegram
      </a>
    </dialog>
  );
});

export default TelegramQrDialog;
