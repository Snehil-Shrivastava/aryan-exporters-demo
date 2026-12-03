// import { LabTestingCertificateSays } from "@/lib/data";

// const LabTestingCertificate = () => {
//   const certificateSaysData = LabTestingCertificateSays;
//   return (
//     <div className="flex flex-col gap-15 max-lg:gap-6 max-md:pt-15">
//       <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
//         <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold capitalize">
//           The Certificate
//         </h2>
//         <p className="flex lg:flex-col py-0 text-xs md:text-sm xl:text-xs 2xl:text-sm text-gray-600">
//           <span>What the&nbsp;</span>
//           <span>certificate says</span>
//         </p>
//       </div>
//       <div className="grid grid-cols-5 max-md:grid-cols-1 md:max-lg:grid-cols-2 lg:max-xl:grid-cols-3 xl:max-1440p:grid-cols-4 gap-15 lg:max-xl:gap-10 xl:max-1440p:gap-8 max-lg:gap-8">
//         {certificateSaysData.map((data, index) => (
//           <div
//             key={index}
//             className="bg-black/5 rounded-xl border border-neutral-300 px-8 max-lg:px-4 py-5"
//           >
//             <h4 className="font-bold text-lg mb-1">{data.title}</h4>
//             <span className="opacity-80 text-sm">{data.description}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LabTestingCertificate;

//

import { LabTestingCertificateSays } from "@/lib/data";

const ChevronRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={3}
    stroke="currentColor"
    className="w-4 h-4 text-brand-red shrink-0 mt-1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5l7.5 7.5-7.5 7.5"
    />
  </svg>
);

const LabTestingCertificate = () => {
  const certificateSaysData = LabTestingCertificateSays;

  // Split data into two halves to achieve the column-major layout
  const midpoint = Math.ceil(certificateSaysData.length / 2);
  const leftColumn = certificateSaysData.slice(0, midpoint);
  const rightColumn = certificateSaysData.slice(midpoint);

  const renderItem = (data: any, index: number) => (
    <div key={index} className="flex items-start gap-4">
      <ChevronRight />
      <div className="flex flex-col gap-1.5">
        <h4 className="font-bold text-lg md:text-xl text-black">
          {data.title}
        </h4>
        <span className="text-gray-600 text-sm md:text-base leading-relaxed">
          {data.description}
        </span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-15 max-lg:gap-10 max-md:pt-15">
      <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-10">
        <h2 className="text-4xl md:text-5xl font-bold capitalize tracking-tight">
          The Certificate
        </h2>
        <p className="flex lg:flex-col py-0 text-sm md:text-base text-gray-500">
          <span>What the&nbsp;</span>
          <span>certificate says</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 lg:gap-y-16">
        <div className="flex flex-col gap-10 lg:gap-14">
          {leftColumn.map((data, index) => renderItem(data, index))}
        </div>
        <div className="flex flex-col gap-10 lg:gap-14">
          {rightColumn.map((data, index) => renderItem(data, index))}
        </div>
      </div>
    </div>
  );
};

export default LabTestingCertificate;
