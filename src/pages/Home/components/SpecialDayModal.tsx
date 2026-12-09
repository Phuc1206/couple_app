import type { FormEvent } from "react";
import type { ISpecialDay } from "../../../firebase/home.service";
import EmojiIcon from "../../../components/common/EmojiIcon";

interface Props {
  setIsModalOpen: (open: boolean) => void;
  newTitle: string;
  setNewTitle: (title: string) => void;
  newDate: string;
  setNewDate: (date: string) => void;
  newType: ISpecialDay["type"];
  setNewType: (type: ISpecialDay["type"]) => void;
  onAddSpecialDay: () => void;
}
const SpecialDayModal = ({ setIsModalOpen, newTitle, setNewTitle, newDate, setNewDate, newType, setNewType, onAddSpecialDay }: Props) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAddSpecialDay();
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="special-day-title"
        onKeyDown={(event) => event.key === "Escape" && setIsModalOpen(false)}
        className="app-pastel-modal max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#160c0e]/95 p-4 shadow-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h2 id="special-day-title" className="text-sm font-bold text-white/90">Thêm ngày đặc biệt ✨</h2>
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => setIsModalOpen(false)}
              className="flex h-11 w-11 items-center justify-center text-white/60 hover:text-white"
            >
              <EmojiIcon emoji="✖️" className="text-xs" />
            </button>
          </div>

          <div className="space-y-1">
            <label htmlFor="special-day-name" className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Tên ngày đặc biệt
            </label>
            <input
              id="special-day-name"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              maxLength={60}
              required
              placeholder="Ví dụ: Chuyến đi Phú Quốc 🌊"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-pink-500/30"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="special-day-date" className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Chọn ngày diễn ra
            </label>
            <input
              id="special-day-date"
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              required
              className="color-white w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-pink-500/30"
              style={{ colorScheme: "dark" }}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="special-day-type" className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Loại sự kiện
            </label>
            <select
              id="special-day-type"
              value={newType}
              onChange={(e) => setNewType(e.target.value as ISpecialDay["type"])}
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-pink-500/30"
              style={{ colorScheme: "dark" }}
            >
              <option value="anniversary">❤️ Kỷ niệm yêu (Lặp lại)</option>
              <option value="birthday">🎂 Sinh nhật (Lặp lại)</option>
              <option value="valentine">💖 Valentine (Lặp lại)</option>
              <option value="travel">✈️ Chuyến đi chơi (Một lần)</option>
            </select>
            <p className="text-[11px] leading-relaxed text-white/40">
              {newType === "travel"
                ? "Chuyến đi là mốc một lần; sau ngày này, trạng thái sẽ hiện là đã qua."
                : "Kỷ niệm, sinh nhật và Valentine sẽ tự lặp lại mỗi năm."}
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="min-h-11 flex-1 rounded-xl bg-white/5 p-2 text-sm font-medium text-white/80 transition-all hover:bg-white/10"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={!newTitle.trim() || !newDate}
              className="min-h-11 flex-1 rounded-xl bg-pink-400 p-2 text-sm font-bold text-black transition-all hover:bg-pink-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Tạo ngày
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default SpecialDayModal;
