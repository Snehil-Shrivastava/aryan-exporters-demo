// "use client";

// import { useRef } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";

// // Register GSAP plugins
// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const timelineData = [
//   {
//     id: "iso",
//     year: "1999",
//     label: "ISO 9001, first certified",
//     text: "Currently ISO 9001:2015, certificate C899464 by DNV, valid to 17 May 2029.",
//     logo: "/images/iso.png",
//   },
//   {
//     id: "msme",
//     year: "2009",
//     label: "MSME National Award, Entrepreneurship",
//     text: "Ministry of Micro, Small and Medium Enterprises. Special Recognition Award for outstanding entrepreneurship, to Shri Ravi Sood.",
//     logo: "/images/msme.png",
//   },
//   {
//     id: "msme",
//     year: "2010",
//     label: "MSME National Award, Research and Development",
//     text: "Ministry of Micro, Small and Medium Enterprises. Special Recognition Award for research and development.",
//     logo: "/images/msme.png",
//   },
//   {
//     id: "iris",
//     year: "2025",
//     label: "IRIS certified for rolling stock",
//     text: "Register C545422 by DNV Business Assurance India, valid to 3 August 2028.",
//     logo: "/images/iris.png",
//   },
//   {
//     id: "nabl",
//     year: "2026",
//     label: "NABL laboratory accreditation",
//     text: "ISO/IEC 17025:2017 for the laboratory at the works, certificate NABLT0726UP18835, valid to 28 July 2030.",
//     logo: "/images/nabl_logo_png.png",
//   },
// ];

// const CertificatesAwards = () => {
//   const containerRef = useRef<HTMLDivElement>(null);

//   useGSAP(
//     () => {
//       const items = gsap.utils.toArray<HTMLElement>(".timeline-item");

//       // Same sequence, but the line grows along the right axis per layout:
//       // horizontal rail on xl+, vertical rail below it.
//       const build = (horizontal: boolean) => {
//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: containerRef.current,
//             start: "top 75%",
//             toggleActions: "play none none none",
//           },
//         });

//         items.forEach((item) => {
//           const node = item.querySelector(".timeline-node");
//           const logo = item.querySelector(".timeline-logo");
//           const text = item.querySelector(".timeline-text");
//           const line = item.querySelector(".timeline-line");

//           // 1. Node pops in
//           tl.fromTo(
//             node,
//             { scale: 0, opacity: 0 },
//             { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" },
//           );

//           // 2. Logo fades in and drops slightly
//           tl.fromTo(
//             logo,
//             { opacity: 0, y: -20 },
//             { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
//             "-=0.2",
//           );

//           // 3. Text fades in and slides up
//           tl.fromTo(
//             text,
//             { opacity: 0, y: 20 },
//             { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
//             "-=0.3",
//           );

//           // 4. Connector draws toward the next node
//           if (line) {
//             tl.fromTo(
//               line,
//               horizontal ? { scaleX: 0 } : { scaleY: 0 },
//               {
//                 ...(horizontal ? { scaleX: 1 } : { scaleY: 1 }),
//                 duration: 0.6,
//                 ease: "power2.inOut",
//                 transformOrigin: horizontal ? "left center" : "top center",
//               },
//               "-=0.2",
//             );
//           }
//         });
//       };

//       // Rebuilds automatically when the breakpoint is crossed
//       const mm = gsap.matchMedia();
//       mm.add("(min-width: 1280px)", () => build(true));
//       mm.add("(max-width: 1279px)", () => build(false));

//       return () => mm.revert();
//     },
//     { scope: containerRef },
//   );

//   return (
//     <div
//       ref={containerRef}
//       className="my-20 w-full overflow-hidden sm:my-30 lg:my-40"
//     >
//       <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
//         <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold capitalize">
//           Certificates and awards
//         </h2>
//         <p className="lg:flex lg:flex-col py-0 text-xs md:text-sm xl:text-xs 2xl:text-sm text-gray-600">
//           <span>
//             Proving our capabilities and being recognized for it at multiple
//             steps.&nbsp;
//           </span>
//         </p>
//       </div>

//       {/* Timeline — vertical below xl, horizontal rail on xl+ */}
//       <div className="w-full pt-10">
//         <div className="relative flex flex-col xl:flex-row xl:items-start xl:justify-between">
//           {timelineData.map((item, i) => {
//             const isLast = i === timelineData.length - 1;

//             return (
//               <div
//                 key={i}
//                 className="timeline-item grid grid-cols-[auto_1fr] gap-x-4 xl:flex xl:flex-1 xl:flex-col xl:items-center"
//               >
//                 {/* Logo — mobile: right of rail, top of content / xl: above the line */}
//                 <div className="timeline-logo relative col-start-2 row-start-1 mb-3 flex h-12 w-20 items-center justify-start opacity-0 xl:mb-6 xl:h-16 xl:w-32 xl:items-end xl:justify-center">
//                   <Image
//                     src={item.logo}
//                     alt={`${item.year} certification`}
//                     fill
//                     // sizes="(min-width: 1280px) 100px, 96px"
//                     className={`object-contain ${item.id === "nabl" ? "scale-150" : item.id === "msme" ? "scale-150" : ""}`}
//                   />
//                 </div>

//                 {/* Rail — mobile: vertical on the left / xl: horizontal row */}
//                 <div className="relative col-start-1 row-span-2 row-start-1 flex w-4 flex-col items-center xl:h-4 xl:w-full xl:flex-row xl:justify-center">
//                   <div className="timeline-node relative z-10 h-4 w-4 shrink-0 bg-[#1e3a8a] opacity-0" />
//                   {!isLast && (
//                     <div className="timeline-line w-0.5 flex-1 bg-[#1e3a8a] xl:absolute xl:left-1/2 xl:top-1/2 xl:h-0.5 xl:w-full xl:-translate-y-1/2" />
//                   )}
//                 </div>

//                 {/* Text — mobile: under logo / xl: under the line */}
//                 <div
//                   className={`timeline-text col-start-2 row-start-2 mt-2 flex w-full flex-col items-start text-left opacity-0 xl:mt-6 xl:w-48 xl:items-center xl:text-center ${
//                     isLast ? "" : "pb-10 xl:pb-0"
//                   }`}
//                 >
//                   <h3 className="text-2xl font-bold text-[#c92a2a] sm:text-3xl">
//                     {item.year}
//                   </h3>
//                   <p className="mt-2 text-sm font-medium leading-snug text-gray-800">
//                     {item.label}
//                   </p>
//                   <p className="mt-2 text-xs leading-snug text-gray-800">
//                     {item.text}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CertificatesAwards;

// -------------------------------------------------------------------------

"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, useGSAP);

const timelineData = [
  {
    id: "iso",
    year: "1999",
    label: "ISO 9001 Certified",
    // text: "Currently ISO 9001:2015, certificate C899464 by DNV, valid to 17 May 2029.",
    logo: "/images/iso.png",
  },
  {
    id: "msme",
    year: "2009",
    label: "MSME National Award, Entrepreneurship",
    // text: "Ministry of Micro, Small and Medium Enterprises. Special Recognition Award for outstanding entrepreneurship, to Shri Ravi Sood.",
    logo: "/images/msme.png",
  },
  {
    id: "msme",
    year: "2010",
    label: "MSME National Award, Research and Development",
    // text: "Ministry of Micro, Small and Medium Enterprises. Special Recognition Award for research and development.",
    logo: "/images/msme.png",
  },
  {
    id: "iris",
    year: "2025",
    label: "IRIS Certified for Rolling Stock",
    // text: "Register C545422 by DNV Business Assurance India, valid to 3 August 2028.",
    logo: "/images/iris.png",
  },
  {
    id: "nabl",
    year: "2026",
    label: "NABL Laboratory Accreditation",
    // text: "ISO/IEC 17025:2017 for the laboratory at the works, certificate NABLT0726UP18835, valid to 28 July 2030.",
    logo: "/images/nabl_logo_png.png",
  },
  {
    id: "zed",
    year: "2026",
    label: "ZED Certified",
    // text: "ISO/IEC 17025:2017 for the laboratory at the works, certificate NABLT0726UP18835, valid to 28 July 2030.",
    logo: "/images/ZED-Logos-05.png",
  },
];

const CertificatesAwards = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");

      // Same sequence, but the line grows along the right axis per layout:
      // horizontal rail on xl+, vertical rail below it.
      const build = (horizontal: boolean) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });

        items.forEach((item) => {
          const node = item.querySelector(".timeline-node");
          const logo = item.querySelector(".timeline-logo");
          const text = item.querySelector(".timeline-text");
          const line = item.querySelector(".timeline-line");

          // 1. Node pops in
          tl.fromTo(
            node,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" },
          );

          // 2. Logo fades in and drops slightly
          tl.fromTo(
            logo,
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.2",
          );

          // 3. Text fades in and slides up
          tl.fromTo(
            text,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.3",
          );

          // 4. Connector draws toward the next node
          if (line) {
            tl.fromTo(
              line,
              horizontal ? { scaleX: 0 } : { scaleY: 0 },
              {
                ...(horizontal ? { scaleX: 1 } : { scaleY: 1 }),
                duration: 0.6,
                ease: "power2.inOut",
                transformOrigin: horizontal ? "left center" : "top center",
              },
              "-=0.2",
            );
          }
        });
      };

      // Rebuilds automatically when the breakpoint is crossed
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1280px)", () => build(true));
      mm.add("(max-width: 1279px)", () => build(false));

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="my-20 w-full overflow-hidden sm:my-30 lg:my-40"
    >
      <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
        <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold capitalize">
          Certificates and awards
        </h2>
        <p className="lg:flex lg:flex-col py-0 text-xs md:text-sm xl:text-xs 2xl:text-base text-gray-600">
          <span>
            Proving our capabilities and being recognized for it at multiple
            steps.&nbsp;
          </span>
        </p>
      </div>

      {/* Timeline — vertical below xl, horizontal rail on xl+ */}
      <div className="w-full pt-10">
        <div className="relative flex flex-col xl:flex-row xl:items-start xl:justify-between">
          {timelineData.map((item, i) => {
            const isLast = i === timelineData.length - 1;

            return (
              <div
                key={i}
                className="timeline-item grid grid-cols-[auto_1fr] gap-x-4 xl:flex xl:flex-1 xl:flex-col xl:items-center"
              >
                {/* Logo — mobile: right of rail, top of content / xl: above the line */}
                <div className="timeline-logo relative col-start-2 row-start-1 mb-3 flex h-12 w-20 items-center justify-start opacity-0 xl:mb-6 xl:h-16 xl:w-32 xl:items-end xl:justify-center">
                  <Image
                    src={item.logo}
                    alt={`${item.year} certification`}
                    fill
                    // sizes="(min-width: 1280px) 100px, 96px"
                    className={`object-contain ${item.id === "nabl" ? "scale-150" : item.id === "msme" ? "scale-150" : item.id === "zed" ? "scale-130" : ""}`}
                  />
                </div>

                {/* Rail — mobile: vertical on the left / xl: horizontal row */}
                <div className="relative col-start-1 row-span-2 row-start-1 flex w-4 flex-col items-center pt-4 xl:h-4 xl:w-full xl:flex-row xl:justify-center xl:pt-0">
                  <div className="timeline-node relative z-10 h-4 w-4 shrink-0 bg-[#1e3a8a] opacity-0" />
                  {!isLast && (
                    <div className="timeline-line -mb-4 w-0.5 flex-1 bg-[#1e3a8a] xl:mb-0 xl:absolute xl:left-1/2 xl:top-1/2 xl:h-0.5 xl:w-full xl:-translate-y-1/2" />
                  )}
                </div>

                {/* Text — mobile: under logo / xl: under the line */}
                <div
                  className={`timeline-text col-start-2 row-start-2 mt-2 flex w-full flex-col items-start text-left opacity-0 xl:mt-6 xl:w-48 xl:items-center xl:text-center ${
                    isLast ? "" : "pb-10 xl:pb-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold text-[#c92a2a] sm:text-3xl">
                    {item.year}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-snug text-gray-800">
                    {item.label}
                  </p>
                  {/* <p className="mt-2 text-xs leading-snug text-gray-800">
                    {item.text}
                  </p> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CertificatesAwards;
