import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionContainerProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/**
 * Shared horizontal page container ensuring consistent alignment and outer
 * gutters across landing and public sections.
 */
const SectionContainer = ({
  children,
  className,
  id,
}: SectionContainerProps) => {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-[1440px] px-2.5 sm:px-4 lg:px-5",
        className,
      )}
    >
      {children}
    </section>
  );
};

export default SectionContainer;
