"use client";

import { Search, X } from "lucide-react";

import { cn } from "@/lib/utils";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  onClear?: () => void;
  className?: string;
};

/**
 * Reusable pill search input with leading magnifying glass and clear button.
 */
const SearchInput = ({
  value,
  onChange,
  placeholder = "Search for Products, Stores or Categories...",
  autoFocus = false,
  onClear,
  className,
}: SearchInputProps) => {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 focus-within:border-primary",
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-neutral-400" />
      <input
        type="search"
        autoFocus={autoFocus}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
      />
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Close search"
          className="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-200/70 hover:text-neutral-700"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
