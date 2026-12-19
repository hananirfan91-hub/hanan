import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, X, Smartphone, CheckCircle2, Share, Monitor } from 'lucide-react';
import { usePWAInstall } from '../lib/usePWAInstall';
import { getSafeSessionItem, setSafeSessionItem } from '../lib/safeStorage';

export const PWAInstallModal: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isWebView, install } = usePWAInstall();
  const [isOpen, setIsOpen] = useState(false);
  const [showManualInstructions, setShowManualInstructions] = useState<'ios' | 'browser' | null>(null);
  const [installSuccess, setInstallSuccess] = useState(false);

  useEffect(() => {
    // Do not show browser install prompts inside native Android WebView wrappers
    if (isInstalled || isWebView) return;

    const hasDismissed = getSafeSessionItem('hi_pwa_dismissed');
    if (hasDismissed) return;

    const timer = setTimeout(() => {
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      if (!isStandalone) {
        setIsOpen(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isInstalled, isWebView]);

  const handleClose = () => {
    setIsOpen(false);
    setShowManualInstructions(null);
    setSafeSessionItem('hi_pwa_dismissed', 'true');
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await install();
      if (success) {
        setInstallSuccess(true);
        setSafeSessionItem('hi_pwa_dismissed', 'true');
        setTimeout(() => {
          setIsOpen(false);
        }, 1800);
      }
    } else if (isIOS) {
      setShowManualInstructions('ios');
    } else {
      setShowManualInstructions('browser');
    }
  };

  if (isInstalled || isWebView || !isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pwa-modal-title"
        className="fixed inset-0 z-[9990] flex items-end sm:items-center justify-center p-4 sm:p-6 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#07060d]/84 pointer-events-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-md bg-[#161026] border border-[#382c54] rounded-3xl p-6 shadow-[0_24px_60px_rgba(8,13,24,0.85),0_0_28px_rgba(201,166,94,0.18)] pointer-events-auto z-10 text-[#f6f4fc]"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Dismiss install prompt"
            className="absolute top-4 right-4 p-2 rounded-xl text-[#a8a2c2] hover:text-[#f6f4fc] hover:bg-[#07060d]/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {installSuccess ? (
            <div className="py-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#c9a65e]/15 border border-[#c9a65e]/40 text-[#c9a65e] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 id="pwa-modal-title" className="text-lg font-bold font-display text-[#f6f4fc]">
                App Added to Device
              </h3>
              <p className="text-xs text-[#d4d0e6] leading-relaxed">
                You can now open Hanan Irfan Portfolio directly from your home screen or app launcher.
              </p>
            </div>
          ) : showManualInstructions === 'ios' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pr-8">
                <div className="w-10 h-10 rounded-xl bg-[#c9a65e]/15 border border-[#c9a65e]/40 flex items-center justify-center text-[#c9a65e] shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="pwa-modal-title" className="text-base font-bold font-display text-[#f6f4fc]">
                    Install on iPhone or iPad
                  </h3>
                  <p className="text-xs text-[#a8a2c2]">Safari quick setup</p>
                </div>
              </div>

              <ol className="space-y-2.5 text-xs text-[#d4d0e6] bg-[#07060d]/75 p-4 rounded-2xl border border-[#382c54]">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#c9a65e]/20 text-[#c9a65e] flex items-center justify-center text-[11px] font-bold shrink-0">
                    1
                  </span>
                  <span>
                    Tap the <strong className="text-[#f6f4fc]">Share</strong> button{' '}
                    <Share className="w-3.5 h-3.5 inline mx-0.5 text-[#c9a65e]" /> in Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#c9a65e]/20 text-[#c9a65e] flex items-center justify-center text-[11px] font-bold shrink-0">
                    2
                  </span>
                  <span>
                    Scroll down and tap <strong className="text-[#f6f4fc]">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#c9a65e]/20 text-[#c9a65e] flex items-center justify-center text-[11px] font-bold shrink-0">
                    3
                  </span>
                  <span>
                    Tap <strong className="text-[#f6f4fc]">Add</strong> in the top-right corner.
                  </span>
                </li>
              </ol>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualInstructions(null)}
                  className="flex-1 py-2.5 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl bg-[#07060d]/70 border border-[#382c54] hover:border-[#c9a65e] text-[#d4d0e6] hover:text-[#f6f4fc] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : showManualInstructions === 'browser' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pr-8">
                <div className="w-10 h-10 rounded-xl bg-[#c9a65e]/15 border border-[#c9a65e]/40 flex items-center justify-center text-[#c9a65e] shrink-0">
                  <Monitor className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="pwa-modal-title" className="text-base font-bold font-display text-[#f6f4fc]">
                    Install via Browser Menu
                  </h3>
                  <p className="text-xs text-[#a8a2c2]">Chrome, Edge, or Android browser</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#d4d0e6] bg-[#07060d]/75 p-4 rounded-2xl border border-[#382c54] leading-relaxed">
                <p>
                  Your current browser session did not surface a one-tap install dialog automatically.
                </p>
                <p>
                  Look for the <strong className="text-[#f6f4fc]">Install app</strong> icon in the address bar, or open the browser menu and choose{' '}
                  <strong className="text-[#f6f4fc]">Install app</strong> or{' '}
                  <strong className="text-[#f6f4fc]">Add to Home screen</strong>.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualInstructions(null)}
                  className="flex-1 py-2.5 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl bg-[#07060d]/70 border border-[#382c54] hover:border-[#c9a65e] text-[#d4d0e6] hover:text-[#f6f4fc] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Got It
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pr-8">
                <img
                  src="/pwa-192x192.png"
                  alt="Hanan Irfan Portfolio App Icon"
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-2xl border border-[#382c54] object-cover shrink-0 bg-[#07060d]"
                />
                <div>
                  <span className="text-[11px] font-mono font-semibold text-[#c9a65e] block">
                    Web App Shortcut
                  </span>
                  <h3 id="pwa-modal-title" className="text-lg font-extrabold font-display text-[#f6f4fc] mt-0.5">
                    Install Hanan Irfan Portfolio
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#d4d0e6] leading-relaxed">
                Save this portfolio to your home screen or desktop for quick launch, standalone navigation, and offline access to cached pages.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isInstallable ? 'Install Web App' : 'How to Install'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-3 rounded-xl bg-[#07060d]/70 border border-[#382c54] hover:border-[#c9a65e] text-[#d4d0e6] hover:text-[#f6f4fc] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Not Now
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
