import Image, { StaticImageData } from "next/image";
import airspringstory from "@/public/images/success_story_air_spring.png";
import { JSX } from "react/jsx-runtime";

const headingClass =
  "uppercase font-semibold text-xl max-lg:text-base tracking-widest";
// Plain block spacing, not flex: a flex box can't wrap its text around a float.
// The list overrides let bullet lists passed in as JSX wrap around it too.
const textClass =
  "max-lg:text-sm max-lg:leading-5 [&_p+p]:mt-6 max-lg:[&_p+p]:mt-3 [&_ul]:block! [&_ul]:list-inside [&_li+li]:mt-6 max-lg:[&_li+li]:mt-3";

type Side = "left" | "right";

const SuccessStoriesTwoImg = ({
  story,
  storyTitle,
  text1,
  image,
  opportunityTxt,
  challengeTxt,
  achievementTxt,
  tags,
  bgColor,
  firstImageSide = "left",
  secondImageSide = "right",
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
  firstImageSide?: Side;
  secondImageSide?: Side;
}) => {
  const [firstImage, secondImage] = image;
  // "spaced" is off for the first section, so it lines up with the first image
  const renderSection = (
    heading: string,
    body: JSX.Element | undefined,
    spaced: boolean,
  ) =>
    body && (
      <div className={spaced ? "mt-10 max-lg:mt-6" : ""}>
        <h4 className={`${headingClass} mb-6 max-lg:mb-3`}>{heading}</h4>
        <div className={textClass}>{body}</div>
      </div>
    );
  return (
    <div
      className={`flex gap-25 xl:max-1440p:gap-15 ${bgColor} pt-15 max-lg:pb-15`}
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
        <h4 className="font-medium text-xl max-lg:text-base opacity-80 italic mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
          {text1}
        </h4>
        {/* flow-root keeps the floated image inside this block */}
        <div className="flow-root mt-10 max-lg:mt-6">
          {/* The float must come before the text that wraps around it */}
          {firstImage && (
            <Image
              src={firstImage}
              alt=""
              sizes="(max-width: 768px) 100vw, 40vw"
              className={`w-full md:w-[40%] h-auto aspect-square object-cover rounded-xl mb-6 ${
                firstImageSide === "left"
                  ? "md:float-left md:mr-10"
                  : "md:float-right md:ml-10"
              }`}
            />
          )}

          {renderSection("the opportunity", opportunityTxt, false)}
          {renderSection("the challenge", challengeTxt, !!opportunityTxt)}

          {/* Floated here, so the achievement and tags wrap around it */}
          {secondImage && (
            <Image
              src={secondImage}
              alt=""
              sizes="(max-width: 768px) 100vw, 40vw"
              className={`w-full md:w-[40%] h-auto aspect-square object-cover rounded-xl mt-10 max-lg:mt-6 md:clear-both ${
                secondImageSide === "left"
                  ? "md:float-left md:mr-10"
                  : "md:float-right md:ml-10"
              }`}
            />
          )}

          {renderSection(
            "the achievement",
            achievementTxt,
            !!(opportunityTxt || challengeTxt),
          )}

          {/* Inline, not flex, so the tags wrap around the image like text */}
          {/* {tags && (
            <div className="mt-10 max-lg:mt-6">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block mr-8 mb-4 max-lg:mr-4 px-4 py-2 border border-neutral-400 rounded-lg font-semibold max-lg:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default SuccessStoriesTwoImg;
