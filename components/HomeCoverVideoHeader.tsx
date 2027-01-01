"use client";

import BackgroundVideo from "next-video/background-video";
import homeHeaderVideo from "@/videos/Aryan Exporters Corporate (Website).mp4";

const HomeCoverVideoHeader = () => {
  const scrollToNext = () => {
    document
      .getElementById("about-us")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <section
      className="
        relative font-montserrat flex flex-col w-full lg:mb-20 overflow-hidden bg-black
        min-h-[calc(100svh-var(--header-h,88px))]
        md:min-h-0 md:aspect-video
      "
    >
      {/* Background video + dark overlay */}
      <div className="absolute inset-0 z-0">
        <BackgroundVideo
          src={homeHeaderVideo}
          className="h-full w-full object-cover [&_video]:h-full [&_video]:w-full [&_video]:object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-1 flex-col w-full max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Top Left Tag */}

        {/* Center Text */}
        <div className="flex-[0.6] flex flex-col items-center justify-center text-center mt-12 md:mt-0">
          <h1 className="text-5xl lg:text-6xl xl:text-[80px] 2xl:text-[120px] font-bold text-white mb-6 leading-[1.1] tracking-tight">
            A Global Engineering <br className="hidden md:block" />
            Solutions Provider
          </h1>
          <p className="max-lg:text-sm xl:text-lg 2xl:text-2xl text-white font-light max-w-4xl tracking-wide">
            in Polymers and Thermoplastics, with Proven Expertise in the
            Railways.
          </p>
        </div>

        {/* Scroll to Explore Indicator */}
        <button
          type="button"
          onClick={scrollToNext}
          aria-label="Scroll to next section"
          className="flex-[0.4] flex flex-col items-center justify-center gap-3 pb-8 text-white mt-auto cursor-pointer bg-transparent border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-lg"
        >
          {/* <div className="flex-[0.4] flex flex-col items-center justify-center gap-3 pb-8 text-white mt-auto"> */}
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
          </div>
          <span className="text-sm font-medium tracking-wider">
            Scroll to Explore
          </span>
          {/* </div> */}
        </button>
      </div>
    </section>
  );
};

export default HomeCoverVideoHeader;
