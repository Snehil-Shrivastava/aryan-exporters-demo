"use client";

import { useEffect, useRef, useState } from "react";

const AboutStats = [
  {
    number: "43",
    description: "Years in Operations",
  },
  {
    number: "200",
    description: "Strong Team",
  },
  {
    number: "10",
    description: "Innovations in Products",
  },
  // {
  //   number: "200",
  //   description: "Customers Across Globe",
  // },
  // {
  //   number: "4",
  //   description: "CSR Initiatives",
  // },
];

const COUNT_DURATION = 1200; // ms — tweak to taste

// Starts fast, slows down at the end (feels like a real counter)
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const HomeAboutStats = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0); // 0 → 1

  // 1. Fire once when the section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 2. Drive the count-up with requestAnimationFrame
  useEffect(() => {
    if (!hasEntered) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / COUNT_DURATION, 1);
      setProgress(easeOutCubic(t));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered]);

  const lastIndex = AboutStats.length - 1;

  return (
    <div
      ref={sectionRef}
      // className="my-25 grid grid-cols-5 max-md:grid-cols-1 md:max-lg:grid-cols-2 max-md:gap-y-4 max-lg:gap-y-10"
      className="flex flex-wrap max-md:gap-y-4 max-lg:gap-y-10 justify-between max-xl:mt-4 mt-6"
    >
      {AboutStats.map((stats, index) => {
        const target = Number(stats.number);
        const digits = stats.number.length;

        // padStart keeps "05" as "05" and "1947" as "1947"
        const display = String(Math.floor(target * progress)).padStart(
          digits,
          "0",
        );

        return (
          <div
            key={index}
            className={`text-center flex-1 1440p:px-2 ${
              index != lastIndex
                ? "lg:max-xl:border-r 1440p:border-r border-neutral-400"
                : ""
            }`}
            // className={`text-center flex-1 lg:px-2 lg:border-r border-neutral-400`}
          >
            <h2
              className="text-brand-red text-3xl md:max-lg:text-5xl lg:max-xl:text-6xl xl:max-1440p:text-[40px] 1440p:max-2xl:text-5xl 2xl:text-6xl font-bold tabular-nums"
              aria-label={stats.number}
            >
              {display}
              {index != 0 && index != 4 ? "+" : ""}
            </h2>
            {/* <p className="text-xl xl:max-1440p:text-base lg:max-xl:text-base 1440p:text-2xl py-5 2xl:py-10 flex flex-col leading-6 1440p:max-2xl:leading-8 2xl:leading-12"> */}
            <p className="text-[10px] md:max-lg:text-base lg:max-xl:text-xl xl:max-1440p:text-sm 1440p:max-2xl:text-base 2xl:text-xl flex flex-col leading-6 1440p:max-2xl:leading-8 2xl:leading-12 pt-1.5">
              {/* {stats.description.split(" ").map((text, i) => ( */}
              <span>{stats.description}</span>
              {/* ))} */}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default HomeAboutStats;
