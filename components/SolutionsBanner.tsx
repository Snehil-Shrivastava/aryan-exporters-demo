import { Download } from "lucide-react";

const SolutionsBanner = ({
  marginTop,
  bannerTxt,
}: {
  marginTop?: string;
  bannerTxt?: string;
}) => {
  return (
    <div
      className={`bg-brand-red text-white py-15 max-xl:py-8 ${marginTop ? marginTop : "mt-25 max-lg:mt-0"}`}
    >
      <div className="max-w-[1920px] mx-auto px-10 flex max-lg:flex-col max-lg:items-start max-lg:gap-8 items-center justify-between">
        <div>
          <h4 className="font-bold max-lg:font-semibold max-lg:text-[10px] lg:max-xl:text-sm uppercase">
            download our catalog
          </h4>
          <h2 className="text-4xl max-lg:text-xl lg:max-xl:text-3xl font-semibold py-5 max-lg:py-3">
            Check our {bannerTxt} catalog to see our range of products.
          </h2>
          <p className="max-lg:text-xs lg:max-xl:text-sm">
            Couldn’t find what you’re looking for? Send us a message and we will
            help you find a solution for it.
          </p>
        </div>
        <div>
          <button className="bg-white text-brand-red px-8 max-lg:px-4 lg:max-xl:px-5 py-5 max-lg:py-2 lg:max-xl:py-3 text-xl max-lg:text-base font-bold uppercase flex items-center gap-4 max-lg:gap-2">
            <span>Download</span>
            <Download size={32} className="max-lg:w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsBanner;
