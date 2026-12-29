// "use client";

// import { useEffect, useId, useRef } from "react";
// import { createPortal } from "react-dom";
// import Image from "next/image";
// import type { ProductModalData } from "@/hooks/useProductModal";

// type ProductModalProps = {
//   product: ProductModalData;
//   onClose: () => void;
// };

// const FOCUSABLE = [
//   "a[href]",
//   "button:not([disabled])",
//   "input:not([disabled])",
//   "select:not([disabled])",
//   "textarea:not([disabled])",
//   '[tabindex]:not([tabindex="-1"])',
// ].join(",");

// export default function ProductModal({ product, onClose }: ProductModalProps) {
//   const dialogRef = useRef<HTMLDivElement>(null);
//   const closeButtonRef = useRef<HTMLButtonElement>(null);
//   const titleId = useId();

//   // Dev-only: makes it obvious whether details actually arrived.
//   if (process.env.NODE_ENV === "development") {
//     // eslint-disable-next-line no-console
//     console.log("[ProductModal] opened:", {
//       name: product.name,
//       hasDetails: Boolean(product.details),
//       detailsType: typeof product.details,
//     });
//   }

//   useEffect(() => {
//     const dialog = dialogRef.current;
//     if (!dialog) return;

//     closeButtonRef.current?.focus();

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         event.stopPropagation();
//         onClose();
//         return;
//       }
//       if (event.key !== "Tab") return;

//       const focusables = Array.from(
//         dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
//       );
//       if (focusables.length === 0) {
//         event.preventDefault();
//         return;
//       }

//       const first = focusables[0];
//       const last = focusables[focusables.length - 1];

//       if (event.shiftKey && document.activeElement === first) {
//         event.preventDefault();
//         last.focus();
//       } else if (!event.shiftKey && document.activeElement === last) {
//         event.preventDefault();
//         first.focus();
//       }
//     };

//     const scrollbarWidth =
//       window.innerWidth - document.documentElement.clientWidth;
//     const { overflow, paddingRight } = document.body.style;

//     document.body.style.overflow = "hidden";
//     if (scrollbarWidth > 0) {
//       document.body.style.paddingRight = `${scrollbarWidth}px`;
//     }

//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.removeEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = overflow;
//       document.body.style.paddingRight = paddingRight;
//     };
//   }, [onClose]);

//   return createPortal(
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 font-montserrat"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <div
//         ref={dialogRef}
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby={titleId}
//         className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
//       >
//         <button
//           ref={closeButtonRef}
//           type="button"
//           onClick={onClose}
//           aria-label="Close dialog"
//           className="absolute top-4 right-4 z-10 rounded-full p-1 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-5 w-5"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//             aria-hidden="true"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M6 18L18 6M6 6l12 12"
//             />
//           </svg>
//         </button>

//         <div className="flex flex-col gap-8 md:gap-10 p-8 md:p-10">
//           {/* Image + Title */}
//           <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
//             <div className="relative w-full md:w-[40%] shrink-0 aspect-4/3">
//               <Image
//                 src={product.image}
//                 alt={product.name}
//                 fill
//                 sizes="(max-width: 768px) 100vw, 40vw"
//                 className="object-contain"
//               />
//             </div>
//             <div>
//               <h2
//                 id={titleId}
//                 className="md:flex-1 text-3xl md:text-4xl lg:text-5xl font-bold text-brand-red leading-tight"
//               >
//                 {product.modalHeading ?? product.name}
//               </h2>
//               {product.description && (
//                 <p className="text-sm md:text-base text-neutral-600 leading-relaxed mt-3">
//                   {product.description}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Technical Details — rendered only if `details` exists */}
//           {product.details ? (
//             <div className="flex flex-col gap-4">
//               <p className="text-sm md:text-base text-neutral-700 underline underline-offset-4">
//                 Technical Details
//               </p>
//               <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 text-sm md:text-base text-neutral-800 list-disc">
//                 {product.details}
//               </ul>
//             </div>
//           ) : (
//             process.env.NODE_ENV === "development" && (
//               <p className="text-xs italic text-neutral-400">
//                 [dev] No details supplied for this item.
//               </p>
//             )
//           )}
//         </div>
//       </div>
//     </div>,
//     document.body,
//   );
// }

// -------------------------------------------------------------

"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { ProductModalData } from "@/hooks/useProductModal";

type ProductModalProps = {
  product: ProductModalData;
  onClose: () => void;
};

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  // Dev-only: makes it obvious whether details actually arrived.
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.log("[ProductModal] opened:", {
      name: product.name,
      hasDetails: Boolean(product.details),
      detailsType: typeof product.details,
    });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-x-0 top-0 h-dvh z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 font-montserrat"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative bg-white rounded-lg shadow-2xl flex flex-col w-full max-w-4xl max-h-full md:max-h-[90dvh] overflow-hidden"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Only this part scrolls, so the close button always stays in view. */}
        <div
          tabIndex={0}
          className="flex min-h-0 flex-col gap-8 md:gap-10 overflow-y-auto overscroll-contain px-5 pb-6 pt-14 md:p-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red"
        >
          {/* Image + Title */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="relative w-full md:w-[40%] shrink-0 aspect-4/3">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-contain"
              />
            </div>
            <div>
              <h2
                id={titleId}
                className="md:flex-1 text-3xl md:text-4xl lg:text-5xl font-bold text-brand-red leading-tight"
              >
                {product.modalHeading ?? product.name}
              </h2>
              {product.description && (
                <p className="text-sm md:text-base text-neutral-600 leading-relaxed mt-3">
                  {product.description}
                </p>
              )}
            </div>
          </div>

          {/* Technical Details — rendered only if `details` exists */}
          {product.details ? (
            <div className="flex flex-col gap-4">
              <p className="text-sm md:text-base text-neutral-700 underline underline-offset-4">
                Technical Details
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 text-sm md:text-base text-neutral-800 list-disc pl-5">
                {product.details}
              </ul>
            </div>
          ) : (
            process.env.NODE_ENV === "development" && (
              <p className="text-xs italic text-neutral-400">
                [dev] No details supplied for this item.
              </p>
            )
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
