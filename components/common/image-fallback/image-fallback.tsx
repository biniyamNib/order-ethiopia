"use client";

import { useState } from "react";
import Image, { type ImageProps, type StaticImageData } from "next/image";

import { storeIcon } from "@/public/images";

type ImageFallbackProps = Omit<ImageProps, "src"> & {
  src: StaticImageData | string;
  fallbackSrc?: StaticImageData | string;
};

/**
 * Wrapper around Next.js Image that gracefully falls back to a local asset
 * when a remote or dynamic image fails to load.
 */
const ImageFallback = ({
  src,
  fallbackSrc = storeIcon,
  alt,
  onError,
  ...props
}: ImageFallbackProps) => {
  const [failedSrc, setFailedSrc] = useState<StaticImageData | string | null>(
    null,
  );
  const resolvedSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <Image
      {...props}
      src={resolvedSrc}
      alt={alt}
      onError={(event) => {
        if (failedSrc !== src) {
          setFailedSrc(src);
        }
        onError?.(event);
      }}
    />
  );
};

export default ImageFallback;
