import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import SectionContainer from "@/components/common/container/section-container";
import ImageFallback from "@/components/common/image-fallback/image-fallback";
import {
  allmartLogo,
  merchantBackground,
  queensLogo,
  shoaLogo,
  store10,
  storeIcon,
} from "@/public/images";
import type { AdItem } from "@/types/ads/ad";

const DEFAULT_MERCHANT_ADS: AdItem[] = [
  {
    id: "green-mart",
    title: "Green Mart",
    category: "E Business",
    image: merchantBackground,
    logo: storeIcon,
    href: "/store/green-mart",
  },
  {
    id: "shoa-supermarket",
    title: "Shoa Supermarket",
    category: "E Business",
    image: shoaLogo,
    logo: queensLogo,
    href: "/store/shoa",
  },
  {
    id: "all-mart",
    title: "All mart",
    description:
      "ALL MART is a company located in Addis Ababa, Ethiopia. The company is...",
    category: "Retail",
    image: store10,
    logo: allmartLogo,
    href: "/store/all-mart",
  },
];

type MerchantAdsProps = {
  ads?: AdItem[];
};

/**
 * Displays featured merchant promotional cards directly beneath the hero
 * section inside a rounded white container.
 */

const MerchantAds = ({ ads = DEFAULT_MERCHANT_ADS }: MerchantAdsProps) => {
  if (ads.length === 0) return null;

  return (
    <SectionContainer id="merchant-ads" className="pb-6 sm:pb-8">
      <div className="rounded-[24px] bg-white p-3.5 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:rounded-[32px] sm:p-5 lg:px-6 lg:pt-7 lg:pb-6">
        <div className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {ads.map((ad) => (
            <Link
              key={ad.id}
              href={ad.href}
              className="group relative flex h-[265px] min-w-[235px] snap-start flex-col justify-between overflow-hidden rounded-[22px] bg-[#e5e5e5] p-3.5 sm:h-[280px] sm:min-w-0 lg:h-[290px]"
            >
              <ImageFallback
                src={ad.image}
                alt={ad.title}
                fill
                sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-white/80 bg-white shadow-sm">
                  <ImageFallback
                    src={ad.logo}
                    alt={`${ad.title} logo`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>

                <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-[4px]">
                  {ad.category}
                </span>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-bold text-white">
                    {ad.title}
                  </h3>
                  {ad.description && (
                    <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/85">
                      {ad.description}
                    </p>
                  )}
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};

export default MerchantAds;
