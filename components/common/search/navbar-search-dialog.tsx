"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import NavbarSearchResults from "./navbar-search-results";
import SearchInput from "./search-input";

type NavbarSearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Accessible search overlay shared by the Hero header and Navbar.
 */
const NavbarSearchDialog = ({ open, onClose }: NavbarSearchDialogProps) => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    onClose();
    router.push(
      trimmed ? `/store?search=${encodeURIComponent(trimmed)}` : "/store",
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Order Ethiopia"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-border bg-white p-4 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          <SearchInput
            value={query}
            onChange={setQuery}
            autoFocus
            onClear={onClose}
          />
        </form>

        <NavbarSearchResults query={query} onSelect={onClose} />
      </div>
    </div>
  );
};

export default NavbarSearchDialog;
