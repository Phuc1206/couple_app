import AppIcon from "../../../components/common/AppIcon";

interface Props {
  viewMode: "days" | "seconds";
  setViewMode: () => void;

  loveTime: any;
  loveTimeDetailed: any;
}
const LoveCounterCard = ({ viewMode, setViewMode, loveTime, loveTimeDetailed }: Props) => {
  return (
    <>
      <button
        type="button"
        aria-label={viewMode === "days" ? "Chuyển sang bộ đếm thời gian" : "Chuyển sang bộ đếm ngày yêu nhau"}
        onClick={setViewMode}
        className="app-pastel-panel group relative flex w-full flex-col items-center justify-center rounded-[28px] border border-stone-200 p-8 text-center transition-all duration-300 hover:border-pink-500/20 active:scale-[0.99]"
      >
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-700 transition-transform duration-500 group-hover:scale-110">
          <AppIcon name="heart" className="text-3xl" />
        </div>

        {viewMode === "days" ? (
          <div className="animate-fade-in w-full">
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#8d514c]">
              {loveTime.totalDays} NGÀY
            </h2>
            <p className="mt-1 text-[11px] font-medium tracking-[1px] text-stone-500 uppercase">
              {loveTime.years > 0 && `${loveTime.years} năm `}
              {loveTime.months > 0 && `${loveTime.months} tháng `}
              {loveTime.days} ngày bên nhau
            </p>
          </div>
        ) : (
          <div className="animate-fade-in w-full">
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#8d514c]">
              {loveTimeDetailed.displayHours}h {loveTimeDetailed.displayMinutes}m{" "}
              <span className="inline-block min-w-[28px] text-left text-rose-700">
                {String(loveTimeDetailed.displaySeconds).padStart(2, "0")}s
              </span>
            </h2>
            <p className="mt-1 truncate px-2 font-mono text-[10px] tracking-[0.5px] text-stone-500">
              Tương đương: {loveTimeDetailed.totalSeconds.toLocaleString()} giây yêu nhau
            </p>
          </div>
        )}

        <span className="mt-3 text-[11px] text-stone-600">
          <AppIcon name="refresh" className="mr-1 text-xs" /> Chạm để đổi chế độ xem
        </span>
      </button>
    </>
  );
};

export default LoveCounterCard;
