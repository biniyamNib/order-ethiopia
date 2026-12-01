import type { StaticImageData } from "next/image";

export type AdItem = {
  id: string;
  title: string;
  description?: string;
  category: string;
  image: StaticImageData | string;
  logo: StaticImageData | string;
  href: string;
  storeId?: string;
};
