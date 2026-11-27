"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import {
  ANALYTICS_CONSENT_KEY,
  ANALYTICS_SETTINGS_EVENT,
} from "@/lib/analyticsConsent";

type Consent = "accepted" | "rejected" | "pending" | null;
type ConsentChoice = Exclude<Consent, null | "pending">;
const CONSENT_CHANGE_EVENT = "xoanenanh:analytics-consent-change";
let settingsOpen = false;
let sessionConsent: ConsentChoice | null = null;

function getConsentSnapshot(): Consent {
  if (typeof window === "undefined") return null;
  if (settingsOpen) return "pending";
  if (sessionConsent) return sessionConsent;

  try {
    const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return saved === "accepted" || saved === "rejected" ? saved : "pending";
  } catch {
    return "pending";
  }
}

function subscribeToConsent(onChange: () => void) {
  const openSettings = () => {
    settingsOpen = true;
    onChange();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === ANALYTICS_CONSENT_KEY || event.key === null) {
      sessionConsent = null;
      onChange();
    }
  };

  window.addEventListener(ANALYTICS_SETTINGS_EVENT, openSettings);
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(ANALYTICS_SETTINGS_EVENT, openSettings);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerConsentSnapshot(): null {
  return null;
}

export default function AnalyticsConsent() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );

  function choose(value: ConsentChoice) {
    let persisted = true;
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch {
      // The choice still applies for this page session.
      persisted = false;
    }
    sessionConsent = persisted ? null : value;
    settingsOpen = false;
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    if (value === "rejected") window.location.reload();
  }

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-EE8LTNJH9H"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EE8LTNJH9H');`}
          </Script>
          <Analytics />
        </>
      )}

      {consent === "pending" && (
        <aside
          role="region"
          aria-label="Tùy chọn phân tích truy cập"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:flex sm:items-center sm:gap-6"
        >
          <p className="flex-1 text-sm leading-6 text-slate-700">
            Bạn có muốn bật Google Analytics và Vercel Analytics để giúp cải thiện
            trang web không? Việc xử lý ảnh không phụ thuộc vào lựa chọn này. {" "}
            <Link href="/privacy" className="font-medium text-blue-700 underline">
              Xem chính sách
            </Link>
          </p>
          <div className="mt-4 flex shrink-0 flex-wrap gap-2 sm:mt-0">
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Từ chối
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Đồng ý
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
