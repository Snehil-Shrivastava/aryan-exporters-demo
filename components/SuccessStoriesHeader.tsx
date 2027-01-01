import Image from "next/image";
import successHeroImg from "@/public/images/Success Stories Header.webp";

const SuccessStoriesHeader = () => {
  return (
    <section>
      <div className="overflow-hidden mb-15 max-lg:mb-8 px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full">
        <div className="relative text-white px-25 py-15 max-xl:px-10 max-xl:py-10 rounded-2xl overflow-hidden min-h-80 flex flex-col justify-center">
          <Image
            src={successHeroImg}
            alt=""
            fill
            className="object-cover object-center max-lg:object-right"
          />
          <div className="absolute inset-0 bg-linear-to-r from-brand-red from-10% via-brand-red/70 to-transparent" />
          <div className="relative z-10">
            {/* <p className="text-2xl max-lg:text-lg font-medium mb-2">Success</p> */}
            <h1 className="max-lg:text-3xl lg:max-1440p:text-5xl 1440p:text-6xl font-bold 1440p:leading-16">
              Success Stories
            </h1>
            {/* <p className="leading-relaxed mt-6 text-lg max-md:text-sm md:max-lg:text-base">
              Four developments, each of which started with a requirement Indian
              Railways could not yet meet. Here is what was asked for, what
              stood in the way, and what the component does in service today.
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesHeader;
