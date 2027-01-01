import Image from "next/image";
import environment from "@/public/images/Lanidng-page-CSR-3.JPG.webp";
import healthcare from "@/public/images/Landing-page-CSR-1.webp";
import spirituality from "@/public/images/Spirituality CSR_converted.webp";
import Link from "next/link";

const Responsibility = () => {
  return (
    <div className="">
      <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
        <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold capitalize">
          Responsibility
        </h2>
        <p className="lg:flex lg:flex-col py-0 text-xs md:text-sm xl:text-xs 2xl:text-base text-gray-600">
          <span>
            At Aryan Exporters we believe in conserving this very environment
            that provides for us, and healthcare.&nbsp;
          </span>
          <span>
            A holistic approach of living a simple life with high thinking.
          </span>
        </p>
      </div>
      <div className="flex max-lg:flex-col max-xl:flex-wrap gap-40 justify-between max-xl:gap-20 py-10">
        <Link href="/csr/#environment" className="flex-1">
          <div className="relative w-full aspect-12/6">
            <Image
              src={environment}
              alt="environment"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-lg py-6">
            <h3 className="font-bold text-base md:text-xl lg:text-2xl leading-relaxed">
              Environment
            </h3>
            <p className="text-xs md:text-sm lg:text-base 2xl:text-lg leading-relaxed">
              A green campus at the works. The company also supports Save Soil,
              the Conscious Planet movement, across the workforce.
            </p>
          </div>
        </Link>
        <Link href="/csr/#community and healthcare" className="flex-1">
          <div className="relative w-full aspect-12/6">
            <Image
              src={healthcare}
              alt="healthcare"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-lg py-6">
            <h3 className="font-bold text-base md:text-xl lg:text-2xl leading-relaxed">
              Community and healthcare
            </h3>
            <p className="text-xs md:text-sm lg:text-base 2xl:text-lg leading-relaxed">
              A charitable clinic run by the company gives free consultation and
              medicine to anyone who needs it.
            </p>
          </div>
        </Link>
        <Link href="/csr/#the temple" className="flex-1">
          <div className="relative w-full aspect-12/6">
            <Image
              src={spirituality}
              alt="healthcare"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-lg py-6">
            <h3 className="font-bold text-base md:text-xl lg:text-2xl leading-relaxed">
              Spirituality
            </h3>
            <p className="text-xs md:text-sm lg:text-base 2xl:text-lg leading-relaxed">
              We believe in a holistic approach of living a simple life with
              high thinking, spirituality is the key to our existence.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Responsibility;
