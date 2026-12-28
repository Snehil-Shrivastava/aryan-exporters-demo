// import Image, { StaticImageData } from "next/image";
// import airspringstory from "@/public/images/success_story_air_spring.png";
// import { JSX } from "react/jsx-runtime";

// const headingClass =
//   "uppercase font-semibold text-xl max-lg:text-base tracking-widest";
// const containerClass =
//   "flex flex-col gap-6 max-lg:gap-3 max-lg:text-sm max-lg:leading-5";

// const SuccessStoriesSection = ({
//   story,
//   storyTitle,
//   text1,
//   image,
//   opportunityTxt,
//   challengeTxt,
//   achievementTxt,
//   tags,
//   opportunityColSpan,
//   challengeColSpan,
//   achievementColSpan,
//   tagsColSpan,
//   bgColor,
// }: {
//   story?: string;
//   storyTitle?: string;
//   text1?: string;
//   image: StaticImageData[];
//   opportunityTxt?: JSX.Element;
//   challengeTxt?: JSX.Element;
//   achievementTxt?: JSX.Element;
//   tags: string[];
//   opportunityColSpan?: string;
//   challengeColSpan?: string;
//   achievementColSpan?: string;
//   tagsColSpan?: string;
//   bgColor?: string;
// }) => {
//   return (
//     <div
//       className={`flex gap-25 xl:max-1440p:gap-15 ${bgColor} pt-15 max-lg:pb-15`}
//     >
//       <div className="lg:pb-10 px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full">
//         <h4 className="uppercase font-medium tracking-widest max-lg:text-sm">
//           {story}
//         </h4>
//         <h2 className="text-[42px] 1440p:leading-12 max-lg:text-3xl lg:max-1440p:text-4xl font-bold text-brand-red mt-3">
//           {storyTitle}
//         </h2>
//         <div className="flex flex-col gap-10 max-lg:gap-6 mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
//           <h3 className="font-medium text-xl max-lg:text-base opacity-80 italic">
//             {text1}
//           </h3>
//           <div className="flex justify-between gap-15 max-md:flex-col max-md:gap-8">
//             {image.map((image, i) => (
//               <div key={i} className="relative overflow-hidden rounded-xl">
//                 <Image src={image} alt="" />
//               </div>
//             ))}
//           </div>
//           <div className="grid grid-cols-2 max-xl:grid-cols-1 gap-x-15 gap-y-20 max-lg:gap-y-15 mt-10 max-xl:mt-4">
//             {opportunityTxt && (
//               <div
//                 className={`${containerClass} ${opportunityColSpan ? opportunityColSpan : ""}`}
//               >
//                 <h4 className={`${headingClass}`}>the opportunity</h4>
//                 {opportunityTxt}
//               </div>
//             )}
//             {challengeTxt && (
//               <div
//                 className={`${containerClass} ${challengeColSpan ? challengeColSpan : ""}`}
//               >
//                 <h4 className={`${headingClass}`}>the challenge</h4>
//                 {challengeTxt}
//               </div>
//             )}
//             {achievementTxt && (
//               <div
//                 className={`${containerClass} ${achievementColSpan ? achievementColSpan : ""}`}
//               >
//                 <h4 className={`${headingClass}`}>the achievement</h4>
//                 {achievementTxt}
//               </div>
//             )}
//             {tags && (
//               <div
//                 className={`flex flex-col justify-end ${tagsColSpan ? tagsColSpan : ""}`}
//               >
//                 <div className="flex flex-wrap gap-8 max-lg:gap-4 mt-auto">
//                   {tags.map((tag, index) => (
//                     <div
//                       key={index}
//                       className="px-4 py-2 border border-neutral-400 rounded-lg font-semibold max-lg:text-sm"
//                     >
//                       {tag}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SuccessStoriesSection;

// ----------------------------------------------------

import Image, { StaticImageData } from "next/image";
import airspringstory from "@/public/images/success_story_air_spring.png";
import { JSX } from "react/jsx-runtime";

const headingClass =
  "uppercase font-semibold text-xl max-lg:text-base tracking-widest";
const containerClass =
  "flex flex-col gap-6 max-lg:gap-3 max-lg:text-sm max-lg:leading-5";

const SuccessStoriesSection = ({
  story,
  storyTitle,
  text1,
  image,
  opportunityTxt,
  challengeTxt,
  achievementTxt,
  tags,
  opportunityColSpan,
  challengeColSpan,
  achievementColSpan,
  tagsColSpan,
  bgColor,
  opportunityBesideImage,
}: {
  story?: string;
  storyTitle?: string;
  text1?: string;
  image: StaticImageData[];
  opportunityTxt?: JSX.Element;
  challengeTxt?: JSX.Element;
  achievementTxt?: JSX.Element;
  tags: string[];
  opportunityColSpan?: string;
  challengeColSpan?: string;
  achievementColSpan?: string;
  tagsColSpan?: string;
  bgColor?: string;
  opportunityBesideImage?: boolean;
}) => {
  const sideBySide =
    opportunityBesideImage && image.length === 2 && !!opportunityTxt;

  const opportunity = opportunityTxt && (
    <div
      className={`${containerClass} ${!sideBySide && opportunityColSpan ? opportunityColSpan : ""}`}
    >
      <h4 className={`${headingClass}`}>the opportunity</h4>
      {opportunityTxt}
    </div>
  );

  return (
    <div
      className={`flex gap-25 xl:max-1440p:gap-15 ${bgColor} pt-15 max-lg:pb-15`}
    >
      <div className="lg:pb-10 px-10 max-lg:px-4 max-w-[1920px] mx-auto w-full">
        <h4 className="uppercase font-medium tracking-widest max-lg:text-sm">
          {story}
        </h4>
        <h2 className="text-[42px] 1440p:leading-12 max-lg:text-3xl lg:max-1440p:text-4xl font-bold text-brand-red mt-3">
          {storyTitle}
        </h2>
        <div className="flex flex-col gap-10 max-lg:gap-6 mt-10 max-lg:mt-4 lg:max-1440p:mt-6">
          <h3 className="font-medium text-xl max-lg:text-base opacity-80 italic">
            {text1}
          </h3>
          {sideBySide ? (
            <div className="grid grid-cols-2 max-md:grid-cols-1 items-start gap-15 max-md:gap-8">
              <div
                className="relative overflow-hidden rounded-xl md:max-xl:aspect-(--match-ratio)"
                style={{
                  ["--match-ratio" as string]: `${image[1].width} / ${image[1].height}`,
                }}
              >
                <Image
                  src={image[0]}
                  alt=""
                  className="w-full h-auto md:max-xl:absolute md:max-xl:inset-0 md:max-xl:h-full md:max-xl:object-cover"
                />
              </div>
              <div className="flex flex-col gap-10 max-md:gap-8">
                <div className="relative overflow-hidden rounded-xl">
                  <Image src={image[1]} alt="" className="w-full h-auto" />
                </div>
                <div className="max-xl:hidden">{opportunity}</div>
              </div>
            </div>
          ) : (
            <div className="flex justify-between gap-15 max-md:flex-col max-md:gap-8">
              {image.map((image, i) => (
                <div key={i} className="relative overflow-hidden rounded-xl">
                  <Image src={image} alt="" />
                </div>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 max-xl:grid-cols-1 gap-x-15 gap-y-20 max-lg:gap-y-15 mt-10 max-xl:mt-4">
            {sideBySide ? (
              <div className="xl:hidden">{opportunity}</div>
            ) : (
              opportunity
            )}
            {challengeTxt && (
              <div
                className={`${containerClass} ${challengeColSpan ? challengeColSpan : ""}`}
              >
                <h4 className={`${headingClass}`}>the challenge</h4>
                {challengeTxt}
              </div>
            )}
            {achievementTxt && (
              <div
                className={`${containerClass} ${achievementColSpan ? achievementColSpan : ""}`}
              >
                <h4 className={`${headingClass}`}>the achievement</h4>
                {achievementTxt}
              </div>
            )}
            {tags && (
              <div
                className={`flex flex-col justify-end ${tagsColSpan ? tagsColSpan : ""}`}
              >
                <div className="flex flex-wrap gap-8 max-lg:gap-4 mt-auto">
                  {tags.map((tag, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 border border-neutral-400 rounded-lg font-semibold max-lg:text-sm"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStoriesSection;
