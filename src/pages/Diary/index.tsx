import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { formatDate, getWeekDiaries, IDiaryTimelineItem } from "../../firebase/diary.service";
import { useUserStore } from "../../store/userStore";
import AppIcon from "../../components/common/AppIcon";

export default function Diary() {
  const navigate = useNavigate();
  const currentUser = useUserStore((state) => state.currentUser);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [diaries, setDiaries] = useState<IDiaryTimelineItem[]>([]);
  const [month, setMonth] = useState(() => formatDate().slice(0, 7));
  const [selectedDay, setSelectedDay] = useState("");
  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(year, monthNumber, 0).getDate();
  const firstColumn = (new Date(year, monthNumber - 1, 1).getDay() + 6) % 7;
  function changeMonth(offset: number) {
    setMonth(formatDate(new Date(year, monthNumber - 1 + offset, 1)).slice(0, 7));
    setSelectedDay("");
    setDiaries([]);
    setLoading(true);
    setLoadError(false);
  }

  useEffect(() => {
    let active = true;
    getWeekDiaries(`${month}-01`, `${month}-${daysInMonth}`)
      .then((entries) => { if (active) setDiaries(entries); })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [month, daysInMonth]);

  // Format ngày dạng "2026-03-29" thành "Ngày 29 tháng 03, 2026" cho lãng mạn
  const formatDiaryDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    return d.toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
  };

  const diaryEntries = diaries.filter((day) => [day.phucData, day.linhData].some(
    (entry) => entry?.note?.trim() || entry?.whatILove?.trim()
  ));
  const markedDays = new Set(diaryEntries.map((entry) => entry.id));
  const visibleEntries = diaryEntries.filter((entry) => entry.id === selectedDay);

  return (
    <div className="app-pastel-page animate-fade-in relative flex min-h-[500px] w-full flex-col p-4 text-stone-800">
      {/* 🚀 HEADER TRANG */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
        <button
          onClick={() => navigate(-1)} // Bấm quay lại trang Home cũ
          aria-label="Quay lại"
          className="rounded-lg p-1 text-stone-500 transition-all hover:bg-white/5 hover:text-stone-800 active:scale-95"
        >
          <AppIcon name="back" className="text-sm" />
        </button>
        <div className="flex items-center gap-1.5">
          <AppIcon name="letter" className="text-lg" />
          <span className="text-[14px] font-bold tracking-wide">Sổ Kỷ Niệm Chúng Mình</span>
        </div>
      </div>

        <section aria-label="Lịch nhật ký" className="mt-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-3">
          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Tháng trước" onClick={() => changeMonth(-1)} className="min-h-11 min-w-11 text-rose-700"><AppIcon name="back" /></button>
            <h2 aria-live="polite" className="font-serif font-semibold">Tháng {monthNumber}/{year}</h2>
            <button type="button" aria-label="Tháng sau" onClick={() => changeMonth(1)} className="min-h-11 min-w-11 text-rose-700"><AppIcon name="next" /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => <span key={day} className="text-xs text-stone-500">{day}</span>)}
            {Array.from({ length: firstColumn }, (_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const key = `${month}-${String(i + 1).padStart(2, "0")}`;
              const marked = markedDays.has(key);
              return (
                <button key={key} type="button" disabled={!marked} aria-pressed={selectedDay === key}
                  aria-label={`${formatDiaryDate(key)}, ${marked ? "có nhật ký" : "chưa có nhật ký"}`}
                  onClick={() => setSelectedDay(key)}
                  className="relative min-h-11 rounded-xl bg-rose-50 font-medium text-rose-800 aria-pressed:bg-rose-800 aria-pressed:text-white disabled:bg-transparent disabled:text-stone-400">
                  {i + 1}
                  {marked && <span aria-hidden="true" className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-current" />}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-stone-600">Chạm vào ngày có chấm để đọc nhật ký.</p>
        </section>

      {/* 🚀 DANH SÁCH DÒNG THỜI GIAN */}
      <div className="relative mt-4 min-h-0 flex-1 scrollbar-none space-y-6 overflow-y-auto pr-1">
        {loading ? (
          <div className="flex h-full items-center justify-center text-[12px] text-stone-500">
            <AppIcon name="heart" className="mr-2 animate-pulse text-base" />
            Đang lật mở từng trang kỷ niệm...
          </div>
        ) : loadError ? (
          <div role="alert" className="flex h-full items-center justify-center p-4 text-center text-sm text-red-700/80">
            Không tải được sổ kỷ niệm. Hãy kiểm tra kết nối rồi tải lại trang.
          </div>
        ) : diaryEntries.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center text-stone-500">
            <AppIcon name="diary" className="mb-2 text-3xl opacity-30" />
            <p className="text-xs">Tháng này chưa có nhật ký.</p>
          </div>
        ) : (
          /* Trục line dọc chạy ngầm ở góc trái */
          <div className="pointer-events-none absolute top-2 bottom-2 left-[16px] w-[1px] bg-white/5" />
        )}

        {/* Vòng lặp hiển thị từng ngày */}
        {!loading &&
          visibleEntries.map((day) => (
            <div key={day.id} className="animate-fade-in relative pl-8">
              {/* Chấm tròn phát sáng nhẹ dính trên trục thời gian */}
              <div className="absolute top-1 left-[12px] h-2 w-2 rounded-full border border-pink-500/40 bg-[#fffaf2] shadow-[0_0_6px_rgba(236,72,153,0.5)]" />

              {/* Tiêu đề Ngày Tháng */}
              <span className="text-[10px] font-bold tracking-wider text-amber-800/60 uppercase">{formatDiaryDate(day.id)}</span>

              {/* Khối hiển thị nội dung lưu của hai người */}
              <div className="mt-2 space-y-2.5">
                {/* 👦 PHẦN CỦA PHÚC */}
                {day.phucData && (day.phucData.note?.trim() || day.phucData.whatILove?.trim()) ? (
                  <div
                    className={`app-pastel-soft rounded-xl border border-stone-200 bg-white/[0.02] p-2.5 ${currentUser === "Phuc" ? "border-l-2 border-l-blue-300/70" : ""}`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-blue-300">
                      <span className="flex items-center gap-1"><AppIcon name="bear" /> Phúc đã ghi:</span>
                      <span className="text-[9px] font-normal text-stone-400">{day.phucData.mood}</span>
                    </div>
                    {day.phucData.note?.trim() && <p className="mt-1 text-[12px] text-stone-700 italic">"{day.phucData.note}"</p>}
                    {day.phucData.whatILove && (
                      <p className="mt-1.5 flex items-start gap-1 text-[11px] text-rose-700/70">
                        <AppIcon name="heart" className="shrink-0 text-rose-700" />
                        <span className="font-medium">{day.phucData.whatILove}</span>
                      </p>
                    )}
                  </div>
                ) : null}

                {/* 👧 PHẦN CỦA LINH */}
                {day.linhData && (day.linhData.note?.trim() || day.linhData.whatILove?.trim()) ? (
                  <div
                    className={`app-pastel-soft rounded-xl border border-stone-200 bg-white/[0.02] p-2.5 ${currentUser === "Linh" ? "border-l-2 border-l-pink-300/70" : ""}`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-rose-700">
                      <span className="flex items-center gap-1"><AppIcon name="heart" /> Linh đã ghi:</span>
                      <span className="text-[9px] font-normal text-stone-400">{day.linhData.mood}</span>
                    </div>
                    {day.linhData.note?.trim() && <p className="mt-1 text-[12px] text-stone-700 italic">"{day.linhData.note}"</p>}
                    {day.linhData.whatILove && (
                      <p className="mt-1.5 flex items-start gap-1 text-[11px] text-rose-700/70">
                        <AppIcon name="heart" className="shrink-0 text-rose-700" />
                        <span className="font-medium">{day.linhData.whatILove}</span>
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          ))}

      </div>
    </div>
  );
}
