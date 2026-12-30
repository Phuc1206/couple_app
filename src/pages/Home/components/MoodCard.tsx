import AppIcon from "../../../components/common/AppIcon";
import { moodList } from "../../../constant/variable";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// Older entries store an emoji and a space before the label.
function resolveMood(value?: string) {
  return moodList.find(({ label }) => value === label || value?.slice(value.indexOf(" ") + 1) === label);
}

interface Props {
  partner: "Phuc" | "Linh";
  partnerStatus: any;
  myStatus: any;
  onSelectMood: (mood: string) => void;
}
const MoodCard = ({ partner, partnerStatus, myStatus, onSelectMood }: Props) => {
  const moodMenuRef = useRef<HTMLDivElement>(null);
  const mine = resolveMood(myStatus?.mood);
  const theirs = resolveMood(partnerStatus?.mood);
  const navigate = useNavigate();

  const [isMoodOpen, setIsMoodOpen] = useState(false);
  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (moodMenuRef.current && !moodMenuRef.current.contains(event.target as Node)) {
        setIsMoodOpen(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  return (
    <>
      <div className="relative grid grid-cols-2 gap-3">
        <div className="app-pastel-panel flex flex-col rounded-2xl border border-stone-200 bg-white/5 p-3">
          <div className="flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${partnerStatus?.online ? "animate-pulse bg-green-400 shadow-[0_0_8px_#4ade80]" : "bg-white/20"}`}
            />
            <span className="text-[11px] font-bold text-stone-600">{partner === "Phuc" ? "Phúc" : "Linh"} đang:</span>
          </div>
          <span className="mt-1.5 truncate text-[13px] font-semibold text-rose-700"><AppIcon name={theirs?.icon ?? "heart"} className="mr-1" />{theirs?.label ?? (partnerStatus?.mood || "Đang yêu")}</span>
        </div>

        <div className="relative" ref={moodMenuRef}>
          <button
            type="button"
            onClick={() => setIsMoodOpen(!isMoodOpen)}
            aria-haspopup="menu"
            aria-expanded={isMoodOpen}
            aria-controls="mood-options"
            className={`app-pastel-panel flex h-full w-full flex-col rounded-2xl border bg-white/5 p-3 text-left transition-all hover:bg-white/[0.08] active:scale-95 ${
              isMoodOpen ? "border-pink-500/30 bg-pink-500/5 shadow-lg" : "border-stone-200"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
              <AppIcon name="heart" className="text-sm" />
              <span>Tâm trạng của bạn:</span>
            </div>
            <span className="mt-1.5 truncate text-[13px] font-semibold text-amber-800">{mine && <AppIcon name={mine.icon} className="mr-1" />}{mine?.label ?? (myStatus?.mood || "Đặt trạng thái")}</span>
          </button>

          {isMoodOpen && (
            <div
              id="mood-options"
              role="menu"
              className="app-pastel-modal animate-fade-in absolute top-full right-0 z-40 mt-2 max-h-[min(50vh,20rem)] w-52 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-stone-200 bg-[#fffaf2] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            >
              <div className="mb-1 border-b border-stone-200 px-2 py-1 text-[9px] font-bold tracking-wider text-stone-500 uppercase">
                Hôm nay thế nào?
              </div>
              <div className="space-y-0.5">
                {moodList.map((moodItem) => (
                  <button
                    key={moodItem.label}
                    type="button"
                    role="menuitemradio"
                    aria-checked={mine === moodItem}
                    onClick={() => {
                      setIsMoodOpen(false);
                      onSelectMood(moodItem.label);
                    }}
                    className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium text-stone-800 transition-colors hover:bg-pink-500/10 hover:text-rose-700 ${
                      mine === moodItem ? "bg-rose-100 font-bold text-rose-800" : ""
                    }`}
                  >
                    <AppIcon name={moodItem.icon} className="text-lg text-rose-700" />
                    {moodItem.label}
                    {mine === moodItem && <AppIcon name="check" className="ml-auto" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => navigate("/mood-calendar")}
          className="app-pastel-soft col-span-2 flex min-h-11 items-center justify-between rounded-xl border border-pink-400/10 bg-pink-500/[0.04] px-3 text-left text-xs font-medium text-pink-100 transition-colors hover:bg-pink-500/10"
        >
          <span className="flex items-center gap-2">
            <AppIcon name="calendar" className="text-base" />
            Xem lịch tâm trạng tháng này
          </span>
          <AppIcon name="letter" className="text-sm" />
        </button>
      </div>
    </>
  );
};
export default MoodCard;
