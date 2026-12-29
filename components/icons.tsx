import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const SearchIcon = () => <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icon>;
export const HeartIcon = () => <Icon><path d="M12 20s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.400-8 11-8 11Z" /></Icon>;
export const UserIcon = () => <Icon><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></Icon>;
export const BagIcon = () => <Icon><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></Icon>;
export const MenuIcon = () => <Icon><path d="M3 7h18M3 12h18M3 17h18" /></Icon>;
export const CloseIcon = () => <Icon><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronLeft = () => <Icon><path d="m15 6-6 6 6 6" /></Icon>;
export const ChevronRight = () => <Icon><path d="m9 6 6 6-6 6" /></Icon>;
export const ArrowUpRight = () => <Icon><path d="M7 17 17 7M8 7h9v9" /></Icon>;
