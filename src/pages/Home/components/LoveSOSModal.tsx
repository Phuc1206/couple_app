import { useEffect, useState } from "react";
import { emotions, needMap, reasonMap } from "../../../constant/variable";
import AppIcon from "../../../components/common/AppIcon";

interface Props {
  open: boolean;
  onClose: () => void;

  emotion: string;
  setEmotion: (v: string) => void;

  reasons: string[];
  setReasons: React.Dispatch<React.SetStateAction<string[]>>;

  needs: string[];
  setNeeds: React.Dispatch<React.SetStateAction<string[]>>;

  message: string;
  setMessage: (v: string) => void;

  onSave: () => void;
}

const LoveSOSModal = ({
  open,
  onClose,

  emotion,
  setEmotion,

  reasons,
  setReasons,

  needs,
  setNeeds,

  message,
  setMessage,

  onSave
}: Props) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!open) setStep(1);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="love-sos-title"
        onKeyDown={(event) => event.key === "Escape" && onClose()}
        className="app-pastel-modal max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-stone-200 bg-[#fffaf2] p-5"
      >
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            aria-label="Quay lại bước trước"
            disabled={step === 1}
            onClick={() => setStep((currentStep) => Math.max(1, currentStep - 1))}
            className="flex h-11 w-11 items-center justify-center text-stone-700 disabled:invisible"
          >
            <AppIcon name="back" className="text-base" />
          </button>

          <h2 id="love-sos-title" className="flex items-center gap-2 text-lg font-bold"><AppIcon name="alert" className="text-red-700" /> LOVE SOS</h2>

          <button type="button" aria-label="Đóng" onClick={onClose} className="flex h-11 w-11 items-center justify-center text-stone-700">
            <AppIcon name="close" className="text-xs" />
          </button>
        </div>

        {/* STEP 1 */}

        {step === 1 && (
          <>
            <p className="mb-4 text-sm text-stone-700">Hôm nay bạn đang cảm thấy thế nào?</p>

            <div className="grid grid-cols-3 gap-3">
              {emotions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setEmotion(item.id);
                    setStep(2);
                  }}
                  aria-pressed={emotion === item.id}
                  className={`min-h-20 rounded-2xl p-3 transition ${emotion === item.id ? "bg-pink-400 text-black" : "bg-white/5 text-stone-800"}`}
                >
                  <div className="text-2xl">{item.emoji}</div>

                  <p className="mt-2 text-xs">{item.label}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <>
            <p className="mb-4 text-sm text-stone-700">Điều gì làm bạn thấy như vậy?</p>

            <div className="flex flex-wrap gap-2">
              {Object.entries(reasonMap).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setReasons((prev) => (prev.includes(key) ? prev.filter((i) => i !== key) : [...prev, key]));
                  }}
                  aria-pressed={reasons.includes(key)}
                  className={`min-h-11 rounded-full px-4 py-2 text-sm ${reasons.includes(key) ? "bg-pink-400 text-black" : "bg-white/5 text-stone-800"}`}
                >
                  {label as string}
                </button>
              ))}
            </div>

            <button type="button" onClick={() => setStep(3)} className="mt-6 min-h-11 w-full rounded-2xl bg-pink-400 py-3 font-semibold text-black">
              Tiếp
            </button>
          </>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <>
            <p className="mb-4 text-sm text-stone-700">Điều bạn mong người ấy làm</p>

            <div className="flex flex-wrap gap-2">
              {Object.entries(needMap).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setNeeds((prev) => (prev.includes(key) ? prev.filter((i) => i !== key) : [...prev, key]));
                  }}
                  aria-pressed={needs.includes(key)}
                  className={`min-h-11 rounded-full px-4 py-2 text-sm ${needs.includes(key) ? "bg-pink-400 text-black" : "bg-white/5 text-stone-800"}`}
                >
                  {label as string}
                </button>
              ))}
            </div>

            <button type="button" onClick={() => setStep(4)} className="mt-6 min-h-11 w-full rounded-2xl bg-pink-400 py-3 font-semibold text-black">
              Tiếp
            </button>
          </>
        )}

        {/* STEP 4 */}

        {step === 4 && (
          <>
            <p className="mb-3 text-sm text-stone-700">Muốn nhắn gì thêm không?</p>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Lời nhắn kèm tín hiệu SOS"
              maxLength={500}
              placeholder="Ví dụ: Hôm nay em hơi mệt, chỉ cần anh ôm em một cái thôi."
              className="min-h-28 w-full resize-y rounded-2xl border border-stone-300 bg-[#fffdf8] focus:border-rose-400 focus:ring-2 focus:ring-rose-200/60 p-4 text-sm text-stone-800 outline-none placeholder:text-stone-500"
            />

            <button type="button" onClick={onSave} className="mt-5 min-h-11 w-full rounded-2xl bg-red-500 py-3 font-semibold text-stone-800">
              <AppIcon name="alert" className="mr-1" /> Gửi tín hiệu
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default LoveSOSModal;
