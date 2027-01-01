import Image from "next/image";
import capabiltiesHeaderImg from "@/public/images/capabilities/Capabilities Header.webp";

const CapabilitesHeader = () => {
  return (
    <section className="px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full py-15">
      <div className="overflow-hidden mb-15 max-lg:mb-8 relative text-white rounded-2xl px-25 py-15 max-xl:px-10 max-xl:py-10 min-h-80 flex flex-col justify-center">
        <Image
          src={capabiltiesHeaderImg}
          alt=""
          fill
          className="object-cover object-center max-lg:object-right"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-red from-10% via-brand-red/70 to-transparent" />
        <div className="relative z-10">
          <p className="text-2xl max-lg:text-lg font-medium mb-2">
            Capabilities
          </p>
          <h1 className="max-lg:text-3xl lg:max-1440p:text-5xl 1440p:text-6xl font-bold 1440p:leading-16">
            Design, Manufacture and Test.
            {/* <br /> */}
          </h1>
          {/* <p className="leading-relaxed mt-6 text-lg max-lg:text-base">
            A requirement arrives as a drawing, a sample or a failure. It leaves
            as a component with a test report behind it. Every stage in between
            happens at Amausi, under one roof and one quality system.
          </p> */}
        </div>
      </div>
      <div className="text-neutral-800 leading-relaxed grid grid-cols-2 max-lg:grid-cols-1 max-lg:gap-y-10 gap-x-15">
        <div className="flex flex-col gap-8">
          <p>
            The works at Amausi is an integrated plant: an automatic internal
            mixer, an engineering workshop and tool room, metal blanking,
            surface preparation and adhesive application, mixing and moulding, a
            cast and thermoplastic polyurethane shop, a technical laboratory for
            development and quality assurance, and raw and finished stores.
          </p>
          <p>
            Holding all of it on one site is not a claim about scale. It is why
            a change to a mould takes an afternoon rather than a purchase order,
            and why the engineer who tested a component can walk out and speak
            to the person who moulded it.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-6">
          <div className="flex max-lg:flex-col gap-8 max-lg:gap-4 items-center">
            <h2 className="inline-block font-bold text-4xl max-lg:text-2xl lg:max-xl:text-2xl">
              3 Stages
            </h2>
            <p className="inline-block max-lg:text-sm max-lg:text-center max-2xl:max-w-75 flex-1">
              Design, manufacture and testing.
            </p>
          </div>
          <hr className="border-neutral-300" />
          <div className="flex max-lg:flex-col gap-8 max-lg:gap-4 items-center">
            <h2 className="inline-block font-bold text-4xl max-lg:text-2xl lg:max-xl:text-2xl">
              ISO / IRIS / ZED Certified
            </h2>
            <p className="inline-block max-lg:text-sm max-lg:text-center max-2xl:max-w-75 flex-1">
              Multiple certification of our facilities
            </p>
          </div>
          <hr className="border-neutral-300" />
          <div className="flex max-lg:flex-col gap-8 max-lg:gap-4 items-center">
            <h2 className="inline-block font-bold text-4xl max-lg:text-2xl lg:max-xl:text-2xl">
              NABL Accredited Lab
            </h2>
            <p className="inline-block max-lg:text-sm max-lg:text-center max-2xl:max-w-75 flex-1">
              The laboratory holds ISO/IEC 17025:2017 accreditation
            </p>
          </div>
        </div>
      </div>
      {/* <div className="w-full aspect-3/1.5 max-lg:aspect-3/2 bg-neutral-200 rounded-xl mt-15 max-lg:mb-20" /> */}
    </section>
  );
};

export default CapabilitesHeader;
