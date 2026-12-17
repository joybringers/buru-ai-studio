"use client";
import { useEffect, useState } from "react";

export default function SafariBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Already running as installed PWA
    if ((navigator as Navigator & { standalone?: boolean }).standalone) return;
    // User dismissed before
    try { if (localStorage.getItem("safari-banner-dismissed")) return; } catch {}

    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua);
    // CriOS = Chrome, FxiOS = Firefox, EdgiOS = Edge, OPiOS = Opera on iOS
    const isNonSafari = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);

    if (isIOS && isNonSafari) setShow(true);
  }, []);

  if (!show) return null;

  function dismiss() {
    setShow(false);
    try { localStorage.setItem("safari-banner-dismissed", "1"); } catch {}
  }

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-50 flex items-start gap-3 rounded-2xl p-4 shadow-2xl"
      style={{
        background: "rgba(13,15,32,0.97)",
        border: "1px solid rgba(106,76,255,0.35)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      {/* Safari icon */}
      <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: "rgba(106,76,255,0.15)" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#A88FFF" strokeWidth="1.5"/>
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="#A88FFF" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M15.5 8.5l-5 2.5-2.5 5 5-2.5 2.5-5Z" fill="#A88FFF"/>
          <circle cx="12" cy="12" r="1" fill="#090B1A"/>
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white leading-tight">
          Install BuruStudio as an app
        </p>
        <p className="text-xs mt-1 leading-relaxed" style={{ color: "#8B94C8" }}>
          Open this page in <strong className="text-white">Safari</strong>, then tap
          the Share button and choose <strong className="text-white">"Add to Home Screen"</strong>.
        </p>
      </div>

      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors"
        style={{ background: "rgba(255,255,255,0.06)", color: "#4A5280" }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
