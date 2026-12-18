"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

type Milestone = { year: number; text: string };

const MILESTONES: Milestone[] = [
  {
    year: 1983,
    text: "Established at Lucknow, manufacturing a single product.",
  },
  { year: 1983, text: "Began supplying Indian Railways and OEM Telco." },
  {
    year: 1995,
    text: "First to develop the coaching rubber spring for Indian Railways. Drawing and design approved by RDSO.",
  },
  {
    year: 1996,
    text: "First to develop the lower rubber washer for metre gauge coaches.",
  },
  {
    year: 1997,
    text: "Developed the high-performance elastomeric pad and were the first to take it through approval.",
  },
  {
    year: 1999,
    text: "A long-life elastomeric pad passed one million cycles on fatigue test at the RDSO laboratory. ISO 9002:1994 accreditation, the first Indian railway rubber products manufacturer to hold it.",
  },
  {
    year: 2001,
    text: "First to develop an all-rubber, moulded, one-piece seamless traction motor bush.",
  },
  { year: 2002, text: "ISO 9001:2000 accreditation." },
  {
    year: 2003,
    text: "First to develop the thermoplastic polyurethane spring pad for Indian Railways locomotives.",
  },
  {
    year: 2005,
    text: "First to develop the thermoplastic polyurethane spring pad for Indian Railways locomotives.",
  },
  {
    year: 2009,
    text: "MSME National Award, Special Recognition for outstanding entrepreneurship, to Shri Ravi Sood.",
  },
  {
    year: 2010,
    text: "MSME National Award, Special Recognition for research and development.",
  },
  {
    year: 2012,
    text: "Developed castable polyurethane upper and lower washers addressing axle box decanting, wheel grazing and lower spring seat damage.",
  },
  {
    year: 2014,
    text: "Developed the long-life buffer assembly for broad gauge locomotives.",
  },
  {
    year: 2015,
    text: "Developed a suspension mount for the Indian Navy, Visakhapatnam.",
  },
  { year: 2016, text: "Vendor approval from GE Global Sourcing India." },
  {
    year: 2017,
    text: "Developed the rubber spring assembly for the WDG4 locomotive.",
  },
  {
    year: 2018,
    text: "Indigenous development of the air spring assembly for passenger coaches, under Make in India.",
  },
  {
    year: 2019,
    text: "Developed high-capacity RF-8 and RF-9 rubber pads for high-capacity draft gear.",
  },
  {
    year: 2021,
    text: "Approval of rubber-to-metal bonded items for Cape Gauge, through MFC, for Mozambique.",
  },
  { year: 2022, text: "Approval of the 180 kN capacity air spring assembly." },
  { year: 2025, text: "IRIS certification for rolling stock." },
  {
    year: 2026,
    text: "NABL accreditation for the laboratory, to ISO/IEC 17025:2017.",
  },
];

// After the last milestone come three empty dots (null), then the timeline
// wraps back round to the first milestone.
const BLANK_DOTS = 3;
const SLIDES: (Milestone | null)[] = [
  ...MILESTONES,
  ...Array.from({ length: BLANK_DOTS }, () => null),
];

const HistoryTimelineSwiper = () => {
  return (
    <div className="mt-12">
      <Swiper
        modules={[FreeMode, Mousewheel]}
        // Drag with the mouse or swipe with a finger, and let it glide.
        freeMode
        grabCursor
        // Endless loop: after the empty dots, it wraps back to the first milestone.
        loop
        // The regular mouse wheel scrolls the timeline sideways.
        mousewheel={{ sensitivity: 1 }}
        // Number of milestones visible at once. The decimals on small
        // screens show a peek of the next one so it's obvious you can scroll.
        slidesPerView={1.4}
        breakpoints={{
          640: { slidesPerView: 2.4 },
          1024: { slidesPerView: 4 },
        }}
        className="select-none"
      >
        {SLIDES.map((m, i) => (
          <SwiperSlide
            key={m ? `${m.year}-${i}` : `blank-${i}`}
            // Swiper forces slides to 100% height; we want natural height.
            style={{ height: "auto" }}
            aria-hidden={m ? undefined : true}
          >
            {/* Image (placeholder for now). Blank dots keep the same height, unseen. */}
            <div className="px-3 lg:px-4">
              <div
                className={`aspect-4/3 w-full rounded-lg bg-[#9b2527] ${
                  m ? "" : "invisible"
                }`}
              />
            </div>

            {/* Dot, with the line running through it. The line is full width on
                every slide so it stays unbroken all the way round the loop. */}
            <div
              aria-hidden="true"
              className="relative my-6 flex h-3 justify-center"
            >
              <span className="absolute left-0 top-[5.5px] h-px w-full bg-brand-red/60" />
              <span className="relative z-10 h-3 w-3 shrink-0 rounded-full bg-brand-blue" />
            </div>

            {/* Year badge + text (nothing for the blank dots) */}
            {m && (
              <div className="flex flex-col items-center gap-3 px-3 text-center lg:px-4">
                <span className="rounded-md bg-[#9b2527] px-3 py-1.5 text-lg font-bold leading-none text-white">
                  {m.year}
                </span>
                <p className="max-w-[16rem] text-sm leading-relaxed text-gray-800">
                  {m.text}
                </p>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HistoryTimelineSwiper;
