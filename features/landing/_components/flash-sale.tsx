"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionContainer from "@/components/common/container/section-container";
import ImageFallback from "@/components/common/image-fallback/image-fallback";
import { cn } from "@/lib/utils";
import {
  allmartLogo,
  merchantBackground,
  queensLogo,
  shoaLogo,
  store10,
  storeIcon,
} from "@/public/images";
import type { AdItem } from "@/types/ads/ad";

const DEFAULT_FLASH_SALE_ADS: AdItem[] = [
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

type FlashSaleProps = {
  ads?: AdItem[];
};

/**
 * Displays featured promotional merchant cards beneath the hero section.
 * On desktop, the first card is stretched by default and hovering any card
 * stretches it smoothly while collapsing the others.
 */
const FlashSale = ({ ads = DEFAULT_FLASH_SALE_ADS }: FlashSaleProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (ads.length === 0) return null;

  return (
    <SectionContainer id="flash-sale" className="pb-6 sm:pb-8">
      <div className="relative rounded-[24px] bg-white p-3.5 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:rounded-[32px] sm:p-5 lg:p-6">
        {/* Desktop Explore Deals pill bridging between Hero and FlashSale */}
        <Link
          href="/discount"
          className="absolute -top-4 left-1/2 z-20 hidden -translate-x-1/2 items-center justify-center rounded-full bg-white px-6 py-2 text-xs font-medium text-primary shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition hover:bg-neutral-50 lg:inline-flex xl:text-sm"
        >
          Explore Deals
        </Link>

        <div
          onMouseLeave={() => setActiveIndex(0)}
          className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible lg:flex lg:items-stretch lg:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {ads.map((ad, index) => {
            const isExpanded = activeIndex === index;

            return (
              <Link
                key={ad.id}
                href={ad.href}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={cn(
                  "group relative flex h-[250px] min-w-[235px] snap-start flex-col justify-between overflow-hidden rounded-[22px] bg-[#e5e5e5] p-3.5 sm:h-[270px] sm:min-w-0 lg:h-[260px] lg:shrink-0 lg:transition-[width] lg:duration-300 lg:ease-out",
                  isExpanded
                    ? "lg:w-[320px] xl:w-[350px]"
                    : "lg:w-[165px] xl:w-[180px]",
                )}
              >
                <ImageFallback
                  src={ad.image}
                  alt={ad.title}
                  fill
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 350px"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />

                {/* Contrast scrim tailored to expanded vs collapsed desktop state */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5",
                    !isExpanded &&
                    "lg:bg-gradient-to-b lg:from-black/45 lg:via-transparent lg:to-black/35",
                  )}
                />

                {/* Expanded card header: circular store logo + category badge */}
                <div
                  className={cn(
                    "relative z-10 flex items-center justify-between gap-2",
                    !isExpanded && "lg:hidden",
                  )}
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-white/80 bg-white shadow-sm">
                    <ImageFallback
                      src={ad.logo}
                      alt={`${ad.title} logo`}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>

                  <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-[4px]">
                    {ad.category}
                  </span>
                </div>

                {/* Collapsed desktop header: compact title + arrow */}
                {!isExpanded && (
                  <div className="relative z-10 hidden items-center justify-between gap-2 lg:flex">
                    <h3 className="truncate text-sm font-bold text-white">
                      {ad.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-white"
                    />
                  </div>
                )}

                {/* Expanded card footer: title, optional description, and arrow */}
                <div
                  className={cn(
                    "relative z-10 flex items-end justify-between gap-3",
                    !isExpanded && "lg:hidden",
                  )}
                >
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
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
};

export default FlashSale;
