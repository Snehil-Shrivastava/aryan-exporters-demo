import BogieHeader from "@/components/BogieHeader";
import BogieKeyProducts from "@/components/BogieKeyProducts";
import BogieProductCatalog from "@/components/BogieProductCatalog";
import SolutionsBanner from "@/components/SolutionsBanner";
import StartConvo from "@/components/StartConvo";

const Bogie = () => {
  return (
    <div className="py-14 max-md:py-8 w-full font-montserrat">
      <div className="px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full md:max-lg:pb-25">
        <BogieHeader />
        {/* <BogieKeyProducts /> */}
        <BogieProductCatalog />
      </div>
      <SolutionsBanner bannerTxt="Railway Bogie" />
    </div>
  );
};

export default Bogie;
