import Link from "next/link";

export type QuickSearchLink = {
  title: string;
  href: string;
};

const QUICK_LINKS: QuickSearchLink[] = [
  { title: "Stores", href: "/store" },
  { title: "Categories", href: "/categories" },
  { title: "Discount", href: "/discount" },
  { title: "Shop Reels", href: "/reels" },
];

type NavbarSearchResultsProps = {
  query: string;
  onSelect: () => void;
};

/**
 * Displays quick marketplace destinations and filtered suggestions inside the
 * search dialog.
 */
const NavbarSearchResults = ({ query, onSelect }: NavbarSearchResultsProps) => {
  const trimmed = query.trim();
  const filteredLinks = trimmed
    ? QUICK_LINKS.filter((item) =>
        item.title.toLowerCase().includes(trimmed.toLowerCase()),
      )
    : QUICK_LINKS;

  return (
    <div className="mt-4 space-y-3">
      {trimmed && (
        <Link
          href={`/store?search=${encodeURIComponent(trimmed)}`}
          onClick={onSelect}
          className="flex items-center justify-between rounded-xl bg-primary/5 px-3.5 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/10"
        >
          <span>Search stores &amp; products for &ldquo;{trimmed}&rdquo;</span>
          <span className="text-xs">Enter ↵</span>
        </Link>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-neutral-500">
          Quick links:
        </span>
        {(filteredLinks.length > 0 ? filteredLinks : QUICK_LINKS).map(
          (item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onSelect}
              className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-primary/10 hover:text-primary"
            >
              {item.title}
            </Link>
          ),
        )}
      </div>
    </div>
  );
};

export default NavbarSearchResults;
