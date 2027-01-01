import Image, { StaticImageData } from "next/image";
import { JSX } from "react/jsx-runtime";

const headingClass =
  "uppercase font-semibold text-xl max-lg:text-base tracking-widest";
const sectionClass = "max-lg:text-sm max-lg:leading-5";

const SuccessStoriesImgFloat = ({
  story,
  storyTitle,
  text1,
  image,
  opportunityTxt,
  challengeTxt,
  achievementTxt,
  tags,
  bgColor,
  float = "right",
}: {
  story?: string;
  storyTitle?: string;
  text1?: string;
  image: StaticImageData[];
  opportunityTxt?: JSX.Element;
  challengeTxt?: JSX.Element;
  achievementTxt?: JSX.Element;
  tags: string[];
  bgColor?: string;
  float?: "left" | "right";
}) => {
  const isLeft = float === "left";

  return (
    <div
      className={`flex gap-25 xl:max-1440p:gap-15 ${bgColor ?? ""} pt-15 max-lg:pb-15`}
    >
      <div className="lg:pb-10 px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full">
        {/* <h4 className="uppercase font-medium tracking-widest max-lg:text-sm">
          {story}
        </h4> */}
        <h2 className="text-[42px] 1440p:leading-12 max-lg:text-3xl lg:max-1440p:text-4xl font-bold text-brand-red mt-3 uppercase">
          {story}
        </h2>
        <h3 className="text-3xl 1440p:leading-12 max-lg:text-xl lg:max-1440p:text-2xl font-medium mt-3">
          {storyTitle}
        </h3>

        {text1 && (
          <h4 className="font-medium text-xl max-lg:text-base opacity-80 italic mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
            {text1}
          </h4>
        )}

        {/* flow-root contains the floated image */}
        <div className="flow-root mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
          {/* square image floating left or right */}
          <div
            style={{ aspectRatio: "1 / 1" }}
            className={`relative overflow-hidden rounded-xl aspect-square w-full md:w-1/2 mb-6 ${
              isLeft ? "md:float-left md:mr-10" : "md:float-right md:ml-10"
            }`}
          >
            {image.map((img, i) => (
              <Image
                src={img}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            ))}
          </div>

          {/* plain block flow so this text wraps around the float */}
          <div className="space-y-10 max-lg:space-y-6">
            {opportunityTxt && (
              <div className={sectionClass}>
                <h4 className={headingClass}>the opportunity</h4>
                <div className="mt-4 max-lg:mt-3">{opportunityTxt}</div>
              </div>
            )}
            {challengeTxt && (
              <div className={sectionClass}>
                <h4 className={headingClass}>the challenge</h4>
                <div className="mt-4 max-lg:mt-3">{challengeTxt}</div>
              </div>
            )}
            {achievementTxt && (
              <div className={sectionClass}>
                <h4 className={headingClass}>the achievement</h4>
                <div className="mt-4 max-lg:mt-3">{achievementTxt}</div>
              </div>
            )}
            {/* {tags?.length > 0 && (
              <div className="flex flex-wrap gap-8 max-lg:gap-4 pt-10 max-lg:pt-6">
                {tags.map((tag, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 border border-neutral-400 rounded-lg font-semibold max-lg:text-sm"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStoriesImgFloat;
