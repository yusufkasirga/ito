"use client";

import { useEffect, useState } from "react";
import { Analytics, track, type BeforeSend } from "@vercel/analytics/react";
import {
  HUMAN_SIGNAL_EVENTS,
  isEngaged,
  isLikelyAutomation,
  isSpamReferrer,
  shouldStartAnalytics,
} from "@/lib/bot-signals.mjs";

// Otomasyon izi taşıyan tarayıcıları (webdriver bayrağı, HeadlessChrome,
// bilinen bot kullanıcı aracıları) bir kez tespit et; bu istemcilerden gelen
// sayfa görüntüleme ve özel olaylar Web Analytics'e hiç gönderilmez.
// Sahte referansla gelen (referrer spam) ziyaretler de aynı şekilde elenir.
function automationDetected() {
  if (typeof navigator !== "undefined" && isLikelyAutomation(navigator)) return true;
  return typeof document !== "undefined" && isSpamReferrer(document.referrer);
}

const filterEvents: BeforeSend = (event) => {
  if (automationDetected()) return null;

  const url = new URL(event.url, window.location.origin);

  if (!/^\/(?:de\/)?blog\/?$/.test(url.pathname) || !url.searchParams.has("q")) {
    return event;
  }

  url.searchParams.delete("q");
  return { ...event, url: url.href };
};

const ENGAGED_KEY = "ito:engaged";

/**
 * "engaged_visit" olayı: gerçek bir okurun güçlü işareti.
 * Sekme başına bir kez, ancak hem güvenilir (isTrusted) bir kullanıcı
 * etkileşimi (kaydırma, dokunma, tıklama, tuş) olduğunda hem de sayfa en az
 * 8 sn görünür kaldığında gönderilir. Botlar genelde ikisini birden yapmaz.
 * Kişisel veri gönderilmez; yalnızca girişin yolu ve dili.
 */
function useEngagedVisit(enabled: boolean) {
  useEffect(() => {
    if (!enabled || automationDetected()) return;
    try {
      if (sessionStorage.getItem(ENGAGED_KEY)) return;
    } catch {
      // sessionStorage kapalıysa da ölçmeye devam et
    }

    let interacted = false;
    let visibleMs = 0;
    let visibleSince = document.visibilityState === "visible" ? Date.now() : 0;
    let done = false;
    const interactionEvents = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"] as const;

    function check() {
      if (done) return;
      const total = visibleMs + (visibleSince ? Date.now() - visibleSince : 0);
      if (!isEngaged({ visibleMs: total, interacted })) return;
      done = true;
      try {
        sessionStorage.setItem(ENGAGED_KEY, "1");
      } catch {}
      const path = window.location.pathname;
      const locale = path.match(/^\/(de|es|ru|ko|zh-cn)(?:\/|$)/)?.[1] ?? "en";
      track("engaged_visit", { path, locale });
      cleanup();
    }

    function onInteract(e: Event) {
      if (!e.isTrusted) return;
      interacted = true;
      check();
    }

    function onVisibility() {
      if (document.visibilityState === "visible") {
        visibleSince = Date.now();
      } else if (visibleSince) {
        visibleMs += Date.now() - visibleSince;
        visibleSince = 0;
      }
    }

    const timer = window.setInterval(check, 2000);
    interactionEvents.forEach((name) =>
      window.addEventListener(name, onInteract, { passive: true, capture: true }),
    );
    document.addEventListener("visibilitychange", onVisibility);

    function cleanup() {
      window.clearInterval(timer);
      interactionEvents.forEach((name) =>
        window.removeEventListener(name, onInteract, { capture: true }),
      );
      document.removeEventListener("visibilitychange", onVisibility);
    }

    return cleanup;
  }, [enabled]);
}

const HUMAN_KEY = "ito:human";

/**
 * Analytics'i hemen değil, ilk insan işaretinde başlatır (bkz. shouldStartAnalytics).
 * Sayfayı açıp hiçbir şeye dokunmadan kapanan botlar böylece hiç sayılmaz.
 * İşaret bir kez görüldüğünde sekme boyunca hatırlanır; sonraki sayfalarda
 * Analytics doğrudan açılır. Başlarken o anki sayfanın görüntülemesi gönderilir.
 */
function useHumanGate() {
  // <Analytics /> DOM'a bir şey çizmez, bu yüzden ilk değeri istemcide
  // sessionStorage'dan okumak hidrasyon farkı yaratmaz.
  const [ready, setReady] = useState(() => {
    if (typeof window === "undefined" || automationDetected()) return false;
    try {
      return sessionStorage.getItem(HUMAN_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (ready || automationDetected()) return;

    let visibleMs = 0;
    let visibleSince = document.visibilityState === "visible" ? Date.now() : 0;
    let done = false;

    function start(interacted: boolean) {
      if (done) return;
      const total = visibleMs + (visibleSince ? Date.now() - visibleSince : 0);
      if (!shouldStartAnalytics({ interacted, visibleMs: total })) return;
      done = true;
      try {
        sessionStorage.setItem(HUMAN_KEY, "1");
      } catch {}
      cleanup();
      setReady(true);
    }

    function onSignal(e: Event) {
      if (e.isTrusted) start(true);
    }

    function onVisibility() {
      if (document.visibilityState === "visible") {
        visibleSince = Date.now();
      } else if (visibleSince) {
        visibleMs += Date.now() - visibleSince;
        visibleSince = 0;
      }
    }

    const timer = window.setInterval(() => start(false), 2000);
    HUMAN_SIGNAL_EVENTS.forEach((name) =>
      window.addEventListener(name, onSignal, { passive: true, capture: true }),
    );
    document.addEventListener("visibilitychange", onVisibility);

    function cleanup() {
      window.clearInterval(timer);
      HUMAN_SIGNAL_EVENTS.forEach((name) =>
        window.removeEventListener(name, onSignal, { capture: true }),
      );
      document.removeEventListener("visibilitychange", onVisibility);
    }

    return cleanup;
  }, [ready]);

  return ready;
}

export default function SiteAnalytics() {
  const ready = useHumanGate();
  useEngagedVisit(ready);
  return ready ? <Analytics beforeSend={filterEvents} /> : null;
}
