"use client";

import dynamic from "next/dynamic";

// Swiper is loaded in the browser only, so none of its code runs while Next.js
// prerenders /about. This is what avoids the `Date.now()` prerender error.
const HistoryTimelineSwiper = dynamic(() => import("./HistoryTimelineSwiper"), {
  ssr: false,
  // Reserves roughly the timeline's height so the page doesn't jump when it loads.
  loading: () => <div aria-hidden="true" className="mt-12 min-h-96" />,
});

const HistoryTimeline = () => <HistoryTimelineSwiper />;

export default HistoryTimeline;
