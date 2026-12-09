import { useState } from "react";
import { getCountdown, getDaysUntil } from "../../../utils/dateUtils";
import type { IHomeData, ISpecialDay } from "../../../firebase/home.service";
import EmojiIcon from "../../../components/common/EmojiIcon";

interface Props {
  homeData: IHomeData | null;
  setIsModalOpen: (open: boolean) => void;
  onDeleteSpecialDay: (id: string) => void;
}

const dayConfig: Record<ISpecialDay["type"], { icon: string; label: string; colorClass: string }> = {
  anniversary: { icon: "💕", label: "Kỷ niệm", colorClass: "text-pink-300 bg-pink-500/10 border-pink-500/10" },
  birthday: { icon: "🎂", label: "Sinh nhật", colorClass: "text-amber-300 bg-amber-500/10 border-amber-500/10" },
  valentine: { icon: "💝", label: "Valentine", colorClass: "text-red-300 bg-red-500/10 border-red-500/10" },
  travel: { icon: "✈️", label: "Chuyến đi", colorClass: "text-emerald-300 bg-emerald-500/10 border-emerald-500/10" }
};

const formatEventDate = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(year, month - 1, day)
  );
};

export default function SpecialDaysCard({ homeData, setIsModalOpen, onDeleteSpecialDay }: Props) {
  const [showAll, setShowAll] = useState(false);
  const specialDays = homeData?.specialDays ?? [];
  const sortedEvents = specialDays
    .map((day) => ({
      day,
      daysUntil: getDaysUntil(day.date, day.type !== "travel")
    }))
    .sort((a, b) => {
      const aIsUpcoming = a.daysUntil >= 0;
      const bIsUpcoming = b.daysUntil >= 0;

      if (aIsUpcoming !== bIsUpcoming) return aIsUpcoming ? -1 : 1;
      return aIsUpcoming ? a.daysUntil - b.daysUntil : b.daysUntil - a.daysUntil;
    });
  const upcomingCount = sortedEvents.filter((event) => event.daysUntil >= 0).length;
  const visibleEvents = showAll ? sortedEvents : sortedEvents.slice(0, 3);

  return (
    <section className="app-pastel-panel rounded-2xl border border-white/5 bg-white/[0.02] p-4" aria-label="Mốc thời gian mong đợi">
      <header className="flex items-center justify-between gap-3 border-b border-white/5 pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <EmojiIcon emoji="🗓️" className="text-base" />
          <div className="min-w-0">
            <h2 className="truncate text-[11px] font-semibold text-white/75">Mốc thời gian mong đợi</h2>
            <p className="mt-0.5 text-[10px] text-white/35">
              {upcomingCount ? `${upcomingCount} mốc sắp tới` : "Lưu giữ những ngày đặc biệt"}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Thêm ngày đặc biệt"
          onClick={() => setIsModalOpen(true)}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-pink-500/10 text-pink-200 transition-colors hover:bg-pink-500/20"
        >
          <EmojiIcon emoji="➕" className="text-base" />
        </button>
      </header>

      {visibleEvents.length ? (
        <div className="mt-3 space-y-2">
          {visibleEvents.map(({ day, daysUntil }) => {
            const config = dayConfig[day.type];

            return (
              <article
                key={day.id}
                className="app-pastel-soft flex min-w-0 items-center gap-3 rounded-xl border border-white/5 bg-white/[0.035] p-3"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${config.colorClass}`}>
                  <EmojiIcon emoji={config.icon} className="text-lg" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-semibold text-white/90">{day.title}</h3>
                  <p className="mt-1 text-[10px] text-white/45">
                    {config.label} · {formatEventDate(day.date)}
                    {day.type !== "travel" && " · lặp hằng năm"}
                  </p>
                  <p className={`mt-1 text-[11px] font-semibold ${daysUntil < 0 ? "text-white/35" : config.colorClass.split(" ")[0]}`}>
                    {getCountdown(day.date, day.type !== "travel")}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Xóa mốc ${day.title}`}
                  onClick={() => onDeleteSpecialDay(day.id)}
                  className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-white/35 transition-colors hover:bg-red-400/10 hover:text-red-200"
                >
                  <EmojiIcon emoji="🗑️" className="text-sm" />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-white/10 px-4 py-5 text-center">
          <p className="text-2xl" aria-hidden="true">💌</p>
          <p className="mt-2 text-xs font-medium text-white/65">Chưa có mốc nào được thêm</p>
          <p className="mt-1 text-[10px] text-white/40">Lưu ngày kỷ niệm, sinh nhật hoặc chuyến đi sắp tới.</p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-3 min-h-11 rounded-full bg-pink-400/15 px-4 text-xs font-semibold text-pink-200 hover:bg-pink-400/25"
          >
            Thêm mốc đầu tiên
          </button>
        </div>
      )}

      {sortedEvents.length > 3 && (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((expanded) => !expanded)}
          className="mt-2 flex min-h-11 w-full items-center justify-center rounded-xl text-xs font-medium text-white/50 transition-colors hover:bg-white/[0.04] hover:text-white/80"
        >
          {showAll ? "Thu gọn danh sách" : `Xem tất cả ${sortedEvents.length} mốc`}
        </button>
      )}
    </section>
  );
}
