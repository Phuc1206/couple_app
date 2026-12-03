import { Home, User, ListTodo, NotepadText, Siren } from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

const items = [
  {
    icon: Home,
    label: "HOME",
    path: "/"
  },
  {
    icon: NotepadText,
    label: "DIARY",
    path: "/diary"
  },
  {
    icon: Siren,
    label: "SOS",
    path: "/sos"
  },
  {
    icon: ListTodo,
    label: "TODO",
    path: "/todo"
  },
  {
    icon: User,
    label: "YOU",
    path: "/profile"
  }
];

export default function BottomNav() {
  const navigate = useNavigate();

  const location = useLocation();

  return (
    <nav aria-label="Điều hướng chính" className="flex w-full justify-center">
      <div className="relative flex w-full items-center justify-between rounded-[40px] border border-white/10 bg-white/5 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-3xl before:pointer-events-none before:absolute before:inset-0 before:rounded-[40px] before:bg-gradient-to-br before:from-white/10 before:to-transparent sm:px-6 sm:py-5">
        {items.map((item) => {
          const Icon = item.icon;

          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              aria-current={isActive ? "page" : undefined}
              className="group no-drag relative flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-1 transition-all duration-300"
            >
              <Icon
                size={20}
                className={`transition-all duration-300 ${
                  isActive ? `scale-110 text-white` : `text-white/45 group-hover:scale-105 group-hover:text-white/80`
                } `}
              />

              <span
                className={`text-[10px] font-light tracking-[2px] transition-all duration-300 ${
                  isActive ? `text-white` : `text-white/45 group-hover:text-white/80`
                } `}
              >
                {item.label}
              </span>

              {/* ACTIVE DOT */}

              {isActive && (
                <div className="absolute -bottom-3 h-2 w-2 animate-pulse rounded-full bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.9)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
