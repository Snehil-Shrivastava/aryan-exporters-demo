import Image from "next/image";
import labTestingHeader from "@/public/images/lab-testing-header(1).webp";
import aboutHeroImg from "@/public/images/NABL Lab Testing Header Image.webp";

const LabTestingHeader = () => {
  return (
    <>
      <div className="text-white relative w-full rounded-2xl overflow-hidden px-25 py-15 max-xl:px-10 max-xl:py-10 mb-10">
        <Image
          src={aboutHeroImg}
          alt=""
          fill
          className="object-cover object-center max-lg:object-right"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-red from-10% via-brand-red/70 to-transparent" />
        <div className="relative z-10">
          <p className="text-2xl max-lg:text-lg font-medium mb-2">
            Lab and Testing
          </p>
          <h1 className="max-lg:text-3xl lg:max-1440p:text-5xl 1440p:text-6xl font-bold 1440p:leading-16">
            Our Laboratory is NABL Accredited
          </h1>
          {/* <div className="overflow-hidden rounded-xl xl:hidden max-lg:mt-5 lg:max-xl:mt-8">
            <Image src={labTestingHeader} alt="" />
          </div> */}
        </div>
      </div>
      <div className="flex max-xl:flex-col gap-15 mb-25 max-md:mb-0">
        <div className="flex-1 max-1440p:flex-[0.75] max-xl:flex-1 flex flex-col gap-0 max-lg:gap-0 max-1440p:gap-6 pt-15 max-1440p:pt-1">
          {/* <div>
          <p className="text-2xl max-lg:text-lg font-medium mb-2">
            Lab and Testing
          </p>
          <h1 className="max-lg:text-3xl lg:max-1440p:text-5xl 1440p:text-6xl font-bold text-brand-red 1440p:leading-16">
            Our laboratory is NABL accredited
          </h1>
          <div className="overflow-hidden rounded-xl xl:hidden max-lg:mt-5 lg:max-xl:mt-8">
            <Image src={labTestingHeader} alt="" />
          </div>
        </div> */}
          <div>
            <p className="leading-relaxed mt-6 text-lg max-lg:text-sm">
              Aryan Exporters Private Limited (Lab Division) is accredited by
              NABL to ISO/IEC 17025:2017. That is the international standard for
              the competence of testing laboratories.
            </p>
            {/* <p className="leading-relaxed mt-6 text-lg max-lg:text-sm">
              Our certificate number is NABLT0726UP18835. It was issued on 29
              July 2026 and runs to 28 July 2030.
            </p> */}
            <p className="leading-relaxed mt-6 text-lg max-lg:text-sm">
              The accreditation covers testing at our works at B-1, Industrial
              Area, Amausi, Lucknow. It is held by the laboratory. It is not a
              certificate for the factory.
            </p>
            <p className="leading-relaxed mt-6 text-lg max-lg:text-sm">
              The laboratory does two jobs. It tests what we make, before any of
              it is released. And it tests for outside customers who need
              rubber, polyurethane or polymer material and parts tested.
            </p>
          </div>
        </div>
        <div className="flex-1 overflow-hidden rounded-xl relative aspect-3/2">
          <Image
            src={labTestingHeader}
            alt=""
            fill
            className="rounded-xl object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default LabTestingHeader;
