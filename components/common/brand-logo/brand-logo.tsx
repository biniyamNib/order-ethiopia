import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  logo: StaticImageData;
  label?: string;
  className?: string;
  markClassName?: string;
  labelClassName?: string;
  hideLabelOnMobile?: boolean;
  priority?: boolean;
};

const BrandLogo = ({
  logo,
  label = "Order Ethiopia",
  className,
  markClassName,
  labelClassName,
  hideLabelOnMobile = false,
  priority = false,
}: BrandLogoProps) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <span
      className={cn(
        "relative block size-10 shrink-0 overflow-hidden",
        markClassName,
      )}
    >
      <Image
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute inset-y-0 left-0 h-full w-auto max-w-none object-contain object-left"
        priority={priority}
      />
    </span>
    <span
      className={cn(
        "whitespace-nowrap font-semibold text-primary",
        hideLabelOnMobile && "hidden md:inline",
        labelClassName,
      )}
    >
      {label}
    </span>
  </span>
);

export default BrandLogo;
