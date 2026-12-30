import AppIcon from "../../../components/common/AppIcon";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAnniversaryDiaries, type IDiaryTimelineItem } from "../../../firebase/diary.service";
import { anniversaryDate } from "../../../constant/variable";
import type { ISpecialDay } from "../../../firebase/home.service";

interface Props {
  specialDays: ISpecialDay[];
}

const getDateParts = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day };
};

const formatMemoryDate = (date: string) => {
  const { year, month, day } = getDateParts(date);
  return new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(year, month - 1, day)
  );
};

const hasDiaryContent = (entry?: IDiaryTimelineItem["phucData"]) =>
  Boolean(entry?.note?.trim() || entry?.whatILove?.trim());

export default function AnniversaryMemoryCard({ specialDays }: Props) {
  const [diaries, setDiaries] = useState<IDiaryTimelineItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const today = new Date();
    const monthDay = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    void getAnniversaryDiaries(monthDay, Number(anniversaryDate.slice(0, 4)), today.getFullYear())
      .then((entries) => {
        if (isMounted) setDiaries(entries);
      })
      .catch((error) => {
        console.error("Could not load anniversary memories:", error);
        if (isMounted) setLoadError(true);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) return null;

  if (loadError) {
    return (
      <p role="status" className="rounded-2xl border border-rose-200/10 bg-rose-300/5 px-4 py-3 text-xs text-stone-600">
        Chưa thể mở lại kỷ niệm hôm nay. Thử tải lại trang sau nhé.
      </p>
    );
  }

  const today = new Date();
  const monthDay = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const todayYear = today.getFullYear();
  const diaryMemory = diaries.find((entry) => {
    const { year } = getDateParts(entry.id);
    const entryMonthDay = entry.id.slice(5);

    return (
      year < todayYear &&
      entryMonthDay === monthDay &&
      (hasDiaryContent(entry.phucData) || hasDiaryContent(entry.linhData))
    );
  });
  const eventMemories = specialDays.filter((event) => {
    const { year } = getDateParts(event.date);
    return year < todayYear && event.date.slice(5) === monthDay;
  });

  if (!diaryMemory && eventMemories.length === 0) return null;

  return (
    <section className="app-pastel-memory rounded-3xl border p-4 shadow-lg" aria-label="Kỷ niệm ngày này những năm trước">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pink-300/15">
          <AppIcon name="bear" className="text-2xl" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-rose-800">Ngày này năm trước...</h2>
          <p className="mt-1 text-[11px] text-stone-600">Một chút kỷ niệm cũ, để hôm nay thêm ngọt ngào.</p>
        </div>
      </div>

      {diaryMemory && (
        <div className="mt-4 rounded-2xl border border-stone-200 bg-[#fffaf2]/70 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold text-amber-800">{formatMemoryDate(diaryMemory.id)}</p>
            <Link to="/diary" className="inline-flex items-center gap-1 text-[10px] font-medium text-rose-700 hover:text-stone-800">
              Mở sổ <AppIcon name="next" />
            </Link>
          </div>
          {hasDiaryContent(diaryMemory.phucData) && (
            <div className="mb-2 rounded-xl bg-blue-200/[0.06] p-2.5">
              <p className="text-[10px] font-semibold text-blue-800">Phúc đã viết</p>
              {diaryMemory.phucData?.note && <p className="mt-1 text-xs leading-relaxed text-stone-700">{diaryMemory.phucData.note}</p>}
              {diaryMemory.phucData?.whatILove && (
                <p className="mt-1 flex items-start gap-1 text-[11px] leading-relaxed text-rose-700"><AppIcon name="heart" className="mt-0.5" /> {diaryMemory.phucData.whatILove}</p>
              )}
            </div>
          )}
          {hasDiaryContent(diaryMemory.linhData) && (
            <div className="rounded-xl bg-pink-200/[0.06] p-2.5">
              <p className="text-[10px] font-semibold text-rose-800">Linh đã viết</p>
              {diaryMemory.linhData?.note && <p className="mt-1 text-xs leading-relaxed text-stone-700">{diaryMemory.linhData.note}</p>}
              {diaryMemory.linhData?.whatILove && (
                <p className="mt-1 flex items-start gap-1 text-[11px] leading-relaxed text-rose-700"><AppIcon name="heart" className="mt-0.5" /> {diaryMemory.linhData.whatILove}</p>
              )}
            </div>
          )}
        </div>
      )}

      {eventMemories.length > 0 && (
        <div className="mt-3 space-y-2">
          {eventMemories.map((event) => (
            <div key={event.id} className="flex items-center gap-2 rounded-xl border border-stone-200 bg-[#fffaf2]/70 px-3 py-2">
              <AppIcon name={event.type === "travel" ? "plane" : event.type === "birthday" ? "cake" : "gift"} className="text-base" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-stone-800">{event.title}</p>
                <p className="text-[10px] text-stone-500">{formatMemoryDate(event.date)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
