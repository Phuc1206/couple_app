import { useLocation, useNavigate } from "react-router-dom";
import NavIcon, { type NavIconName } from "./NavIcon";

const items: { icon: NavIconName; label: string; path: string }[] = [
  {
    icon: "home",
    label: "Nhà",
    path: "/"
  },
  {
    icon: "diary",
    label: "Nhật ký",
    path: "/diary"
  },
  {
    icon: "care",
    label: "Cần nhau",
    path: "/sos"
  },
  {
    icon: "plans",
    label: "Kế hoạch",
    path: "/todo"
  },
  {
    icon: "bear",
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
              className={`group no-drag relative flex min-h-12 min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-2xl transition-colors duration-200 ${isActive ? "bg-rose-100/80" : "hover:bg-stone-100"}`}
            >
              <NavIcon
                name={item.icon}
                className={`h-6 w-6 transition-colors duration-200 ${
                  isActive ? `text-rose-700` : `text-stone-600 group-hover:text-stone-800`
                } `}
              />

              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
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
