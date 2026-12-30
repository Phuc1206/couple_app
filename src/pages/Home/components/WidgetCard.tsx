import type { IHomeData } from "../../../firebase/home.service";
import AppIcon from "../../../components/common/AppIcon";

interface Props {
  data: IHomeData | null;
  isEditingWidget: boolean;
  setIsEditingWidget: (value: boolean) => void;
  widgetInput: string;
  setWidgetInput: (value: string) => void;
  onSaveWidget: () => void;
}
const WidgetCard = ({ data: homeData, isEditingWidget, setIsEditingWidget, widgetInput, setWidgetInput, onSaveWidget }: Props) => {
  const updatedAt = homeData?.widgetUpdatedAt?.toDate?.();
  return (
    <div className="app-pastel-panel flex flex-col rounded-2xl border border-stone-200 bg-[#fffaf2] p-4 shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-600">
          <AppIcon name="sparkles" className="text-sm text-rose-700" />
          <span>Góc nhắn gửi ngọt ngào</span>
        </div>
        {isEditingWidget ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWidgetInput(homeData?.widgetText ?? "");
                setIsEditingWidget(false);
              }}
              className="min-h-11 px-2 text-xs font-medium text-stone-600 hover:text-stone-800"
            >
              Hủy
            </button>
            <button type="button" onClick={onSaveWidget} className="min-h-11 px-2 text-xs font-bold text-rose-700 hover:text-rose-700">
              Lưu
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditingWidget(true)}
            className="min-h-11 shrink-0 px-2 text-xs font-bold text-stone-600 hover:text-stone-800"
          >
            Sửa
          </button>
        )}
      </div>
      <div className="mt-3">
        {isEditingWidget ? (
          <>
            <textarea
              value={widgetInput}
              onChange={(e) => setWidgetInput(e.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                  event.preventDefault();
                  onSaveWidget();
                }
              }}
              aria-label="Lời nhắn của hai bạn"
              maxLength={100}
              rows={2}
              className="w-full resize-y rounded-xl border border-stone-200 bg-[#f8f0e6] p-3 text-sm text-stone-800 outline-none placeholder:text-stone-500"
              placeholder="Viết gì đó cho người iu thấy đi..."
            />
            <p className="mt-1 text-right text-[11px] text-stone-500" aria-live="polite">
              {widgetInput.length}/100
            </p>
          </>
        ) : (
          <p className="break-words text-sm leading-relaxed whitespace-pre-wrap text-stone-700 italic">
            "{homeData?.widgetText || "Hãy viết những lời ngọt ngào tại đây..."}"
          </p>
        )}
        {homeData?.widgetUpdatedBy && (
          <span className="mt-2 block text-right text-[11px] text-stone-500">
            {homeData.widgetUpdatedBy === "Phuc" ? "Phúc" : "Linh"} đã cập nhật
            {updatedAt && ` lúc ${new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }).format(updatedAt)}`}
          </span>
        )}
      </div>
    </div>
  );
};
export default WidgetCard;
