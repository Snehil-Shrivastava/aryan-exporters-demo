import CapabilitesHeader from "@/components/CapabilitesHeader";
import CapabilitiesBanner from "@/components/CapabilitiesBanner";
import CapabilitiesStageSection from "@/components/CapabilitiesStageSection";
import StartConvo from "@/components/StartConvo";
import SupportingCapabilities from "@/components/SupportingCapabilities";
import { CapabilitiesStages } from "@/lib/data";

const Capabilities = () => {
  return (
    <div className="py-14 max-md:py-8 w-full font-montserrat">
      <CapabilitesHeader />
      {/* <CapabilitiesBanner /> */}
      <div className="px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full pt-30 max-1440p:pt-15">
        <div className="flex flex-col gap-35 max-xl:gap-15 xl:max-1440p:gap-20">
          {Object.entries(CapabilitiesStages).map(([stage, data]) => (
            <CapabilitiesStageSection
              key={stage}
              data={data[0]}
              reverse={stage === "stage2" ? true : false}
            />
          ))}
          <SupportingCapabilities />
        </div>
      </div>
      <StartConvo />
    </div>
  );
};

export default Capabilities;
