"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/react";

const omitGuideQuery: BeforeSend = (event) => {
  const url = new URL(event.url, window.location.origin);

  if (!/^\/(?:de\/)?blog\/?$/.test(url.pathname) || !url.searchParams.has("q")) {
    return event;
  }

  url.searchParams.delete("q");
  return { ...event, url: url.href };
};

export default function SiteAnalytics() {
  return <Analytics beforeSend={omitGuideQuery} />;
}
