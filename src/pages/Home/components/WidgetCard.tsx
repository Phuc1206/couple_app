import { Sparkles } from "lucide-react";
import type { IHomeData } from "../../../firebase/home.service";

interface Props {
  data: IHomeData | null;
  isEditingWidget: boolean;
  setIsEditingWidget: (value: boolean) => void;
  widgetInput: string;
  setWidgetInput: (value: string) => void;
  onSaveWidget: () => void;
}
const WidgetCard = ({ data: homeData, isEditingWidget, setIsEditingWidget, widgetInput, setWidgetInput, onSaveWidget }: Props) => {
  return (
    <div className="flex flex-col rounded-2xl border border-white/5 bg-[#2a1b1d]/40 p-4 shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/60">
          <Sparkles size={12} className="shrink-0 text-pink-400" />
          <span>Góc nhắn gửi ngọt ngào 💭</span>
        </div>
        {isEditingWidget ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWidgetInput(homeData?.widgetText ?? "");
                setIsEditingWidget(false);
              }}
              className="min-h-11 px-2 text-xs font-medium text-white/60 hover:text-white"
            >
              Hủy
            </button>
            <button type="button" onClick={onSaveWidget} className="min-h-11 px-2 text-xs font-bold text-pink-300 hover:text-pink-200">
              Lưu
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditingWidget(true)}
            className="min-h-11 shrink-0 px-2 text-xs font-bold text-white/50 hover:text-white"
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
              className="w-full resize-y rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white outline-none placeholder:text-white/30"
              placeholder="Viết gì đó cho người iu thấy đi..."
            />
            <p className="mt-1 text-right text-[11px] text-white/35" aria-live="polite">
              {widgetInput.length}/100
            </p>
          </>
        ) : (
          <p className="break-words text-sm leading-relaxed whitespace-pre-wrap text-white/80 italic">
            "{homeData?.widgetText || "Hãy viết những lời ngọt ngào tại đây..."}"
          </p>
        )}
        {homeData?.widgetUpdatedBy && (
          <span className="mt-2 block text-right text-[10px] tracking-wider text-white/40 uppercase">
            Cập nhật bởi: {homeData.widgetUpdatedBy === "Phuc" ? "Phúc" : "Linh"}
          </span>
        )}
      </div>
    </div>
  );
};
export default WidgetCard;
