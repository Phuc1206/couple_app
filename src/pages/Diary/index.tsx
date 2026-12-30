import { useEffect, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";
import { formatDate, getAllDiaries, getDiaryPage, getWeekDiaries, IDiaryTimelineItem } from "../../firebase/diary.service";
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
  const [search, setSearch] = useState("");
  const [nextCursor, setNextCursor] = useState<string>();
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchResults, setSearchResults] = useState<IDiaryTimelineItem[] | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const searchCache = useRef(new Map<string, IDiaryTimelineItem[]>());
  const requestId = useRef(0);

  useEffect(() => {
    const id = ++requestId.current;
    setLoading(true);
    setLoadError(false);
    setLoadingMore(false);
    setDiaries([]);
    setNextCursor(undefined);
    const fetchDiaries = async () => {
      try {
        const page = await getDiaryPage(undefined, month || undefined, month ? 31 : 20);
        if (id !== requestId.current) return;
        setDiaries(page.entries);
        setNextCursor(page.nextCursor);
      } catch (error) {
        if (id !== requestId.current) return;
        console.error("Lỗi khi đọc sổ nhật ký:", error);
        setLoadError(true);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    };
    fetchDiaries();
    return () => { requestId.current += 1; };
  }, [month]);

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      setSearchLoading(false);
      setSearchError(false);
      return;
    }
    let active = true;
    setSearchLoading(true);
    setSearchError(false);
    const timer = window.setTimeout(async () => {
      try {
        let entries = searchCache.current.get(month);
        if (!entries) {
          entries = month ? await getWeekDiaries(`${month}-01`, `${month}-31`) : await getAllDiaries();
          searchCache.current.set(month, entries);
        }
        if (active) setSearchResults(entries);
      } catch (error) {
        console.error("Không tìm được nhật ký:", error);
        if (active) setSearchError(true);
      } finally {
        if (active) setSearchLoading(false);
      }
    }, 300);
    return () => { active = false; window.clearTimeout(timer); };
  }, [month, search]);

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;
    const id = requestId.current;
    setLoadingMore(true);
    setLoadError(false);
    try {
      const page = await getDiaryPage(nextCursor, month || undefined);
      if (id !== requestId.current) return;
      setDiaries((current) => [...current, ...page.entries]);
      setNextCursor(page.nextCursor);
    } catch (error) {
      console.error("Không tải được trang nhật ký tiếp theo:", error);
      if (id === requestId.current) setLoadError(true);
    } finally {
      if (id === requestId.current) setLoadingMore(false);
    }
  };

  // Format ngày dạng "2026-03-29" thành "Ngày 29 tháng 03, 2026" cho lãng mạn
  const formatDiaryDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    return d.toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
  };

  const isSearching = Boolean(search.trim());
  const diaryEntries = (isSearching ? searchResults ?? [] : diaries).filter((day) => {
    const hasPhucEntry = Boolean(day.phucData?.note?.trim() || day.phucData?.whatILove?.trim());
    const hasLinhEntry = Boolean(day.linhData?.note?.trim() || day.linhData?.whatILove?.trim());
    const searchableText = [day.id, day.phucData?.note, day.phucData?.whatILove, day.linhData?.note, day.linhData?.whatILove]
      .filter(Boolean).join(" ").toLocaleLowerCase("vi-VN");
    return (hasPhucEntry || hasLinhEntry) && searchableText.includes(search.trim().toLocaleLowerCase("vi-VN"));
  });

  const markedDays = new Set(diaryEntries.map((entry) => entry.id));
  const visibleEntries = selectedDay ? diaryEntries.filter((entry) => entry.id === selectedDay) : diaryEntries;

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

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSelectedDay("");
            setSearch(event.target.value);
            setSearchResults(null);
            setSearchLoading(Boolean(event.target.value.trim()));
          }}
          placeholder={month ? "Tìm trong tháng này" : "Tìm trong toàn bộ sổ"}
          aria-label="Tìm nhật ký theo từ khóa"
          className="min-h-11 rounded-xl border border-stone-300 bg-[#fffdf8] px-3 text-sm text-stone-800 placeholder:text-stone-500"
        />
        <input
          type="month"
          value={month}
          onChange={(event) => {
            setSelectedDay("");
            setMonth(event.target.value);
            setSearchResults(null);
            setSearchLoading(Boolean(search.trim()));
          }}
          aria-label="Lọc nhật ký theo tháng"
          className="min-h-11 rounded-xl border border-stone-300 bg-[#fffdf8] px-3 text-sm text-stone-800"
        />
      </div>
      <p className="mt-2 text-[11px] text-stone-500">Xóa tháng để tìm trong toàn bộ sổ.</p>

      {month && !(isSearching ? searchLoading || searchError : loading || loadError) && (
        <section aria-label="Lịch nhật ký" className="mt-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-serif font-semibold">Lịch tháng {monthNumber}/{year}</h2>
            {selectedDay && <button type="button" className="min-h-11 text-xs text-rose-700" onClick={() => setSelectedDay("")}>Xem cả tháng</button>}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((day) => <span key={day} className="text-xs text-stone-500">{day}</span>)}
            {Array.from({ length: firstColumn }, (_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const key = `${month}-${String(i + 1).padStart(2, "0")}`;
              const marked = markedDays.has(key);
              return (
                <button key={key} type="button" disabled={!marked} aria-pressed={selectedDay === key}
                  aria-label={`${formatDiaryDate(key)}, ${marked ? "có nhật ký" : "không có kết quả"}`}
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
      )}

      {/* 🚀 DANH SÁCH DÒNG THỜI GIAN */}
      <div className="relative mt-4 min-h-0 flex-1 scrollbar-none space-y-6 overflow-y-auto pr-1">
        {(isSearching ? searchLoading : loading) ? (
          <div className="flex h-full items-center justify-center text-[12px] text-stone-500">
            <AppIcon name="heart" className="mr-2 animate-pulse text-base" />
            Đang lật mở từng trang kỷ niệm...
          </div>
        ) : (isSearching ? searchError : loadError) ? (
          <div role="alert" className="flex h-full items-center justify-center p-4 text-center text-sm text-red-700/80">
            Không tải được sổ kỷ niệm. Hãy kiểm tra kết nối rồi tải lại trang.
          </div>
        ) : diaryEntries.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center text-stone-500">
            <AppIcon name="diary" className="mb-2 text-3xl opacity-30" />
            <p className="text-[12px]">{isSearching ? "Không tìm thấy dòng nhật ký phù hợp." : "Chưa thấy nhật ký trong các trang đã tải."}</p>
            {!isSearching && nextCursor && <p className="mt-1 text-[10px]">Thử tải thêm trang để xem tiếp nhé.</p>}
          </div>
        ) : (
          /* Trục line dọc chạy ngầm ở góc trái */
          <div className="pointer-events-none absolute top-2 bottom-2 left-[16px] w-[1px] bg-white/5" />
        )}

        {/* Vòng lặp hiển thị từng ngày */}
        {!(isSearching ? searchLoading : loading) &&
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
        {!isSearching && !loading && nextCursor && (
          <button type="button" onClick={() => void loadMore()} disabled={loadingMore} className="ml-8 min-h-11 rounded-xl border border-stone-300 bg-[#fffdf8] px-4 text-sm font-medium text-rose-700 disabled:opacity-50">
            {loadingMore ? "Đang tải..." : "Tải thêm nhật ký"}
          </button>
        )}
      </div>
    </div>
  );
}
