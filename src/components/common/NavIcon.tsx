import type { ReactNode } from "react";

export type NavIconName = "home" | "diary" | "care" | "plans" | "bear";

const drawings: Record<NavIconName, ReactNode> = {
  home: <>
    <path d="m3.5 10 8.5-7 8.5 7v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    <path d="M9.5 21v-7h5v7" />
    <path d="M12 10.3c-.7-1.2-2.5-.9-2.5.5 0 1.1 2.5 2.6 2.5 2.6s2.5-1.5 2.5-2.6c0-1.4-1.8-1.7-2.5-.5Z" />
  </>,
  diary: <>
    <path d="M5 3.5h12a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2z" />
    <path d="M5 18.5a2 2 0 0 1 2-2h12M9 3.5v13" />
    <path d="M14 8.8c-.6-1-2-.7-2 .4 0 .9 2 2.1 2 2.1s2-1.2 2-2.1c0-1.1-1.4-1.4-2-.4Z" />
  </>,
  care: <>
    <path d="M12 9.3c-1.2-1.9-4.1-1.5-4.1.8 0 2 4.1 4.7 4.1 4.7s4.1-2.7 4.1-4.7c0-2.3-2.9-2.7-4.1-.8Z" />
    <path d="M3 13.5v2.6c0 .6.3 1.2.8 1.6l3.9 3h3.2c.9 0 1.5-.7 1.5-1.5s-.6-1.5-1.5-1.5H8.7l-2-1.8" />
    <path d="M21 13.5v2.6c0 .6-.3 1.2-.8 1.6l-3.9 3h-3.2M6.7 15.9 5.2 14c-.7-.9-2.2-.4-2.2.7M17.3 15.9l1.5-1.9c.7-.9 2.2-.4 2.2.7" />
  </>,
  plans: <>
    <rect x="4" y="3.5" width="16" height="17" rx="2" />
    <path d="m7.5 9 1.3 1.3L11 8M13.5 9h3M7.5 15.5h3M13.5 15.5h3" />
  </>,
  bear: <>
    <path d="M5.8 8.3a3 3 0 1 1 4-4.3 8.5 8.5 0 0 1 4.4 0 3 3 0 1 1 4 4.3A8 8 0 0 1 20 13.5a8 8 0 0 1-16 0 8 8 0 0 1 1.8-5.2Z" />
    <path d="M9 12h.01M15 12h.01" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M10.5 15.1c.5-.5 2.5-.5 3 0 .4.4-.5 1.3-1.5 1.3s-1.9-.9-1.5-1.3ZM12 16.4v1.2m0 0c-.5.5-1 .6-1.5.3m1.5-.3c.5.5 1 .6 1.5.3" />
  </>
};

export default function NavIcon({ name, className = "" }: { name: NavIconName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {drawings[name]}
    </svg>
  );
}
