import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed) {
    return null;
  }

  if (isInstallable) {
    return (
      <div className="fixed bottom-20 right-4 lg:bottom-5 lg:right-5 z-50 flex items-center gap-1.5 rounded-2xl bg-[#0F172A] border border-[#0D9488]/60 p-1.5 shadow-2xl">
        <button
          type="button"
          onClick={install}
          className="flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-teal-500 px-3.5 py-2 text-xs font-extrabold text-[#0F172A] transition cursor-pointer"
        >
          <img
            src="/pwa-192x192.png"
            alt="CPB"
            className="w-5 h-5 rounded-md object-cover"
          />
          <Download className="w-3.5 h-3.5" />
          <span>Install App</span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss install prompt"
          className="p-1.5 text-slate-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (isIOS) {
    return (
      <>
        <div className="fixed bottom-20 right-4 lg:bottom-5 lg:right-5 z-50 flex items-center gap-1.5 rounded-2xl bg-[#0F172A] border border-[#0D9488]/60 p-1.5 shadow-2xl">
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-teal-500 px-3.5 py-2 text-xs font-extrabold text-[#0F172A] transition cursor-pointer"
          >
            <img
              src="/apple-touch-icon.png"
              alt="CPB"
              className="w-5 h-5 rounded-md object-cover"
            />
            <Share className="w-3.5 h-3.5" />
            <span>Install on iPhone</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss install prompt"
            className="p-1.5 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {showIOSGuide && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl text-[#0F172A]">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/apple-touch-icon.png"
                  alt="Chigan Prime Bank"
                  className="w-12 h-12 rounded-xl shadow-sm"
                />
                <div>
                  <h3 className="text-base font-extrabold">Install Chigan Prime Bank</h3>
                  <p className="text-xs text-[#475569]">Add to iPhone / iPad Home Screen</p>
                </div>
              </div>
              <ol className="mt-3 space-y-2 text-xs text-[#475569] list-decimal list-inside">
                <li>
                  Tap the <strong className="text-[#0F172A]">Share</strong> button in your Safari toolbar.
                </li>
                <li>
                  Scroll down and tap <strong className="text-[#0F172A]">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-[#0F172A]">Add</strong> to install the app icon.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#0D9488] hover:bg-teal-600 py-2.5 text-xs font-extrabold text-white transition cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
