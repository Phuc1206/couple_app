import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dailyMoodOptions } from "../../constant/variable";
import { listenMonthMoods, saveDailyMood, type IDailyMoodEntry } from "../../firebase/diary.service";
import { useUserStore } from "../../store/userStore";
import AppIcon from "../../components/common/AppIcon";
import MoodTrendSummary from "./MoodTrendSummary";

const weekDays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const fromDateKey = (dateKey: string) => {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const getMoodOption = (id?: string) => dailyMoodOptions.find((option) => option.id === id);

export default function MoodCalendar() {
  const navigate = useNavigate();
  const currentUser = useUserStore((state) => state.currentUser);
  const [month, setMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()));
  const [moodEntries, setMoodEntries] = useState<Record<string, IDailyMoodEntry>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState("");

  const todayKey = toDateKey(new Date());
  const monthLabel = new Intl.DateTimeFormat("vi-VN", { month: "long", year: "numeric" }).format(month);
  const selectedDateLabel = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(fromDateKey(selectedDate));
  const isViewingCurrentMonth =
    month.getFullYear() === new Date().getFullYear() && month.getMonth() === new Date().getMonth();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstDayOffset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const calendarDays: Array<number | null> = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
  ];
  const selectedEntry = moodEntries[selectedDate];
  const ownMood = currentUser === "Phuc" ? selectedEntry?.phucMood : selectedEntry?.linhMood;
  const partnerMood = currentUser === "Phuc" ? selectedEntry?.linhMood : selectedEntry?.phucMood;
  const currentUserName = currentUser === "Phuc" ? "Phúc" : "Linh";
  const partnerName = currentUser === "Phuc" ? "Linh" : "Phúc";

  useEffect(() => {
    setIsLoading(true);
    setLoadError(false);
    setMoodEntries({});

    const unsubscribe = listenMonthMoods(
      month.getFullYear(),
      month.getMonth() + 1,
      (entries) => {
        setMoodEntries(Object.fromEntries(entries.map((entry) => [entry.id, entry])));
        setIsLoading(false);
      },
      (error) => {
        console.error("Could not load monthly moods:", error);
        setLoadError(true);
        setIsLoading(false);
      }
    );

    return unsubscribe;
  }, [month]);

  const changeMonth = (amount: number) => {
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + amount, 1);
    setMonth(nextMonth);
    setSelectedDate(toDateKey(nextMonth));
    setSaveFeedback("");
  };

  const handleSaveMood = async (moodId: (typeof dailyMoodOptions)[number]["id"]) => {
    setIsSaving(true);
    setSaveFeedback("");

    try {
      const mood = dailyMoodOptions.find((option) => option.id === moodId);
      if (!mood) return;

      await saveDailyMood(currentUser, selectedDate, mood.id);

      const moodField = currentUser === "Phuc" ? "phucMood" : "linhMood";
      setMoodEntries((entries) => ({
        ...entries,
        [selectedDate]: { ...entries[selectedDate], id: selectedDate, [moodField]: mood.id }
      }));
      setSaveFeedback(`Đã lưu mood ${mood.label} cho ${currentUserName}.`);
    } catch (error) {
      console.error("Could not save daily mood:", error);
      setSaveFeedback("Không lưu được tâm trạng. Hãy kiểm tra kết nối rồi thử lại.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="app-pastel-page animate-fade-in flex min-h-[600px] w-full flex-col gap-4 rounded-3xl p-4 text-stone-800 shadow-xl sm:p-5">
      <header className="flex items-center gap-3 border-b border-stone-200 pb-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Quay lại trang chủ"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-stone-600 hover:bg-white/5 hover:text-stone-800"
        >
          <AppIcon name="back" className="text-base" />
        </button>
        <div>
          <h1 className="flex items-center gap-2 text-base font-bold">
            <AppIcon name="calendar" className="text-lg" />
            Lịch tâm trạng đôi mình
          </h1>
          <p className="mt-1 text-xs text-stone-500">Mỗi ngày, mỗi người chọn một cảm xúc.</p>
        </div>
      </header>

      <section aria-label="Lịch tâm trạng theo tháng" className="rounded-2xl border border-stone-200 bg-white/[0.025] p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Tháng trước"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-stone-700 hover:bg-white/5"
          >
            <AppIcon name="back" className="text-base" />
          </button>
          <h2 className="text-sm font-semibold capitalize text-rose-700">{monthLabel}</h2>
          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Tháng sau"
            disabled={isViewingCurrentMonth}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-stone-700 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <AppIcon name="next" className="text-base" />
          </button>
        </div>

        <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-stone-500">
          {weekDays.map((day) => <span key={day} className="py-1">{day}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            if (day === null) return <span key={`empty-${index}`} aria-hidden="true" />;

            const dateKey = toDateKey(new Date(month.getFullYear(), month.getMonth(), day));
            const entry = moodEntries[dateKey];
            const phucMood = getMoodOption(entry?.phucMood);
            const linhMood = getMoodOption(entry?.linhMood);
            const isFutureDate = dateKey > todayKey;
            const isSelected = dateKey === selectedDate;

            return (
              <button
                key={dateKey}
                type="button"
                disabled={isFutureDate}
                onClick={() => {
                  setSelectedDate(dateKey);
                  setSaveFeedback("");
                }}
                aria-current={dateKey === todayKey ? "date" : undefined}
                aria-label={`${day} ${monthLabel}: Phúc ${phucMood?.label ?? "chưa chọn"}, Linh ${linhMood?.label ?? "chưa chọn"}`}
                className={`flex min-h-[3.8rem] flex-col items-center justify-between rounded-xl border px-0.5 py-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-25 ${
                  isSelected
                    ? "border-pink-300/60 bg-pink-400/15"
                    : dateKey === todayKey
                      ? "border-stone-300 bg-white/[0.04]"
                      : "border-transparent hover:border-stone-200 hover:bg-white/[0.04]"
                }`}
              >
                <span className={`text-xs ${dateKey === todayKey ? "font-bold text-rose-700" : "text-stone-700"}`}>{day}</span>
                <span aria-hidden="true" className="flex items-center gap-0.5 text-[10px] leading-none">
                  <span>{phucMood?.emoji ?? "·"}</span>
                  <span>{linhMood?.emoji ?? "·"}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-stone-500">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" /> Phúc</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> Linh</span>
          <span className="basis-full">Chạm một ngày để xem hoặc cập nhật mood.</span>
        </div>
      </section>

      {loadError ? (
        <p className="text-center text-[11px] text-stone-500">Tổng kết sẽ hiện khi tải được dữ liệu mood.</p>
      ) : (
        <MoodTrendSummary year={month.getFullYear()} month={month.getMonth() + 1} entries={moodEntries} />
      )}

      <section aria-label={`Tâm trạng ngày ${selectedDateLabel}`} className="rounded-2xl border border-stone-200 bg-white/[0.025] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">{selectedDateLabel}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-blue-300/10 bg-blue-400/[0.04] p-3">
            <p className="text-xs font-semibold text-blue-700">Phúc</p>
            <p className="mt-1 text-sm text-stone-700">{getMoodOption(selectedEntry?.phucMood)?.emoji ?? "·"} {getMoodOption(selectedEntry?.phucMood)?.label ?? "Chưa chọn"}</p>
          </div>
          <div className="rounded-xl border border-pink-300/10 bg-pink-400/[0.04] p-3">
            <p className="text-xs font-semibold text-rose-700">Linh</p>
            <p className="mt-1 text-sm text-stone-700">{getMoodOption(selectedEntry?.linhMood)?.emoji ?? "·"} {getMoodOption(selectedEntry?.linhMood)?.label ?? "Chưa chọn"}</p>
          </div>
        </div>

        <h3 className="mt-4 text-sm font-semibold">Bạn là {currentUserName} — chọn mood</h3>
        <p className="mt-1 text-xs text-stone-500">
          {selectedDate === todayKey ? "Chọn mood cho hôm nay; bạn có thể đổi lại bất cứ lúc nào." : `Đang cập nhật ngày đã qua cho ${currentUserName}.`}
        </p>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {dailyMoodOptions.map((mood) => {
            const isSelected = ownMood === mood.id;

            return (
              <button
                key={mood.id}
                type="button"
                disabled={isSaving}
                onClick={() => void handleSaveMood(mood.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[4.5rem] flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center transition-colors disabled:opacity-50 ${
                  isSelected
                    ? "border-pink-300/50 bg-pink-400/15 text-rose-700"
                    : "border-stone-200 bg-white/[0.025] text-stone-700 hover:border-white/15 hover:bg-white/[0.06]"
                }`}
              >
                <span aria-hidden="true" className="text-xl">{mood.emoji}</span>
                <span className="text-[10px] leading-tight">{mood.label}</span>
              </button>
            );
          })}
        </div>
        {isLoading && <p className="mt-3 text-xs text-stone-500" role="status">Đang tải lịch tâm trạng...</p>}
        {loadError && (
          <p className="mt-3 text-xs text-red-700" role="alert">
            Không tải được lịch. Hãy kiểm tra kết nối rồi đổi tháng hoặc tải lại trang.
          </p>
        )}
        {saveFeedback && (
          <p className={`mt-3 text-xs ${saveFeedback.startsWith("Không") ? "text-red-700" : "text-emerald-800"}`} role="status">
            {isSaving ? "Đang lưu..." : saveFeedback}
          </p>
        )}
        {partnerMood && <p className="mt-2 text-[11px] text-stone-500">{partnerName} đã chọn mood cho ngày này.</p>}
      </section>
    </main>
  );
}
