import type { StaticImageData } from "next/image";

export type ProductItem = {
  id: string | number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description?: string;
  image: StaticImageData | string;
  storeLogo: StaticImageData | string;
  href: string;
};
