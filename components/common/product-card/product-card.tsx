"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

import ImageFallback from "@/components/common/image-fallback/image-fallback";
import { cn } from "@/lib/utils";
import type { ProductItem } from "@/types/product/product";

type ProductCardProps = {
  product: ProductItem;
};

/**
 * Reusable marketplace product card displaying the product photo, store logo,
 * wishlist toggle, price, original price, category tag, and description.
 */
const ProductCard = ({ product }: ProductCardProps) => {
  const [wishlisted, setWishlisted] = useState(false);

  const handleToggleWishlist = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setWishlisted((prev) => !prev);
  };

  return (
    <Link
      href={product.href}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white p-2 shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
        <ImageFallback
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 20vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />

        {/* Store avatar badge */}
        <span className="absolute top-2.5 left-2.5 z-10 size-7 overflow-hidden rounded-full border border-white/80 bg-white shadow-xs sm:size-8">
          <ImageFallback
            src={product.storeLogo}
            alt="Store logo"
            fill
            sizes="32px"
            className="object-cover"
          />
        </span>

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute top-2.5 right-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-white/95 text-neutral-700 shadow-xs transition hover:scale-105"
        >
          <Heart
            className={cn(
              "size-4 transition-colors",
              wishlisted && "fill-primary text-primary",
            )}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-2.5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="text-base font-bold text-neutral-900 sm:text-lg">
              {product.price}
            </span>
            <span className="text-xs font-semibold text-neutral-800">Birr</span>
            {product.originalPrice && (
              <span className="truncate text-[11px] text-neutral-400 line-through">
                {product.originalPrice} Birr
              </span>
            )}
          </div>

          <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
            {product.category}
          </span>
        </div>

        <h3 className="mt-1 truncate text-sm font-bold text-neutral-900">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-0.5 truncate text-xs text-neutral-400">
            {product.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
