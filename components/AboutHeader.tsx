import headerImg from "@/public/images/About-Page-hero-1-compressed.webp";
import Image from "next/image";
import aboutHeroImg from "@/public/images/about-heroImg.png";

const AboutHeader = () => {
  return (
    // <section>
    //   <div className="text-white relative w-full rounded-2xl overflow-hidden px-25 py-15 max-xl:px-10 max-xl:py-10 mb-10">
    //     <Image
    //       src={aboutHeroImg}
    //       alt=""
    //       fill
    //       className="object-cover object-[center_60%]"
    //     />
    //     <div className="absolute inset-0 bg-linear-to-r from-brand-red from-10% via-brand-red/70 to-transparent" />
    //     <div className="relative z-10">
    //       <p className="text-2xl font-medium mb-2">About</p>
    //       <h1 className="text-5xl md:text-6xl font-bold md:leading-16">
    //         Aryan Exporters
    //       </h1>
    //       <h2 className="text-2xl font-medium mt-6">Engineering since 1983</h2>
    //     </div>
    //   </div>
    //   <div className="flex gap-5 lg:max-xl:gap-10 xl:max-1440p:gap-15 1440p:max-2xl:gap-30 2xl:max-1920p:gap-10 1920p:gap-40">
    //     <div className="md:max-lg:flex-[0.50] lg:max-xl:flex-[0.55] xl:flex-[0.65]">
    //       <p className="text-gray-800 leading-relaxed mb-4">
    //         Everything happens on one site at Amausi, in Lucknow: a mixing
    //         plant, a moulding shop, a tool room, a polyurethane plant and a
    //         laboratory. We mix our own rubber, cut our own tooling, mould and
    //         cast in house, and test what comes out ourselves. The whole chain is
    //         on the premises.
    //       </p>

    //       <div className="overflow-hidden rounded-2xl my-6 md:hidden">
    //         <Image src={headerImg} alt="" />
    //       </div>

    //       <p className="text-gray-800 leading-relaxed mb-4">
    //         Aryan Exporters was established here in 1983, manufacturing a single
    //         rubber product for a single customer. The catalogue today runs to
    //         more than a hundred components, supplied to the railway, defence,
    //         industrial and road sectors.
    //       </p>
    //       <p className="text-gray-800 leading-relaxed mb-4">
    //         What has changed over that period is not the plant but the nature of
    //         the work. A customer once supplied a drawing and required a
    //         component manufactured to it. The requirement now is more often a
    //         problem to be resolved: a part failing in service with no
    //         established cause, an assembly that has to be produced in India in
    //         place of an import, or an application for which no proven design
    //         exists.
    //       </p>
    //       <p className="text-gray-800 leading-relaxed mb-4 md:max-lg:hidden">
    //         We kept the manufacturing base and built an engineering capability
    //         around it. A problem comes in, we design against it, make it, test
    //         it, and change the design when the test tells us to. The laboratory
    //         is not there to certify the last step. It is there to inform the
    //         first.
    //       </p>
    //       <p className="text-gray-800 leading-relaxed mb-4 md:max-lg:hidden">
    //         Following liberalisation, we began working with international
    //         polymer manufacturers on thermoplastic and castable systems. A
    //         substantial part of our present material capability comes from those
    //         relationships, and they are the reason that development work which
    //         would ordinarily be placed overseas can be undertaken at Lucknow.
    //       </p>
    //       <p className="text-gray-800 leading-relaxed mb-4 md:max-1440p:hidden">
    //         We work to IRIS and ISO 9001, and our laboratory is accredited to
    //         ISO/IEC 17025. Those are the standards the rest of the world buys
    //         to. Having spent that time building here what the industry once
    //         bought from abroad, the capability now points the other way.
    //       </p>
    //     </div>
    //     <div className="flex-[0.35] md:max-lg:flex-[0.50] lg:max-xl:flex-[0.45] overflow-hidden rounded-2xl relative max-md:hidden">
    //       <Image src={headerImg} alt="" fill className="max-xl:hidden" />
    //       <Image src={headerImg} alt="" fill className="xl:hidden" />
    //     </div>
    //   </div>
    //   <p className="text-gray-800 leading-relaxed mt-6 max-sm:hidden max-md:hidden lg:hidden">
    //     We kept the manufacturing base and built an engineering capability
    //     around it. A problem comes in, we design against it, make it, test it,
    //     and change the design when the test tells us to. The laboratory is not
    //     there to certify the last step. It is there to inform the first.
    //   </p>
    //   <p className="text-gray-800 leading-relaxed mt-6 max-sm:hidden max-md:hidden lg:hidden">
    //     Following liberalisation, we began working with international polymer
    //     manufacturers on thermoplastic and castable systems. A substantial part
    //     of our present material capability comes from those relationships, and
    //     they are the reason that development work which would ordinarily be
    //     placed overseas can be undertaken at Lucknow.
    //   </p>
    //   <p className="text-gray-800 leading-relaxed mt-6 max-sm:hidden max-md:hidden 1440p:hidden">
    //     We work to IRIS and ISO 9001, and our laboratory is accredited to
    //     ISO/IEC 17025. Those are the standards the rest of the world buys to.
    //     Having spent that time building here what the industry once bought from
    //     abroad, the capability now points the other way.
    //   </p>

    //   <div className="mt-12 bg-brand-red rounded-xl py-6 text-center">
    //     <h3 className="text-white max-md:text-base max-md:px-4 text-xl md:text-2xl font-semibold tracking-wide px-4">
    //       Our record is best measured by the problems resolved, not by the
    //       volume dispatched.
    //     </h3>
    //   </div>
    // </section>

    // ------------- new

    <section>
      <div className="text-white relative w-full rounded-2xl overflow-hidden px-25 py-15 max-xl:px-10 max-xl:py-10 mb-10">
        <Image
          src={aboutHeroImg}
          alt=""
          fill
          className="object-cover object-[center_60%] max-lg:object-right"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-red from-10% via-brand-red/70 to-transparent" />
        <div className="relative z-10">
          <p className="text-2xl font-medium mb-2">About</p>
          <h1 className="text-5xl md:text-6xl font-bold md:leading-16">
            Aryan Exporters
          </h1>
          <h2 className="text-2xl font-medium mt-6">Engineering since 1983</h2>
        </div>
      </div>
      <div className="flex flex-col gap-6 lg:flow-root lg:space-y-6">
        {/* From 1024px up, the photo floats right and the text wraps round it.
            It comes first here so that its top lines up with the first line;
            on smaller screens "order-first" puts that paragraph above it. */}
        <div className="lg:float-right lg:mt-1.5 lg:ml-8 lg:w-2/5">
          <Image
            src={headerImg}
            alt=""
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
        </div>
        <p className="order-first text-gray-800 leading-relaxed">
          Everything happens on one site at Amausi, in Lucknow: a mixing plant,
          a moulding shop, a tool room, a polyurethane plant and a laboratory.
          We mix our own rubber, cut our own tooling, mould and cast in house,
          and test what comes out ourselves. The whole chain is on the premises.
        </p>
        <p className="text-gray-800 leading-relaxed">
          Aryan Exporters was established here in 1983, manufacturing a single
          rubber product for a single customer. The catalogue today runs to more
          than a hundred components, supplied to the railway, defence,
          industrial and road sectors.
        </p>
        <p className="text-gray-800 leading-relaxed">
          What has changed over that period is not the plant but the nature of
          the work. A customer once supplied a drawing and required a component
          manufactured to it. The requirement now is more often a problem to be
          resolved: a part failing in service with no established cause, an
          assembly that has to be produced in India in place of an import, or an
          application for which no proven design exists.
        </p>
        <p className="text-gray-800 leading-relaxed">
          We kept the manufacturing base and built an engineering capability
          around it. A problem comes in, we design against it, make it, test it,
          and change the design when the test tells us to. The laboratory is not
          there to certify the last step. It is there to inform the first.
        </p>
        <p className="text-gray-800 leading-relaxed">
          Following liberalisation, we began working with international polymer
          manufacturers on thermoplastic and castable systems. A substantial
          part of our present material capability comes from those
          relationships, and they are the reason that development work which
          would ordinarily be placed overseas can be undertaken at Lucknow.
        </p>
        <p className="text-gray-800 leading-relaxed">
          We work to IRIS and ISO 9001, and our laboratory is accredited to
          ISO/IEC 17025. Those are the standards the rest of the world buys to.
          Having spent that time building here what the industry once bought
          from abroad, the capability now points the other way.
        </p>
      </div>
    </section>
  );
};

export default AboutHeader;
