"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import NavbarSearchDialog from "./navbar-search-dialog";

type NavbarSearchProps = {
  variant?: "pill" | "icon";
  className?: string;
};

/**
 * Search trigger that renders either the desktop pill prompt or the mobile
 * circular icon button and opens the shared search dialog.
 */
const NavbarSearch = ({ variant = "pill", className }: NavbarSearchProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search products, stores or categories"
          className={cn(
            "flex size-10 items-center justify-center rounded-full bg-white text-neutral-800 shadow-xs transition hover:bg-white/95",
            className,
          )}
        >
          <Search className="size-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "flex w-[320px] items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-left text-sm shadow-xs transition hover:border-primary/40 lg:w-[390px]",
            className,
          )}
        >
          <Search className="size-4 shrink-0 text-neutral-400" />
          <span className="truncate text-neutral-400">
            Search for{" "}
            <strong className="font-semibold text-neutral-900">
              Products, Stores or Categories
            </strong>
          </span>
        </button>
      )}

      <NavbarSearchDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default NavbarSearch;
