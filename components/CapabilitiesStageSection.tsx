import { StageDataType } from "@/lib/data";
import Image from "next/image";

const CapabilitiesStageSection = ({
  data,
  reverse = false,
}: {
  data: StageDataType;
  reverse?: boolean;
}) => {
  const displayTags = data.stageTags;
  return (
    <div
      className={`flex gap-25 xl:max-1440p:gap-15 ${reverse ? "xl:flex-row-reverse" : ""}`}
      id={data.id}
    >
      <div className="overflow-hidden rounded-xl flex-[0.4] relative min-h-200 max-xl:hidden">
        <Image src={data.image} alt="" fill className="object-cover" />
      </div>
      <div className="xl:flex-[0.6] lg:pb-10">
        <h4 className="uppercase font-medium tracking-widest max-lg:text-sm">
          {data.stageTxt}
        </h4>
        <h2 className="text-[42px] 1440p:leading-12 max-lg:text-3xl lg:max-1440p:text-4xl font-bold text-brand-red mt-3">
          {data.stageHeading}
        </h2>
        <div className="flex flex-col gap-10 max-lg:gap-6 mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
          <h3 className="font-medium text-xl max-lg:text-base opacity-80 italic">
            {data.stageSubTxt}
          </h3>
          <div className="overflow-hidden rounded-xl relative h-100 xl:hidden">
            <Image src={data.image} alt="" fill className="object-cover" />
          </div>
          <div className="max-lg:text-sm flex flex-col gap-6">
            {data.stageContent}
          </div>
          <div className="flex flex-wrap gap-8 max-lg:gap-4">
            {displayTags.map((tag) => (
              <div
                key={tag}
                className="px-4 py-2 border border-neutral-400 rounded-lg font-semibold max-lg:text-sm"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CapabilitiesStageSection;
