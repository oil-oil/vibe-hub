"use client";

import { useEffect } from "react";
import { classifyReferrer } from "./attribution";

const SESSION_FLAG = "vh_ai_ref_logged";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function AiReferralTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_FLAG)) return;

      const url = new URL(window.location.href);
      const queryMedium = url.searchParams.get("utm_medium");
      const querySource = url.searchParams.get("utm_source");

      let aiSource: string | null = null;
      if (queryMedium === "ai_referral" && querySource) {
        aiSource = querySource;
      } else {
        const ref = classifyReferrer(document.referrer, window.location.origin);
        if (ref?.utm_medium === "ai_referral") {
          aiSource = ref.utm_source;
        }
      }

      if (!aiSource) return;
      sessionStorage.setItem(SESSION_FLAG, aiSource);

      const send = () => {
        if (typeof window.gtag === "function") {
          window.gtag("event", "ai_referral_visit", {
            ai_source: aiSource,
            utm_medium: "ai_referral",
            landing_page: window.location.pathname,
          });
          return true;
        }
        return false;
      };

      if (!send()) {
        const timer = window.setTimeout(send, 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage or URL errors in restricted WebViews.
    }
    return undefined;
  }, []);

  return null;
}
