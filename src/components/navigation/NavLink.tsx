"use client";

import { scrollToSection, type NavItem } from "@/data/navigation";

interface NavLinkProps {
  item: NavItem;
  isActive?: boolean;
  onSelect?: (item: NavItem) => void;
}

/**
 * Desktop navigation link (DM Sans 600, 18-20px at 1440px).
 * Marks unavailable future-section destinations clearly without broken routes.
 */
export function NavLink({ item, isActive = false, onSelect }: NavLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (item.available) {
      scrollToSection(item.href);
    }
    onSelect?.(item);
  };

  return (
    <a
      href={item.href}
      onClick={handleClick}
      aria-current={isActive ? "location" : undefined}
      aria-disabled={!item.available ? "true" : undefined}
      title={!item.available ? item.phaseNote : undefined}
      className={`group relative inline-flex items-center whitespace-nowrap py-1.5 font-sans text-[17px] font-semibold tracking-[-0.01em] transition-colors duration-250 lg:text-[19px] ${
        item.available
          ? "text-[var(--hero-cream)] hover:text-[var(--hero-pink)]"
          : "cursor-not-allowed text-[var(--hero-cream)]/60"
      }`}
    >
      <span>{item.label}</span>
      {item.available && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[var(--hero-pink)] transition-transform duration-300 ease-out ${
            isActive
              ? "origin-left scale-x-100"
              : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
          }`}
        />
      )}
    </a>
  );
}
