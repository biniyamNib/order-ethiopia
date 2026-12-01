"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, LayoutGrid } from "lucide-react";

import SectionContainer from "@/components/common/container/section-container";
import ImageFallback from "@/components/common/image-fallback/image-fallback";
import ProductGrid from "@/components/common/product-card/product-grid";
import { cn } from "@/lib/utils";
import {
  allmartLogo,
  bag,
  category,
  category1,
  category4,
  category5,
  category6,
  category8,
  product,
  product1,
  product2,
  product3,
  product4,
  product5,
  product6,
  product7,
  product8,
  product9,
  productDetail1,
  queensLogo,
  shoaLogo,
  storeIcon,
} from "@/public/images";
import type { CategoryFilterItem } from "@/types/categories/category";
import type { ProductItem } from "@/types/product/product";

const CATEGORY_FILTERS: CategoryFilterItem[] = [
  { id: "all", label: "All" },
  { id: "Cosmetics", label: "Cosmetics", image: category1 },
  { id: "Electronics", label: "Electronics", image: category5 },
  { id: "Furniture", label: "Furniture", image: category },
  { id: "Clothing", label: "Clothing", image: category6 },
  { id: "Bag", label: "Bag", image: bag },
  { id: "Food", label: "Food", image: category8 },
];

const DEFAULT_FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 155,
    name: "JBL Wireless Headphones",
    price: 85,
    originalPrice: 115,
    category: "Electronics",
    description: "Deep bass wireless over-ear headphones for daily listening.",
    image: product2,
    storeLogo: queensLogo,
    href: "/products/155",
  },
  {
    id: 156,
    name: "Sokolov Black Scrub",
    price: 1.15,
    category: "Cosmetics",
    description: "Exfoliating black diamond body scrub for smooth skin.",
    image: product,
    storeLogo: shoaLogo,
    href: "/products/156",
  },
  {
    id: 157,
    name: "Wave T2 Wireless Earbuds",
    price: 1.05,
    originalPrice: 1.15,
    category: "Electronics",
    description: "True wireless earbuds with compact LED charging case.",
    image: product3,
    storeLogo: storeIcon,
    href: "/products/157",
  },
  {
    id: 158,
    name: "Redmi Smart Projector",
    price: 115,
    category: "Electronics",
    description: "Portable smart home cinema projector with crisp optics.",
    image: product6,
    storeLogo: allmartLogo,
    href: "/products/158",
  },
  {
    id: 159,
    name: "Pro 2F Earbuds",
    price: 1275,
    originalPrice: 1725,
    category: "Electronics",
    description: "Compact wireless audio pods with active noise reduction.",
    image: product7,
    storeLogo: queensLogo,
    href: "/products/159",
  },
  {
    id: 73,
    name: "Coffee Face Wash",
    price: 4080,
    originalPrice: 5500,
    category: "Cosmetics",
    description: "Antioxidant rich formula that revives dull and tired skin.",
    image: product1,
    storeLogo: queensLogo,
    href: "/products/73",
  },
  {
    id: 74,
    name: "Timeless Skincare Set",
    price: 1445,
    originalPrice: 1955,
    category: "Cosmetics",
    description: "Hydrating vitamin C spray, squalane oil, and argan serum.",
    image: product8,
    storeLogo: queensLogo,
    href: "/products/74",
  },
  {
    id: 75,
    name: "Renew Sun Protect Cream",
    price: 1870,
    originalPrice: 2530,
    category: "Cosmetics",
    description: "SPF 50 daily moisturizing cream with gentle UV protection.",
    image: category1,
    storeLogo: queensLogo,
    href: "/products/75",
  },
  {
    id: 76,
    name: "Bio-Curcuma Supplement",
    price: 1275,
    originalPrice: 1725,
    category: "Food",
    description: "Natural turmeric and ginger dietary supplement capsules.",
    image: product4,
    storeLogo: queensLogo,
    href: "/products/76",
  },
  {
    id: 77,
    name: "Holistica Gummy Jar",
    price: 1232.5,
    originalPrice: 1667.5,
    category: "Food",
    description: "Fruit-flavored wellness gummies in a 30-count sealed jar.",
    image: product5,
    storeLogo: queensLogo,
    href: "/products/77",
  },
  {
    id: 63,
    name: "Velvet Accent Armchair",
    price: 1232.5,
    originalPrice: 1667.5,
    category: "Furniture",
    description: "Modern pleated armchair with gold-finished tapered legs.",
    image: category,
    storeLogo: queensLogo,
    href: "/products/63",
  },
  {
    id: 64,
    name: "Fresh Grocery Basket",
    price: 950,
    originalPrice: 1200,
    category: "Food",
    description: "Curated daily fresh produce and pantry essentials.",
    image: category4,
    storeLogo: storeIcon,
    href: "/products/64",
  },
  {
    id: 65,
    name: "Ultra Dish Wash Pack",
    price: 420,
    category: "Cosmetics",
    description: "Concentrated household liquid cleanser for daily care.",
    image: product9,
    storeLogo: allmartLogo,
    href: "/products/65",
  },
  {
    id: 66,
    name: "Classic Leather Travel Bag",
    price: 3450,
    originalPrice: 4100,
    category: "Bag",
    description: "Handcrafted genuine Ethiopian leather weekender bag.",
    image: productDetail1,
    storeLogo: queensLogo,
    href: "/products/66",
  },
  {
    id: 67,
    name: "Everyday Cotton Apparel Pack",
    price: 1650,
    originalPrice: 2100,
    category: "Clothing",
    description: "Breathable casual tees and polo essentials in assorted colors.",
    image: category6,
    storeLogo: allmartLogo,
    href: "/products/67",
  },
];

type FeaturedProductsProps = {
  products?: ProductItem[];
  categories?: CategoryFilterItem[];
};

/**
 * Displays the filterable Featured Products catalog section with category
 * pills, responsive grid, and link to the full featured products page.
 */
const FeaturedProducts = ({
  products = DEFAULT_FEATURED_PRODUCTS,
  categories = CATEGORY_FILTERS,
}: FeaturedProductsProps) => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") return products.slice(0, 11);
    return products.filter(
      (item) => item.category.toLowerCase() === selectedCategory.toLowerCase(),
    );
  }, [products, selectedCategory]);

  return (
    <SectionContainer id="featured-products" className="py-4 sm:py-6 lg:py-8">
      {/* Header row */}
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Featured Products
          </h2>
          <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
            Browse through the categories and choose the store or agents from
            the stores where you&apos;d like to shop for your items.
          </p>
        </div>

        <Link
          href="/featured-products"
          className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-primary/90 sm:w-auto"
        >
          <span>View All</span>
          <ChevronRight className="size-4" />
        </Link>
      </div>

      {/* Category filter pills */}
      <div
        role="tablist"
        aria-label="Filter featured products by category"
        className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:mt-5 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm",
                isActive
                  ? "border-primary bg-primary text-white shadow-xs"
                  : "border-neutral-100 bg-white text-neutral-800 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:border-primary/40",
              )}
            >
              {cat.id === "all" ? (
                <LayoutGrid className="size-4 shrink-0" />
              ) : (
                cat.image && (
                  <span className="relative size-5 shrink-0 overflow-hidden rounded-full bg-neutral-100 sm:size-6">
                    <ImageFallback
                      src={cat.image}
                      alt=""
                      fill
                      sizes="24px"
                      className="object-cover"
                    />
                  </span>
                )
              )}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Product grid */}
      <div className="mt-5">
        {visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-4 py-12 text-center shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <p className="text-sm font-medium text-neutral-600">
              No featured products found in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-3 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/15"
            >
              Show all products
            </button>
          </div>
        )}
      </div>
    </SectionContainer>
  );
};

export default FeaturedProducts;
