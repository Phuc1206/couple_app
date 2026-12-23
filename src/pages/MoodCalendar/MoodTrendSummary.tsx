import { dailyMoodOptions } from "../../constant/variable";
import type { IDailyMoodEntry } from "../../firebase/diary.service";
import EmojiIcon from "../../components/common/EmojiIcon";

interface Props {
  year: number;
  month: number;
  entries: Record<string, IDailyMoodEntry>;
}

type MoodField = "phucMood" | "linhMood";

const getMoodSummary = (entries: IDailyMoodEntry[], field: MoodField) => {
  const counts = dailyMoodOptions.map((mood) => ({
    ...mood,
    count: entries.filter((entry) => entry[field] === mood.id).length
  }));
  const total = counts.reduce((sum, mood) => sum + mood.count, 0);
  const mostSelected = counts.reduce((top, mood) => (mood.count > top.count ? mood : top), counts[0]);

  return { total, mostSelected };
};

export default function MoodTrendSummary({ year, month, entries }: Props) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const weekCount = Math.ceil((firstDayOffset + daysInMonth) / 7);
  const entryList = Object.values(entries);
  const phucSummary = getMoodSummary(entryList, "phucMood");
  const linhSummary = getMoodSummary(entryList, "linhMood");
  const hasMoodData = phucSummary.total > 0 || linhSummary.total > 0;
  const chartLeft = 42;
  const chartRight = 306;
  const chartTop = 12;
  const chartBottom = 100;
  const xForWeek = (week: number) =>
    weekCount === 1 ? (chartLeft + chartRight) / 2 : chartLeft + (week * (chartRight - chartLeft)) / (weekCount - 1);
  const yForScore = (score: number) => chartBottom - ((score - 1) * (chartBottom - chartTop)) / 4;

  const getWeeklyAverages = (field: MoodField) => {
    const scores = Array.from({ length: weekCount }, () => [] as number[]);

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const moodId = entries[dateKey]?.[field];
      const score = dailyMoodOptions.findIndex((mood) => mood.id === moodId);

      if (score >= 0) {
        const weekIndex = Math.floor((firstDayOffset + day - 1) / 7);
        scores[weekIndex].push(score + 1);
      }
    }

    return scores.map((weekScores) =>
      weekScores.length ? weekScores.reduce((sum, score) => sum + score, 0) / weekScores.length : null
    );
  };

  const phucWeeklyAverages = getWeeklyAverages("phucMood");
  const linhWeeklyAverages = getWeeklyAverages("linhMood");

  return (
    <section aria-label="Tổng kết xu hướng tâm trạng tháng" className="app-pastel-panel rounded-2xl border border-stone-200 bg-white/[0.025] p-4">
      <div className="flex items-start gap-2">
        <EmojiIcon emoji="📈" className="text-lg" />
        <div>
          <h2 className="text-sm font-semibold text-stone-800">Xu hướng tháng này</h2>
          <p className="mt-1 text-[11px] leading-relaxed text-stone-500">
            Mood trung bình theo từng tuần, để hai bạn cùng nhìn lại và hỏi han nhau.
          </p>
        </div>
      </div>

      {!hasMoodData ? (
        <p className="mt-4 rounded-xl bg-white/[0.03] p-3 text-center text-xs text-stone-500">
          Tháng này chưa có mood nào được ghi lại. Chọn cảm xúc trong lịch để bắt đầu nhé.
        </p>
      ) : (
        <>
          <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-black/10 px-2 pt-3 pb-2">
            <svg
              viewBox="0 0 320 116"
              role="img"
              aria-label={`Biểu đồ mood trung bình theo tuần trong tháng: Phúc ${phucSummary.total} ngày, Linh ${linhSummary.total} ngày`}
              className="h-36 w-full"
              preserveAspectRatio="none"
            >
              {dailyMoodOptions.map((mood, index) => {
                const y = yForScore(index + 1);

                return (
                  <g key={mood.id}>
                    <line x1={chartLeft} x2={chartRight} y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                    <text x="4" y={y + 3} fill="rgba(255,255,255,0.65)" fontSize="10">
                      {mood.emoji}
                    </text>
                  </g>
                );
              })}

              {Array.from({ length: weekCount }, (_, week) => (
                <g key={week}>
                  <text x={xForWeek(week)} y="114" fill="rgba(255,255,255,0.45)" fontSize="9" textAnchor="middle">
                    {week + 1}
                  </text>
                </g>
              ))}

              {[{ values: phucWeeklyAverages, color: "#93c5fd" }, { values: linhWeeklyAverages, color: "#f9a8d4" }].map(
                ({ values, color }) => (
                  <g key={color}>
                    {values.slice(0, -1).map((score, week) => {
                      const nextScore = values[week + 1];
                      if (score === null || nextScore === null) return null;

                      return (
                        <line
                          key={week}
                          x1={xForWeek(week)}
                          y1={yForScore(score)}
                          x2={xForWeek(week + 1)}
                          y2={yForScore(nextScore)}
                          stroke={color}
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      );
                    })}
                    {values.map((score, week) =>
                      score === null ? null : (
                        <circle
                          key={week}
                          cx={xForWeek(week)}
                          cy={yForScore(score)}
                          r="3.5"
                          fill={color}
                          stroke="#1b1015"
                          strokeWidth="1.5"
                        />
                      )
                    )}
                  </g>
                )
              )}
            </svg>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { name: "Phúc", color: "text-blue-200", summary: phucSummary },
              { name: "Linh", color: "text-rose-700", summary: linhSummary }
            ].map(({ name, color, summary }) => (
              <div key={name} className="min-w-0 rounded-xl border border-stone-200 bg-white/[0.025] p-3">
                <p className={`text-xs font-semibold ${color}`}>{name}</p>
                <p className="mt-1 text-[10px] leading-relaxed text-stone-600">
                  {summary.total
                    ? `${summary.total} ngày · chọn nhiều nhất ${summary.mostSelected.emoji} ${summary.mostSelected.label}`
                    : "Chưa ghi mood"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-stone-500" aria-label="Chú giải biểu đồ">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-300" />Phúc</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-pink-300" />Linh</span>
            <span className="basis-full">Trục dọc: từ Khóc đến Vui vẻ · Trục ngang: tuần trong tháng</span>
          </div>
        </>
      )}
    </section>
  );
}
