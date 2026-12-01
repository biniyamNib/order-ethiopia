"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

import BrandLogo from "@/components/common/brand-logo/brand-logo";
import SectionContainer from "@/components/common/container/section-container";
import NavbarSearch from "@/components/common/search/navbar-search";
import { cn } from "@/lib/utils";
import {
    categories,
    discount,
    heroPattern,
    homeBasket,
    logoWhite,
    shopReels,
    stores,
} from "@/public/images";

type HeroNavItem = {
    title: string;
    href: string;
    icon: StaticImageData;
};

const HERO_NAV_ITEMS: HeroNavItem[] = [
    { title: "Home", href: "/", icon: homeBasket },
    { title: "Stores", href: "/store", icon: stores },
    { title: "Categories", href: "/categories", icon: categories },
    { title: "Discount", href: "/discount", icon: discount },
    { title: "Shop Reels", href: "/reels", icon: shopReels },
];

type NotchCornerProps = {
    position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
};

/**
 * Renders a concave SVG fillet matching the page background so top and bottom
 * hero cutouts blend seamlessly into the outer frame.
 */

function NotchCorner({ position }: NotchCornerProps) {
    const positionClasses: Record<NotchCornerProps["position"], string> = {
        "top-left": "-left-6 top-0",
        "top-right": "-right-6 top-0 scale-x-[-1]",
        "bottom-left": "-left-6 bottom-0 scale-y-[-1]",
        "bottom-right": "-right-6 bottom-0 scale-[-1]",
    };

    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute size-6 fill-background",
                positionClasses[position],
            )}
        >
            <path d="M0 0H24V24A24 24 0 0 0 0 0Z" />
        </svg>
    );
}

const Hero = () => {
    const pathname = usePathname();

    return (
        <SectionContainer className="pt-2.5 pb-3 sm:pt-4 sm:pb-4 lg:pt-4 lg:pb-6">
            <div className="relative w-full rounded-[24px] sm:rounded-[32px]">
                {/* Clipped background artwork and warm orange overlay */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] bg-[#e56a14] sm:rounded-[32px]">
                    <Image
                        src={heroPattern}
                        alt=""
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#d85c0b]/25 via-transparent to-[#f38728]/20" />
                </div>

                {/* Desktop & tablet centered top search notch */}
                <div className="absolute top-0 left-1/2 z-20 hidden -translate-x-1/2 md:block">
                    <div className="relative rounded-b-[26px] bg-background px-4 pt-2 pb-3">
                        <NotchCorner position="top-left" />
                        <NotchCorner position="top-right" />
                        <NavbarSearch variant="pill" />
                    </div>
                </div>

                {/* Top navigation row */}
                <header className="relative z-10 flex items-center justify-between px-4 pt-4 sm:px-7 sm:pt-5 lg:px-9 lg:pt-5">
                    <Link
                        href="/"
                        aria-label="Order Ethiopia home"
                        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <BrandLogo
                            logo={logoWhite}
                            label="Order Ethiopia"
                            markClassName="size-8 sm:size-10"
                            labelClassName="text-base font-semibold tracking-tight text-white sm:text-lg"
                            priority
                        />
                    </Link>

                    <div className="flex items-center gap-2.5">
                        <NavbarSearch variant="icon" className="md:hidden" />

                        <Link
                            href="/auth/signin"
                            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-primary shadow-xs transition hover:bg-white/95 sm:px-6 sm:py-2.5 sm:text-sm"
                        >
                            Sign in
                        </Link>
                    </div>
                </header>

                {/* Main hero body */}
                <div className="relative z-10 px-4 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12 lg:pt-12 lg:pb-12">
                    {/* 5 quick-navigation cards: 3-col mobile, 4-col tablet, 5-col desktop */}
                    <nav
                        aria-label="Primary marketplace sections"
                        className="mx-auto grid w-full max-w-[940px] grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5 lg:grid-cols-5 lg:gap-4"
                    >
                        {HERO_NAV_ITEMS.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname?.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "group flex h-[106px] flex-col justify-between rounded-xl border p-3 transition-all duration-200 sm:h-[124px] sm:rounded-2xl sm:p-4 lg:h-[128px]",
                                        isActive
                                            ? "border-white/55 bg-[#963f07]/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                                            : "border-white/25 bg-white/15 backdrop-blur-[4px] hover:border-white/45 hover:bg-white/22",
                                    )}
                                >
                                    <div className="flex items-start justify-start">
                                        <Image
                                            src={item.icon}
                                            alt={item.title}
                                            className="size-8 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105 sm:size-10"
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <span className="truncate text-xs font-semibold text-white sm:text-sm lg:text-[15px]">
                                            {item.title}
                                        </span>
                                        <span
                                            className={cn(
                                                "flex size-5 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:translate-x-0.5 sm:size-6",
                                                isActive ? "bg-transparent" : "bg-white/15",
                                            )}
                                        >
                                            <ArrowRight className="size-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Headline, subtitle, and tablet/mobile CTA */}
                    <div className="mx-auto mt-8 max-w-2xl text-center sm:mt-10 lg:mt-9">
                        <h1 className="text-[26px] leading-[1.18] font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
                            Your Favorite Shops and
                            <br />
                            Products, One Place
                        </h1>
                        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:mt-3.5 sm:text-sm lg:text-[15px]">
                            Enjoy fast delivery, affordable prices, and thousands of products
                            tailored to your lifestyle.
                        </p>

                        {/* Mobile & tablet CTA inside the hero */}
                        <div className="mt-6 lg:hidden">
                            <Link
                                href="/discount"
                                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-primary shadow-sm transition hover:bg-white/95 sm:px-8 sm:py-3"
                            >
                                Explore Deals
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </SectionContainer>
    );
};

export default Hero;
