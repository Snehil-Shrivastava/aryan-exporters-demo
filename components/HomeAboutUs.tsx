import homeAboutImg from "@/public/images/About Us - Home-optimized.webp";
import logo from "@/public/aryan_exporters_logo.svg";
import Image from "next/image";
import HomeAboutStats from "./HomeAboutStats";
import Link from "next/link";

const HomeAboutUs = () => {
  return (
    // <section className="my-16 sm:my-20 xl:my-30">
    //   <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-15 gap-y-5 2xl:gap-y-8">
    //     {/* ---------------------------------- title ---------------------------------- */}
    //     <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold xl:col-start-1 xl:row-start-1">
    //       About Us
    //     </h2>

    //     {/* -------------------------------- logo lockup ------------------------------- */}
    //     <div className="flex items-center gap-3 md:gap-5 xl:col-start-1 xl:row-start-2">
    //       <Image src={logo} alt="" className="shrink-0 w-6 md:w-10 2xl:w-12" />
    //       <h2 className="flex flex-col font-mirano font-bold uppercase text-brand-blue text-xs md:text-base lg:text-lg 2xl:text-xl leading-2.5 md:leading-4 2xl:leading-5 tracking-wider">
    //         <span>aryan exporters</span>
    //         <span>pvt ltd.</span>
    //       </h2>
    //     </div>

    //     {/* ---------------------------------- image ---------------------------------- */}
    //     {/* below xl: sits directly under the logo lockup */}
    //     {/* xl+: right column, spanning all rows -> full column height */}
    //     <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg sm:aspect-video xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:aspect-auto xl:h-full">
    //       <Image
    //         src={homeAboutImg}
    //         alt=""
    //         fill
    //         sizes="(min-width: 1280px) 50vw, 100vw"
    //         className="object-cover object-[center_60%]"
    //       />
    //     </div>

    //     {/* -------------------------- body copy + cta -------------------------- */}
    //     <div className="flex flex-col items-start gap-6 2xl:gap-8 xl:col-start-1 xl:row-start-3">
    //       <div className="flex flex-col gap-3.5 text-xs md:text-sm lg:text-base 2xl:text-lg leading-relaxed">
    //         <p>
    //           Aryan Exporters started in Lucknow in 1983 with one rubber product
    //           and one customer. The works now covers more than 6,000 square
    //           metres, with its own mixing, moulding, tool room, polyurethane
    //           plant and laboratory, and the catalogue runs past a hundred parts
    //           for railways, defence, industry and road.
    //         </p>
    //         <p>
    //           What changed along the way is what we get asked for. It used to be
    //           a part made to a drawing. More often now it is a problem:
    //           something failing in service, something that has to be made in
    //           India, something nobody here has built before. We kept the
    //           factory, and built the engineering around it.
    //         </p>
    //       </div>

    //       <Link
    //         // type="button"
    //         href="/about"
    //         className="rounded-full bg-brand-red px-4 lg:px-6 2xl:px-8 py-2 text-sm md:text-base lg:text-lg 2xl:text-xl font-semibold text-white transition-opacity active:opacity-90"
    //       >
    //         Read the full story
    //       </Link>
    //     </div>
    //   </div>

    //   <HomeAboutStats />
    // </section>
    <section className="my-0 sm:my-0 xl:my-0">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-15 gap-y-5 2xl:gap-y-8">
        <div className="flex flex-col gap-5 2xl:gap-8">
          <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold xl:col-start-1 xl:row-start-1">
            About Us
          </h2>
          <div className="flex items-center gap-3 md:gap-5 xl:col-start-1 xl:row-start-2">
            <Image
              src={logo}
              alt=""
              className="shrink-0 w-6 md:w-10 2xl:w-12"
            />
            <h2 className="flex flex-col font-mirano font-bold uppercase text-brand-blue text-xs md:text-base lg:text-lg 2xl:text-xl leading-2.5 md:leading-4 2xl:leading-5 tracking-wider">
              <span>aryan exporters</span>
              <span>pvt ltd.</span>
            </h2>
          </div>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg sm:aspect-video xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:aspect-auto xl:h-full xl:hidden">
            <Image
              src={homeAboutImg}
              alt=""
              // fill
              // sizes="(min-width: 1280px) 50vw, 100vw"
              // className="object-cover object-[center_60%]"
              className="object-contain object-center rounded-lg"
            />
          </div>
          <div className="flex flex-col gap-5 2xl:gap-8 text-xs md:text-sm lg:text-base 2xl:text-lg leading-relaxed">
            <p>
              Aryan Exporters started in Lucknow in 1983 with one rubber product
              and one customer. The works now covers more than 6,000 square
              metres, with its own rubber, cut our own tooling, mould and cast
              in house, and test what comes out in our own laboratory. The whole
              chain is on the premises.
            </p>
            <p>
              That is what lets us take a problem instead of a drawing.
              Something failing in service, something that has to be made here
              for the first time, something nobody has built before. We design
              it, make it, test it, and change the design when the test tells us
              to.
            </p>
            <p>
              The parts run under railway, defence and industrial equipment. We
              work to IRIS and ISO 9001, and our laboratory is accredited to
              ISO/IEC 17025. Those are the standards the rest of the world buys
              to, and that is where we are pointed next.
            </p>
          </div>
          <HomeAboutStats />
          <div className="mt-4">
            <Link
              // type="button"
              href="/about"
              className="rounded-full bg-brand-red px-4 lg:px-6 2xl:px-8 py-2 text-sm md:text-base lg:text-lg 2xl:text-xl font-semibold text-white transition-opacity active:opacity-90"
            >
              Read the full story
            </Link>
          </div>
        </div>
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg sm:aspect-video xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:aspect-auto xl:h-full max-xl:hidden">
          <Image
            src={homeAboutImg}
            alt=""
            // fill
            // sizes="(min-width: 1280px) 50vw, 100vw"
            // className="object-cover object-[center_60%]"
            className="object-contain object-center rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeAboutUs;
