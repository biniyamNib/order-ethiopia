import type { StaticImageData } from "next/image";

export type CategoryFilterItem = {
  id: string;
  label: string;
  image?: StaticImageData | string;
};
