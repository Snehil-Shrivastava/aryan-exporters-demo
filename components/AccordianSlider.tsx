"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// each tag now has its own image
const slides = [
  {
    title: "Railway Bogie",
    image: "/images/Railway Bogie_Landing.webp",
    href: "/solutions/bogie",
    tags: [
      { label: "Air springs", image: "/images/brake_systems.webp" },
      {
        label: "Constant contact side bearers Brake system",
        image: "/images/brake_systems.webp",
      },
      { label: "Couplers", image: "/images/couplers.jpg" },
    ],
    subheading: "Our Portfolio",
  },
  {
    title: "Defence",
    image: "/images/Defense.webp",
    href: "/solutions/defence",
    tags: [
      { label: "Track pads", image: "/images/shelters.webp" },
      { label: "Anti-vibration mounts", image: "/images/cables.jpg" },
      { label: "Amoured vehicle suspensions", image: "/images/cables.jpg" },
      { label: "Bellows and ducts", image: "/images/cables.jpg" },
    ],
    subheading: "Our Portfolio",
  },
  {
    title: "Electrical Components",
    image: "/images/electrical_component.jpg",
    href: "/solutions/electrical-components",
    tags: [
      { label: "Pantograph", image: "/images/pantograph.jpg" },
      { label: "Wiring Harness", image: "/images/wiring_harness.jpg" },
      { label: "Grommets and bushes", image: "/images/couplers.jpg" },
    ],
    subheading: "Our Portfolio",
  },
  {
    title: "Power Electronics",
    image: "/images/Power Electronics_landing.webp",
    href: "/solutions/power-electronics",
    tags: [
      { label: "OHE", image: "/images/converters.jpg" },
      { label: "Inverters/Converts", image: "/images/inverters.jpg" },
    ],
    subheading: "Our Portfolio",
  },
  {
    title: "Smart Embedded Systems",
    image: "/images/Smart embedded system landing.webp",
    href: "/solutions/smart-embedded-systems",
    tags: [
      { label: "Rolling Stocks", image: "/images/controllers.jpg" },
      { label: "MVIS", image: "/images/sensors.jpg" },
      { label: "Onboard monitoring system", image: "/images/sensors.jpg" },
    ],
    subheading: "Our Portfolio",
  },
  {
    title: "Engineering Products",
    image: "/images/Engineering Product.webp",
    href: "/solutions/engineering-products",
    tags: [
      { label: "Rolling Stocks", image: "/images/controllers.jpg" },
      { label: "MVIS", image: "/images/sensors.jpg" },
      { label: "Onboard monitoring system", image: "/images/sensors.jpg" },
    ],
    subheading: "Our Portfolio",
  },
];

export default function ExpandingSlider() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);

  // auto move to the next slide every 4 seconds
  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      4000,
    );
    return () => clearInterval(id);
  }, [paused, active]);

  return (
    <div
      className="@container w-full lg:pb-40 lg:pt-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold xl:col-start-1 xl:row-start-1 mt-30 mb-10">
        Our Portfolio
      </h2>
      <div className="flex flex-col w-full gap-2 lg:h-[clamp(28rem,43cqw,45rem)] lg:flex-row lg:gap-2 @4xl:gap-4">
        {slides.map((slide, i) => {
          const isActive = i === active;
          const num = String(i + 1).padStart(2, "0");
          // const selectedTag = selected[i] ?? null;

          return (
            <div
              key={slide.title}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden transition-[flex-grow] duration-700 ease-in-out rounded-lg lg:basis-0 ${
                isActive
                  ? "lg:grow-10 lg:@4xl:grow-7 border border-gray-300 bg-white"
                  : "max-lg:h-20 cursor-pointer border border-gray-200 bg-white lg:grow"
              }`}
            >
              {/* COLLAPSED VIEW */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={slide.image}
                    alt=""
                    className="h-full w-full scale-110 object-cover blur-sm"
                    fill
                  />
                </div>
                <div className="absolute inset-0 bg-black/60" />
                {/* mobile (column): number + title side by side */}
                <div className="absolute inset-0 flex items-center gap-3 px-5 lg:hidden">
                  <span className="text-sm font-semibold text-white/80">
                    {num}
                  </span>
                  <span className="text-lg font-bold text-white">
                    {slide.title}
                  </span>
                </div>
                {/* lg and up (row): number on top, title written vertically */}
                <span className="absolute inset-x-0 top-4 hidden text-center text-sm font-semibold text-white/80 lg:block @6xl:top-6 @6xl:text-base">
                  {num}
                </span>
                <span className="absolute bottom-1/2 translate-y-1/2 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-lg font-bold text-white [writing-mode:vertical-rl] lg:block @6xl:text-xl">
                  {slide.title}
                </span>
              </div>

              {/* EXPANDED VIEW
                  min-w is just under the panel's final width at each size, so
                  text does not re-wrap while the panel is still growing. */}
              <div
                className={`flex h-full flex-col p-5 lg:min-w-100 transition-opacity duration-500 @4xl:min-w-125 @4xl:p-6 @6xl:min-w-160 @6xl:p-8 ${
                  isActive
                    ? "opacity-100 delay-300"
                    : "max-lg:hidden lg:opacity-0"
                }`}
              >
                {/* <span className="text-xs md:text-sm font-bold opacity-40 @6xl:text-base"> */}
                {/* {slide.subheading} */}
                {/* </span> */}
                <h2 className="mb-3 mt-2 text-xl font-bold leading-tight text-brand-red @4xl:mb-4 @4xl:mt-3 @4xl:text-2xl @6xl:mb-6 @6xl:mt-4 @6xl:text-4xl">
                  {num} {slide.title}
                </h2>

                {/* All images are stacked; only the selected one is visible.
                    This gives a smooth cross-fade and preloads every image.
                    On mobile there is no fixed card height to fill, so the
                    image needs an explicit aspect-ratio below lg. */}
                <div className="relative min-h-0 w-full aspect-16/10 lg:aspect-auto lg:flex-1">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className={`object-cover ${slide.title === "Electrical Components" ? "object-top" : ""} transition-opacity duration-500 rounded-lg select-none`}
                  />
                </div>

                {/* flex-wrap: if the tags and the link don't fit in one row,
                    the link drops under the tags instead of overflowing */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 @4xl:mt-5 @6xl:mt-6">
                  <Link
                    href={slide.href}
                    className="text-sm font-medium text-brand-blue hover:underline @6xl:text-base ml-auto"
                  >
                    see this range
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
