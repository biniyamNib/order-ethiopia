import { cn } from "@/lib/utils";
import type { ProductItem } from "@/types/product/product";
import ProductCard from "./product-card";

type ProductGridProps = {
  products: ProductItem[];
  className?: string;
};

/**
 * Responsive product grid displaying 2 columns on mobile, 3 on tablet,
 * 4 on medium screens, and 5 columns on desktop.
 */
const ProductGrid = ({ products, className }: ProductGridProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5",
        className,
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
