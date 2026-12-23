import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { getAllDiaries, IDiaryTimelineItem } from "../../firebase/diary.service";
import { useUserStore } from "../../store/userStore";
import EmojiIcon from "../../components/common/EmojiIcon";

export default function Diary() {
  const navigate = useNavigate();
  const currentUser = useUserStore((state) => state.currentUser);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [diaries, setDiaries] = useState<IDiaryTimelineItem[]>([]);

  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const data = await getAllDiaries();
        setDiaries(data);
      } catch (error) {
        console.error("Lỗi khi đọc sổ nhật ký:", error);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDiaries();
  }, []);

  // Format ngày dạng "2026-03-29" thành "Ngày 29 tháng 03, 2026" cho lãng mạn
  const formatDiaryDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    return d.toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
  };

  const diaryEntries = diaries.filter((day) => {
    const hasPhucEntry = Boolean(day.phucData?.note?.trim() || day.phucData?.whatILove?.trim());
    const hasLinhEntry = Boolean(day.linhData?.note?.trim() || day.linhData?.whatILove?.trim());
    return hasPhucEntry || hasLinhEntry;
  });

  return (
    <div className="app-pastel-page animate-fade-in relative flex min-h-[500px] w-full flex-col p-4 text-stone-800">
      {/* 🚀 HEADER TRANG */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
        <button
          onClick={() => navigate(-1)} // Bấm quay lại trang Home cũ
          aria-label="Quay lại"
          className="rounded-lg p-1 text-stone-500 transition-all hover:bg-white/5 hover:text-stone-800 active:scale-95"
        >
          <EmojiIcon emoji="⬅️" className="text-sm" />
        </button>
        <div className="flex items-center gap-1.5">
          <EmojiIcon emoji="💌" className="text-lg" />
          <span className="text-[14px] font-bold tracking-wide">Sổ Kỷ Niệm Chúng Mình</span>
        </div>
      </div>

      {/* 🚀 DANH SÁCH DÒNG THỜI GIAN */}
      <div className="relative mt-4 min-h-0 flex-1 scrollbar-none space-y-6 overflow-y-auto pr-1">
        {loading ? (
          <div className="flex h-full items-center justify-center text-[12px] text-stone-500">
            <EmojiIcon emoji="💗" className="mr-2 animate-pulse text-base" />
            Đang lật mở từng trang kỷ niệm...
          </div>
        ) : loadError ? (
          <div role="alert" className="flex h-full items-center justify-center p-4 text-center text-sm text-red-700/80">
            Không tải được sổ kỷ niệm. Hãy kiểm tra kết nối rồi tải lại trang.
          </div>
        ) : diaryEntries.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center text-stone-500">
            <EmojiIcon emoji="📖" className="mb-2 text-3xl opacity-30" />
            <p className="text-[12px]">Sổ kỷ niệm của hai bạn còn trống trải quá.</p>
            <p className="mt-1 text-[10px]">Hãy quay lại trang chủ ghi chép điều đầu tiên nhé!</p>
          </div>
        ) : (
          /* Trục line dọc chạy ngầm ở góc trái */
          <div className="pointer-events-none absolute top-2 bottom-2 left-[16px] w-[1px] bg-white/5" />
        )}

        {/* Vòng lặp hiển thị từng ngày */}
        {!loading &&
          diaryEntries.map((day) => (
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
                      <span>👦 Phúc đã ghi:</span>
                      <span className="text-[9px] font-normal text-stone-400">{day.phucData.mood}</span>
                    </div>
                    {day.phucData.note?.trim() && <p className="mt-1 text-[12px] text-stone-700 italic">"{day.phucData.note}"</p>}
                    {day.phucData.whatILove && (
                      <p className="mt-1.5 flex items-start gap-1 text-[11px] text-rose-700/70">
                        <span className="shrink-0">❤️</span>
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
                      <span>👧 Linh đã ghi:</span>
                      <span className="text-[9px] font-normal text-stone-400">{day.linhData.mood}</span>
                    </div>
                    {day.linhData.note?.trim() && <p className="mt-1 text-[12px] text-stone-700 italic">"{day.linhData.note}"</p>}
                    {day.linhData.whatILove && (
                      <p className="mt-1.5 flex items-start gap-1 text-[11px] text-rose-700/70">
                        <span className="shrink-0">❤️</span>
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
