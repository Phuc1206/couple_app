import { useState } from "react";
import { formatDate } from "../../../firebase/diary.service";
import { useNavigate } from "react-router-dom";
import AppIcon from "../../../components/common/AppIcon";
import { getDailyDiaryPrompt } from "../../../constant/diaryPrompts";

interface Props {
  selectedDiaryDate: string;
  setSelectedDiaryDate: (date: string) => void;
  diaryNote: string;
  setDiaryNote: (note: string) => void;
  diaryLove: string;
  setDiaryLove: (love: string) => void;
  isDiarySaved: boolean;
  isLoadingDiary: boolean;
  setIsDiarySaved: (saved: boolean) => void;
  onSaveDiary: () => void;
}
const DiaryCard = ({
  selectedDiaryDate,
  setSelectedDiaryDate,
  diaryNote,
  setDiaryNote,
  diaryLove,
  setDiaryLove,
  isDiarySaved,
  isLoadingDiary,
  setIsDiarySaved,
  onSaveDiary
}: Props) => {
  const navigate = useNavigate();
  const [promptChoice, setPromptChoice] = useState({ date: selectedDiaryDate, offset: 0 });
  const promptOffset = promptChoice.date === selectedDiaryDate ? promptChoice.offset : 0;
  const dailyPrompt = getDailyDiaryPrompt(selectedDiaryDate, promptOffset);

  const showAnotherPrompt = () => {
    setPromptChoice((previous) => ({
      date: selectedDiaryDate,
      offset: (previous.date === selectedDiaryDate ? previous.offset : 0) + 1
    }));
  };

  return (
      <div className="app-pastel-panel flex flex-col rounded-2xl border border-stone-200 bg-gradient-to-br from-amber-500/[0.03] to-pink-500/[0.03] p-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-200 pb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-500">
            <AppIcon name="sparkles" className="text-sm" />
            <span>Nhật ký khoảnh khắc hôm nay</span>
          </div>

          {/* 🚀 NÚT CHUYỂN TAB XEM LẠI SỔ KỶ NIỆM TIMELINE */}
          <button
            type="button"
            onClick={() => navigate("/diary")}
            className="flex min-h-11 items-center gap-1 rounded-md bg-pink-500/10 px-3 text-xs font-bold text-rose-700 transition-all hover:bg-pink-500/20 active:scale-95"
          >
            <AppIcon name="diary" className="text-sm" />
            <span>Xem sổ</span>
          </button>
        </div>

        <form
          className="mt-3 space-y-2.5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!isDiarySaved) onSaveDiary();
          }}
        >
          {isLoadingDiary && <p role="status" className="text-[11px] text-stone-500">Đang mở nhật ký ngày đã chọn...</p>}
          {!isDiarySaved && (
            <p className="text-[11px] text-stone-500">Bản nháp được tự lưu trên thiết bị này cho đến khi bạn ghi vào sổ.</p>
          )}
          <div className="space-y-1">
            <label htmlFor="diary-date" className="text-xs font-medium text-stone-600">Viết cho ngày</label>

            <input
              id="diary-date"
              type="date"
              value={selectedDiaryDate}
              max={formatDate()}
              onChange={(e) => setSelectedDiaryDate(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-[#fffdf8] focus:border-rose-400 focus:ring-2 focus:ring-rose-200/60 p-3 text-sm text-stone-800 outline-none"
            />
          </div>

          <div className="app-pastel-soft rounded-xl border border-stone-200 p-3" aria-live="polite">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-rose-700">
                <AppIcon name="sparkles" className="mr-1 text-rose-700" /> Gợi ý hôm nay <span className="font-normal text-stone-500">· {dailyPrompt.category}</span>
              </p>
              <button
                type="button"
                onClick={showAnotherPrompt}
                className="flex min-h-11 shrink-0 items-center gap-1 rounded-lg px-2 text-xs font-medium text-rose-700 transition-colors hover:bg-white/5 hover:text-stone-800"
                aria-label="Đổi câu hỏi nhật ký"
              >
                <AppIcon name="refresh" className="text-xs" />
                <span>Câu khác</span>
              </button>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-stone-800">{dailyPrompt.text}</p>
            <p className="mt-1 text-[10px] text-stone-500">Thử viết hai câu: chuyện gì đã xảy ra, rồi lúc đó bạn thấy thế nào?</p>
          </div>

          {/* Ô 1: Note ngắn hôm nay */}
          <div className="space-y-1">
            <label htmlFor="diary-note" className="text-xs font-medium text-stone-600">Hôm nay thế nào?</label>
            <input
              id="diary-note"
              type="text"
              disabled={isDiarySaved || isLoadingDiary}
              value={diaryNote}
              onChange={(e) => setDiaryNote(e.target.value)}
              placeholder="Mình nhớ nhất lúc… Khi ấy mình cảm thấy…"
              className="w-full rounded-xl border border-stone-300 bg-[#fffdf8] focus:border-rose-400 focus:ring-2 focus:ring-rose-200/60 p-3 text-sm text-stone-800 outline-none placeholder:text-stone-500 disabled:opacity-60"
            />
          </div>

          {/* Ô 2: Điều thích ở đối phương hôm nay */}
          <div className="space-y-1">
            <label htmlFor="diary-love" className="flex items-center gap-1 text-xs font-medium text-rose-700/70">Điều thích nhất ở bạn kia hôm nay? <AppIcon name="heart" /></label>
            <input
              id="diary-love"
              type="text"
              disabled={isDiarySaved || isLoadingDiary}
              value={diaryLove}
              onChange={(e) => setDiaryLove(e.target.value)}
              placeholder="Hôm nay mình cảm ơn bạn vì…"
              className="w-full rounded-xl border border-stone-300 bg-[#fffdf8] focus:border-rose-400 focus:ring-2 focus:ring-rose-200/60 p-3 text-sm text-stone-800 outline-none placeholder:text-stone-500 disabled:opacity-60"
            />
          </div>

          {/* Nút bấm lưu */}
          {!isDiarySaved ? (
            <button
              type="submit"
              disabled={isLoadingDiary || (!diaryNote.trim() && !diaryLove.trim())}
              className="min-h-11 w-full rounded-xl bg-amber-300 p-2 text-sm font-bold text-black transition-all hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Ghi lại vào nhật ký
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsDiarySaved(false)}
              disabled={isLoadingDiary}
              className="min-h-11 w-full rounded-xl border border-stone-200 bg-white/5 p-2 text-sm font-medium text-stone-700 transition-all hover:bg-white/10 hover:text-stone-800"
            >
              Chỉnh sửa nhật ký hôm nay
            </button>
          )}
        </form>
      </div>
  );
};
export default DiaryCard;
