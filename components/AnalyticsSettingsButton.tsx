"use client";

import { ANALYTICS_SETTINGS_EVENT } from "@/lib/analyticsConsent";

export default function AnalyticsSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(ANALYTICS_SETTINGS_EVENT))}
      className="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
    >
      Thay đổi lựa chọn analytics
    </button>
  );
}
