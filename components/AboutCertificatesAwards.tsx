import { AboutAwadsandCertificatesData, AboutAwardsData } from "@/lib/data";
import Image from "next/image";

const AboutCertificatesAwards = () => {
  const awardsData = AboutAwadsandCertificatesData.awards;
  const certificatesData = AboutAwadsandCertificatesData.certificates;
  return (
    <div className="w-full overflow-hidden pb-25">
      <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
        <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold capitalize">
          Certificates and awards
        </h2>
        <p className="lg:flex lg:flex-col py-0 text-xs md:text-sm xl:text-xs 2xl:text-base text-gray-600">
          <span>
            Proving our capabilities and being recognized for it at multiple
            steps.&nbsp;
          </span>
          {/* <span>Click any to know more.</span> */}
        </p>
      </div>
      <div>
        <div className="flex gap-8 max-sm:gap-4 items-center mt-15">
          <h3 className="tracking-[8px] uppercase text-xl max-sm:text-sm leading-5">
            certifications
          </h3>
          <hr className="flex-1 opacity-30" />
        </div>
        <div className="grid grid-cols-4 max-sm:grid-cols-1 sm:max-lg:grid-cols-2 lg:max-xl:grid-cols-3 max-lg:gap-12 gap-20 py-20 mx-auto">
          {certificatesData.map((certificate, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-15 lg:max-xl:gap-8 max-lg:gap-4"
            >
              <div className="relative aspect-3/4 w-40 shrink-0 md:w-48 ">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="(min-width: 768px) 192px, 160px"
                  className="object-contain"
                />
              </div>
              <div className="max-lg:text-center">
                <h3 className="font-bold text-2xl mb-2 max-xl:text-lg xl:max-2xl:text-xl">
                  {certificate.title}
                </h3>
                {/* <p className="max-lg:text-sm">{award.description}</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="flex gap-8 max-sm:gap-4 items-center mt-15">
          <h3 className="tracking-[8px] uppercase text-xl max-sm:text-sm leading-5">
            awards
          </h3>
          <hr className="flex-1 opacity-30" />
        </div>
        <div className="grid grid-cols-4 max-sm:grid-cols-1 sm:max-lg:grid-cols-2 max-lg:gap-12 gap-20 py-20 mx-auto">
          {awardsData.map((award, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-15 lg:max-xl:gap-8 max-lg:gap-4"
            >
              <div className="relative aspect-3/4 w-40 shrink-0 md:w-48 ">
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  sizes="(min-width: 768px) 192px, 160px"
                  className={`object-contain ${award.description === "featured2021" ? "scale-150" : ""}`}
                />
              </div>
              <div className="max-lg:text-center">
                <h3 className="font-bold text-xl mb-2 max-xl:text-lg xl:max-2xl:text-xl text-center">
                  {award.title}
                </h3>
                {/* <p className="max-lg:text-sm">{award.description}</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutCertificatesAwards;
