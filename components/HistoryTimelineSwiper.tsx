// "use client";

// import { useEffect, useRef } from "react";
// import type { Swiper as SwiperInstance } from "swiper";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { FreeMode, Mousewheel } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/free-mode";

// type Milestone = { year: number; text: string };

// const MILESTONES: Milestone[] = [
//   {
//     year: 1983,
//     text: "Established at Lucknow, by Shri Ravi Sood.",
//   },
//   { year: 1983, text: "Began supplying Indian Railways and OEM Telco." },
//   {
//     year: 1995,
//     text: "First to develop the coaching rubber spring for Indian Railways. Drawing and design approved by RDSO.",
//   },
//   // {
//   //   year: 1996,
//   //   text: "First to develop the lower rubber washer for metre gauge coaches.",
//   // },
//   {
//     year: 1997,
//     text: "Developed the high-performance elastomeric pad and were the first to take it through approval.",
//   },
//   {
//     year: 1999,
//     text: "A long-life elastomeric pad passed one million cycles on fatigue test at the RDSO laboratory. ISO 9002:1994 accreditation, the first Indian railway rubber products manufacturer to hold it.",
//   },
//   {
//     year: 2001,
//     text: "First to develop an all-rubber, moulded, one-piece seamless traction motor bush.",
//   },
//   { year: 2002, text: "ISO 9001:2000 accreditation." },
//   {
//     year: 2003,
//     text: "First to develop Spring Pad (Happy Pad) based o thermoplastic polyurethane for Locomotives.",
//   },
//   {
//     year: 2005,
//     text: "Introduction of Constant Contact Side Bearer based on cast polyurethane rings and forged housing to reduce coil spring breakage in wagons.",
//   },
//   {
//     year: 2009,
//     text: "MSME National Award, Special Recognition for outstanding entrepreneurship, to Shri Ravi Sood.",
//   },
//   {
//     year: 2010,
//     text: "MSME National Award, Special Recognition for research and development.",
//   },
//   {
//     year: 2012,
//     text: "Developed castable polyurethane upper and lower washers addressing axle box decanting, wheel grazing and lower spring seat damage.",
//   },
//   {
//     year: 2014,
//     text: "Developed the long-life buffer assembly for broad gauge locomotives.",
//   },
//   {
//     year: 2015,
//     text: "Developed a suspension mount for the Indian Navy, Visakhapatnam.",
//   },
//   { year: 2016, text: "Vendor approval from GE Global Sourcing India." },
//   {
//     year: 2017,
//     text: "Developed the rubber spring assembly for the WDG4 locomotive.",
//   },
//   {
//     year: 2018,
//     text: "Indigenous development of the air spring assembly for passenger coaches, under Make in India.",
//   },
//   {
//     year: 2019,
//     text: "Developed high-capacity RF-8 and RF-9 rubber pads for high-capacity draft gear.",
//   },
//   {
//     year: 2021,
//     text: "Approval of rubber-to-metal bonded items for Cape Gauge, through MFC, for Mozambique.",
//   },
//   { year: 2022, text: "Approval of the 180 kN capacity air spring assembly." },
//   { year: 2025, text: "IRIS certification for rolling stock." },
//   {
//     year: 2026,
//     text: "NABL accreditation for the laboratory, to ISO/IEC 17025:2017.",
//   },
// ];

// // After the last milestone comes a gap (null), then the timeline wraps back
// // round to the first milestone.
// const SLIDES: (Milestone | null)[] = [...MILESTONES, null];
// // Width of that gap, compared with one milestone.
// const GAP_WIDTH = 1.5;
// // Three copies in a row. The view stays around the middle one, and jumping by
// // exactly one copy is invisible, which makes the loop endless. (Swiper's own
// // loop option jumps visibly when slides have different widths.)
// const TRACK = [...SLIDES, ...SLIDES, ...SLIDES];

// // Auto-scroll speed in pixels per second.
// const SCROLL_SPEED = 100;
// // How long to wait after a drag or wheel before scrolling on its own again.
// // Long enough for the glide after a flick to finish.
// const RESUME_DELAY_MS = 1200;

// // Long dashes cut out of the normal line. "round" fits a whole number of dashes
// // into each slide, so they stay even where one slide meets the next.
// const DASHED_LINE =
//   "[mask-image:linear-gradient(to_right,transparent_20%,black_20%,black_80%,transparent_80%)] [mask-size:24px_100%] [mask-repeat:round]";

// // Moves the view back into the middle copy once it has left it.
// const keepInMiddle = (swiper: SwiperInstance) => {
//   const copyWidth = swiper.slidesGrid[SLIDES.length];
//   const position = -swiper.translate;
//   let shift = 0;
//   if (position < copyWidth) shift = copyWidth;
//   else if (position >= 2 * copyWidth) shift = -copyWidth;
//   if (!shift) return;
//   swiper.setTransition(0);
//   swiper.setTranslate(swiper.translate - shift);
// };

// const HistoryTimelineSwiper = () => {
//   const swiperRef = useRef<SwiperInstance | null>(null);
//   // Refs rather than state, so that pausing never re-renders the slides.
//   const isHeld = useRef(false);
//   const resumeAt = useRef(0);

//   const pauseBriefly = () => {
//     resumeAt.current = performance.now() + RESUME_DELAY_MS;
//   };

//   useEffect(() => {
//     // Listen on the window: a drag can end outside the timeline.
//     const release = () => {
//       if (!isHeld.current) return;
//       isHeld.current = false;
//       pauseBriefly();
//     };
//     window.addEventListener("pointerup", release);
//     window.addEventListener("pointercancel", release);

//     // People who ask their device for less motion get a still timeline.
//     const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

//     let frame = 0;
//     let last = performance.now();

//     const tick = (now: number) => {
//       frame = requestAnimationFrame(tick);
//       // Capped, so returning to a background tab doesn't cause a jump.
//       const elapsed = Math.min(now - last, 50);
//       last = now;

//       const swiper = swiperRef.current;
//       if (!swiper || swiper.destroyed || reducedMotion.matches) return;
//       if (isHeld.current || now < resumeAt.current) return;

//       // A click during a glide can leave this flag stuck on.
//       swiper.animating = false;

//       keepInMiddle(swiper);
//       swiper.setTransition(0);
//       swiper.setTranslate(swiper.translate - (SCROLL_SPEED * elapsed) / 1000);
//     };
//     frame = requestAnimationFrame(tick);

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("pointerup", release);
//       window.removeEventListener("pointercancel", release);
//     };
//   }, []);

//   return (
//     <div
//       className="mt-12"
//       // Holding the mouse button or a finger down stops it; so does dragging.
//       onPointerDown={() => {
//         isHeld.current = true;
//       }}
//       onWheel={pauseBriefly}
//     >
//       <Swiper
//         modules={[FreeMode, Mousewheel]}
//         onSwiper={(swiper) => {
//           swiperRef.current = swiper;
//         }}
//         // Drag with the mouse or swipe with a finger, and let it glide.
//         freeMode
//         grabCursor
//         // Begin at 1983 in the middle copy.
//         initialSlide={SLIDES.length}
//         // Before a drag or after a wheel scroll, make sure there's room both ways.
//         onTouchStart={keepInMiddle}
//         onScroll={keepInMiddle}
//         // The regular mouse wheel scrolls the timeline sideways.
//         mousewheel={{ sensitivity: 1 }}
//         // Each slide sets its own width, because the gap is wider than the rest.
//         slidesPerView="auto"
//         // Milestones visible at once. The decimals on small screens show a peek
//         // of the next one so it's obvious you can scroll.
//         className="select-none [--per-view:1.4] sm:[--per-view:2.4] lg:[--per-view:4]"
//       >
//         {TRACK.map((m, i) => (
//           <SwiperSlide
//             key={i}
//             style={{
//               // Swiper forces slides to 100% height; we want natural height.
//               height: "auto",
//               width: `calc(100% / var(--per-view) * ${m ? 1 : GAP_WIDTH})`,
//             }}
//             // Screen readers only get the middle copy.
//             aria-hidden={
//               !m || i < SLIDES.length || i >= 2 * SLIDES.length
//                 ? true
//                 : undefined
//             }
//           >
//             {/* Image (placeholder for now). The gap has an unseen one, sized as
//                 for a single milestone so that its line sits at the same height. */}
//             <div
//               className="px-3 lg:px-4"
//               style={m ? undefined : { width: `${100 / GAP_WIDTH}%` }}
//             >
//               <div
//                 className={`aspect-4/3 w-full rounded-lg bg-[#9b2527] ${
//                   m ? "" : "invisible"
//                 }`}
//               />
//             </div>

//             {/* Dot, with the line running through it. The line starts at the 1983
//                 dot, and after 2026 turns dashed and then stops, leaving blank. */}
//             <div
//               aria-hidden="true"
//               className="relative my-6 flex h-3 justify-center"
//             >
//               {m ? (
//                 <>
//                   <span
//                     className={`absolute right-0 top-[5.5px] h-px bg-brand-red/60 ${
//                       i % SLIDES.length === 0 ? "w-1/2" : "w-full"
//                     }`}
//                   />
//                   <span className="relative z-10 h-3 w-3 shrink-0 rounded-full bg-brand-blue" />
//                 </>
//               ) : (
//                 <span
//                   className={`absolute left-0 top-[5.5px] h-px w-2/3 bg-brand-red/60 ${DASHED_LINE}`}
//                 />
//               )}
//             </div>

//             {/* Year badge + text (nothing for the gap) */}
//             {m && (
//               <div className="flex flex-col items-center gap-3 px-3 text-center lg:px-4">
//                 <span className="rounded-md bg-[#9b2527] px-3 py-1.5 text-lg font-bold leading-none text-white">
//                   {m.year}
//                 </span>
//                 <p className="max-w-[16rem] text-sm leading-relaxed text-gray-800">
//                   {m.text}
//                 </p>
//               </div>
//             )}
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default HistoryTimelineSwiper;

// --------------------------------------------------------------

"use client";

import { useEffect, useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

type Milestone = { year: number; text: string };

const MILESTONES: Milestone[] = [
  {
    year: 1983,
    text: "Established at Lucknow, by Shri Ravi Sood.",
  },
  { year: 1983, text: "Began supplying Indian Railways and OEM Telco." },
  {
    year: 1995,
    text: "First to develop the coaching rubber spring for Indian Railways. Drawing and design approved by RDSO.",
  },
  // {
  //   year: 1996,
  //   text: "First to develop the lower rubber washer for metre gauge coaches.",
  // },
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
    text: "First to develop Spring Pad (Happy Pad) based o thermoplastic polyurethane for Locomotives.",
  },
  {
    year: 2005,
    text: "Introduction of Constant Contact Side Bearer based on cast polyurethane rings and forged housing to reduce coil spring breakage in wagons.",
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

// After the last milestone comes a gap (null), then the timeline wraps back
// round to the first milestone.
const SLIDES: (Milestone | null)[] = [...MILESTONES, null];
// Width of that gap, compared with one milestone.
const GAP_WIDTH = 1.5;
// Three copies in a row. The view stays around the middle one, and jumping by
// exactly one copy is invisible, which makes the loop endless. (Swiper's own
// loop option jumps visibly when slides have different widths.)
const TRACK = [...SLIDES, ...SLIDES, ...SLIDES];

// Auto-scroll speed in pixels per second.
const SCROLL_SPEED = 100;
// How long to wait after a drag or wheel before scrolling on its own again.
// Long enough for the glide after a flick to finish.
const RESUME_DELAY_MS = 1200;

// Long dashes cut out of the normal line. "round" fits a whole number of dashes
// into each slide, so they stay even where one slide meets the next.
const DASHED_LINE =
  "[mask-image:linear-gradient(to_right,transparent_20%,black_20%,black_80%,transparent_80%)] [mask-size:24px_100%] [mask-repeat:round]";

// Moves the view back into the middle copy once it has left it.
const keepInMiddle = (swiper: SwiperInstance) => {
  const copyWidth = swiper.slidesGrid[SLIDES.length];
  const position = -swiper.translate;
  let shift = 0;
  if (position < copyWidth) shift = copyWidth;
  else if (position >= 2 * copyWidth) shift = -copyWidth;
  if (!shift) return;
  swiper.setTransition(0);
  swiper.setTranslate(swiper.translate - shift);
};

const HistoryTimelineSwiper = () => {
  const swiperRef = useRef<SwiperInstance | null>(null);
  // Refs rather than state, so that pausing never re-renders the slides.
  const isHeld = useRef(false);
  const resumeAt = useRef(0);

  const pauseBriefly = () => {
    resumeAt.current = performance.now() + RESUME_DELAY_MS;
  };

  useEffect(() => {
    // Listen on the window: a drag can end outside the timeline.
    const release = () => {
      if (!isHeld.current) return;
      isHeld.current = false;
      pauseBriefly();
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);

    // People who ask their device for less motion get a still timeline.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // Capped, so returning to a background tab doesn't cause a jump.
      const elapsed = Math.min(now - last, 50);
      last = now;

      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed || reducedMotion.matches) return;
      if (isHeld.current || now < resumeAt.current) return;

      // A click during a glide can leave this flag stuck on.
      swiper.animating = false;

      keepInMiddle(swiper);
      swiper.setTransition(0);
      swiper.setTranslate(swiper.translate - (SCROLL_SPEED * elapsed) / 1000);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  return (
    <div
      className="mt-12"
      // Holding the mouse button or a finger down stops it; so does dragging.
      onPointerDown={() => {
        isHeld.current = true;
      }}
      onWheel={pauseBriefly}
    >
      <Swiper
        modules={[FreeMode, Mousewheel]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        // Drag with the mouse or swipe with a finger, and let it glide.
        freeMode
        grabCursor
        // Begin at 1983 in the middle copy.
        initialSlide={SLIDES.length}
        // Before a drag or after a wheel scroll, make sure there's room both ways.
        onTouchStart={keepInMiddle}
        onScroll={keepInMiddle}
        // The regular mouse wheel scrolls the timeline sideways.
        mousewheel={{ sensitivity: 1 }}
        // Each slide sets its own width, because the gap is wider than the rest.
        slidesPerView="auto"
        // Milestones visible at once. The decimals on small screens show a peek
        // of the next one so it's obvious you can scroll.
        className="select-none [--per-view:1.4] sm:[--per-view:2.4] lg:[--per-view:4] 1440p:[--per-view:5]"
      >
        {TRACK.map((m, i) => (
          <SwiperSlide
            key={i}
            style={{
              // Swiper forces slides to 100% height; we want natural height.
              height: "auto",
              width: `calc(100% / var(--per-view) * ${m ? 1 : GAP_WIDTH})`,
            }}
            // Screen readers only get the middle copy.
            aria-hidden={
              !m || i < SLIDES.length || i >= 2 * SLIDES.length
                ? true
                : undefined
            }
          >
            {/* Image (placeholder for now). The gap has an unseen one, sized as
                for a single milestone so that its line sits at the same height. */}
            <div
              className="px-3 lg:px-4"
              style={m ? undefined : { width: `${100 / GAP_WIDTH}%` }}
            >
              <div
                className={`aspect-4/3 w-full rounded-lg bg-[#9b2527] ${
                  m ? "" : "invisible"
                }`}
              />
            </div>

            {/* Dot, with the line running through it. The line starts at the 1983
                dot, and after 2026 turns dashed and then stops, leaving blank. */}
            <div
              aria-hidden="true"
              className="relative my-6 flex h-3 justify-center"
            >
              {m ? (
                <>
                  <span
                    className={`absolute right-0 top-[5.5px] h-px bg-brand-red/60 ${
                      i % SLIDES.length === 0 ? "w-1/2" : "w-full"
                    }`}
                  />
                  <span className="relative z-10 h-3 w-3 shrink-0 rounded-full bg-brand-blue" />
                </>
              ) : (
                <span
                  className={`absolute left-0 top-[5.5px] h-px w-2/3 bg-brand-red/60 ${DASHED_LINE}`}
                />
              )}
            </div>

            {/* Year badge + text (nothing for the gap) */}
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
