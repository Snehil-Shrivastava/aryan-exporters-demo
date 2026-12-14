"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import type { StaticImageData } from "next/image";

/**
 * Shape of the product passed into the modal.
 * `details` MUST be included here or the catalog's `open(...)` call has
 * nowhere to put it and the modal will receive `undefined`.
 */
export type ProductModalData = {
  name: string;
  modalHeading?: string;
  description?: string;
  image: StaticImageData | string;
  details?: ReactNode;
};

export function useProductModal() {
  const [product, setProduct] = useState<ProductModalData | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (data: ProductModalData, trigger?: HTMLElement | null) => {
      triggerRef.current =
        trigger ?? (document.activeElement as HTMLElement | null);
      setProduct(data);
    },
    [],
  );

  const close = useCallback(() => {
    const trigger = triggerRef.current;
    triggerRef.current = null;
    setProduct(null);
    requestAnimationFrame(() => trigger?.focus?.());
  }, []);

  return { product, open, close };
}
