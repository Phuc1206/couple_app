import { useLocation, useNavigate } from "react-router-dom";
import EmojiIcon from "./EmojiIcon";

const items = [
  {
    icon: "🏠",
    label: "Nhà",
    path: "/"
  },
  {
    icon: "📖",
    label: "Nhật ký",
    path: "/diary"
  },
  {
    icon: "🆘",
    label: "Cần nhau",
    path: "/sos"
  },
  {
    icon: "✅",
    label: "Kế hoạch",
    path: "/todo"
  },
  {
    icon: "🐻",
    label: "Cá nhân",
    path: "/profile"
  }
];

export default function BottomNav() {
  const navigate = useNavigate();

  const location = useLocation();

  return (
    <nav aria-label="Điều hướng chính" className="flex w-full justify-center">
      <div className="app-pastel-nav relative flex w-full items-center justify-between rounded-[28px] border border-stone-200 px-2 py-2 sm:px-4 sm:py-3">
        {items.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              aria-current={isActive ? "page" : undefined}
              className="group no-drag relative flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-1 transition-all duration-300"
            >
              <EmojiIcon
                emoji={item.icon}
                className={`text-xl transition-all duration-300 ${
                  isActive ? `scale-110 text-rose-700` : `text-stone-500 group-hover:scale-105 group-hover:text-stone-700`
                } `}
              />

              <span
                className={`text-[10px] font-medium transition-all duration-300 ${
                  isActive ? `text-rose-700` : `text-stone-500 group-hover:text-stone-700`
                } `}
              >
                {item.label}
              </span>

            </button>
          );
        })}
      </div>
    </nav>
  );
}
