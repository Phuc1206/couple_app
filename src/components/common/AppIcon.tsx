import type { ReactNode } from "react";

export type AppIconName = "home" | "diary" | "care" | "plans" | "bear" | "calendar" | "plus" | "trash" | "back" | "next" | "close" | "refresh" | "bell" | "trend" | "sparkles" | "letter" | "heart" | "check" | "grip" | "alert" | "gift" | "cake" | "plane" | "moon" | "smile" | "cloud" | "bowl" | "focus" | "leaf" | "sun";

const drawings: Record<AppIconName, ReactNode> = {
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
  </>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h7" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" /></>,
  back: <><path d="m14 5-7 7 7 7M7 12h14" /></>,
  next: <><path d="m10 5 7 7-7 7M17 12H3" /></>,
  close: <path d="M5 5 19 19M19 5 5 19" />,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9A7 7 0 0 1 18 7l2 5M4 12l2 5a7 7 0 0 0 12.5-2" /></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
  trend: <><path d="M3 19h18M5 15l5-5 4 3 5-7M16 6h3v3" /></>,
  sparkles: <><path d="m12 2 1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z" /></>,
  letter: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="m4 7 8 6 8-6" /><path d="M12 12c-.8-1.1-2.3-.7-2.3.5 0 1 2.3 2.3 2.3 2.3s2.3-1.3 2.3-2.3c0-1.2-1.5-1.6-2.3-.5Z" /></>,
  heart: <path d="M12 21s-8.5-5.4-8.5-11.2A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.5 3.1C20.5 15.6 12 21 12 21Z" />,
  check: <path d="m4 12 5 5L20 6" />,
  grip: <><circle cx="9" cy="6" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="18" r="1" /></>,
  alert: <><path d="M12 21s-8.5-5.4-8.5-11.2A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.5 3.1C20.5 15.6 12 21 12 21Z" /><path d="M12 9v5M12 17h.01" /></>,
  gift: <><rect x="3" y="10" width="18" height="11" rx="1" /><path d="M2 7h20v3H2zM12 7v14M12 7C8 7 6 6 6 4.5 6 2 10 2 12 7Zm0 0c4 0 6-1 6-2.5C18 2 14 2 12 7Z" /></>,
  cake: <><path d="M4 11h16v10H4zM4 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M8 11V8m4 3V8m4 3V8M8 4v1m4-1v1m4-1v1" /></>,
  plane: <><path d="m2 12 20-9-5 18-5-7-6 3 2-6zM12 14 22 3" /></>,
  smile: <><circle cx="12" cy="12" r="9" /><path d="M8 10h.01M16 10h.01M8 14q4 5 8 0" /></>,
  cloud: <path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11 2 4 4 0 1 1 0 8Z" />,
  bowl: <><path d="M3 12h18a9 9 0 0 1-18 0ZM9 21h6M9 8l1-3m4 3 2-5" /></>,
  focus: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  leaf: <><path d="M4 16C2 6 11 5 20 3c0 11-4 18-13 15M4 21l10-11" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></>,
  moon: <path d="M20 14.8A8.5 8.5 0 0 1 9.2 4 8.5 8.5 0 1 0 20 14.8Z" />
};

export default function AppIcon({ name, className = "" }: { name: AppIconName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`inline-block shrink-0 align-middle ${className}`}>
      {drawings[name]}
    </svg>
  );
}
