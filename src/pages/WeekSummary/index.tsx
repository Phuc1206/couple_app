import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../../components/common/AppIcon";
import { dailyMoodOptions } from "../../constant/variable";
import { formatDate, getWeekDiaries, type IDiaryTimelineItem } from "../../firebase/diary.service";
import { listenTodos, type ITodo } from "../../firebase/todo.service";

const mondayOf = (date: Date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return monday;
};
const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};
const labelDate = (date: Date) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric" }).format(date);
const hasNote = (entry?: IDiaryTimelineItem["phucData"]) => Boolean(entry?.note?.trim() || entry?.whatILove?.trim());

export default function WeekSummary() {
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [diaries, setDiaries] = useState<IDiaryTimelineItem[]>([]);
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const weekEnd = addDays(weekStart, 6);
  const startKey = formatDate(weekStart);
  const endKey = formatDate(weekEnd);
  const isCurrentWeek = startKey === formatDate(mondayOf(new Date()));

  useEffect(() => listenTodos(setTodos), []);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getWeekDiaries(startKey, endKey)
      .then((entries) => { if (active) setDiaries(entries); })
      .catch((reason) => { console.error("Could not load weekly diary:", reason); if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [startKey, endKey]);

  const phucMood = diaries.map((day) => dailyMoodOptions.find((mood) => mood.id === day.phucMood)?.emoji).filter(Boolean);
  const linhMood = diaries.map((day) => dailyMoodOptions.find((mood) => mood.id === day.linhMood)?.emoji).filter(Boolean);
  const writtenDays = diaries.filter((day) => hasNote(day.phucData) || hasNote(day.linhData));
  const inWeek = (day?: string | null) => Boolean(day && day >= startKey && day <= endKey);
  const completed = todos.filter((todo) => todo.completed && todo.completedAt && inWeek(formatDate(new Date(todo.completedAt))));
  const weeklyPlans = todos.filter((todo) => inWeek(todo.plannedDate) ||
    (todo.createdAt && inWeek(formatDate(new Date(todo.createdAt)))) ||
    completed.some((item) => item.id === todo.id));


  return (
    <main className="app-pastel-page w-full p-5 text-stone-800">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-rose-700"><AppIcon name="back" /> Về trang chủ</Link>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[.2em] text-rose-700">Một tuần của chúng mình</p>
      <h1 className="mt-1 font-serif text-3xl font-semibold">Nhìn lại những ngày qua</h1>
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-stone-200 bg-[#f8f0e6] p-2">
        <button type="button" onClick={() => setWeekStart(addDays(weekStart, -7))} className="min-h-11 min-w-11 rounded-xl text-rose-700" aria-label="Tuần trước"><AppIcon name="back" /></button>
        <span className="text-sm font-semibold">{labelDate(weekStart)} – {labelDate(weekEnd)}</span>
        <button type="button" onClick={() => setWeekStart(addDays(weekStart, 7))} disabled={isCurrentWeek} className="min-h-11 min-w-11 rounded-xl text-rose-700 disabled:opacity-30" aria-label="Tuần sau"><AppIcon name="next" /></button>
      </div>
      {loading ? <p role="status" className="mt-6 text-sm text-stone-600">Đang mở lại tuần này...</p> : error ? (
        <p role="alert" className="mt-6 text-sm text-red-700">Chưa tải được nhật ký tuần này. Hãy thử đổi tuần hoặc tải lại trang.</p>
      ) : (
        <div className="mt-5 space-y-4">
          <section className="grid grid-cols-2 gap-3" aria-label="Tóm tắt tuần">
            <div className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-4"><p className="text-3xl font-semibold text-rose-700">{writtenDays.length}</p><p className="mt-1 text-xs text-stone-600">ngày có nhật ký</p></div>
            <div className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-4"><p className="text-3xl font-semibold text-rose-700">{completed.length}</p><p className="mt-1 text-xs text-stone-600">kế hoạch hoàn thành</p></div>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-4">
            <h2 className="font-serif text-xl font-semibold">Cảm xúc trong tuần</h2>
            <p className="mt-3 text-sm text-stone-700">Phúc · {phucMood.length ? phucMood.join(" ") : "Chưa ghi mood"}</p>
            <p className="mt-2 text-sm text-stone-700">Linh · {linhMood.length ? linhMood.join(" ") : "Chưa ghi mood"}</p>
            <Link to="/mood-calendar" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-700">Mở lịch tâm trạng <AppIcon name="next" /></Link>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-4">
            <h2 className="font-serif text-xl font-semibold">Kế hoạch trong tuần</h2>
            {weeklyPlans.length ? (
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {weeklyPlans.map((todo) => (
                  <li key={todo.id} className="flex items-start gap-2">
                    <AppIcon name={todo.completed ? "check" : "plans"} className="mt-1 text-rose-700" />
                    <div>{todo.title}<p className="text-xs text-stone-600">
                      {todo.completed ? "Đã hoàn thành" : "Chưa hoàn thành"} · {todo.plannedDate ? "Hẹn " + todo.plannedDate.split("-").reverse().join("/") : "Chưa hẹn ngày"}
                    </p></div>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-2 text-sm text-stone-600">Chưa có kế hoạch được tạo, hẹn hoặc hoàn thành trong tuần này.</p>}
            <Link to="/todo" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-700">Mở kế hoạch chung <AppIcon name="next" /></Link>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-4">
            <h2 className="font-serif text-xl font-semibold">Những dòng đã viết</h2>
            {writtenDays.length ? writtenDays.slice(0, 3).map((day) => (
              <div key={day.id} className="mt-3 border-t border-stone-200 pt-3">
                <p className="text-xs font-semibold text-rose-700">{day.id}</p>
                {day.phucData?.note?.trim() && <p className="mt-1 text-sm text-stone-700">Phúc: {day.phucData.note}</p>}
                {day.linhData?.note?.trim() && <p className="mt-1 text-sm text-stone-700">Linh: {day.linhData.note}</p>}
                {!day.phucData?.note?.trim() && day.phucData?.whatILove?.trim() && <p className="mt-1 text-sm text-stone-700">Phúc: {day.phucData.whatILove}</p>}
                {!day.linhData?.note?.trim() && day.linhData?.whatILove?.trim() && <p className="mt-1 text-sm text-stone-700">Linh: {day.linhData.whatILove}</p>}
              </div>
            )) : <p className="mt-2 text-sm text-stone-600">Tuần này chưa có dòng nhật ký nào.</p>}
            <Link to="/diary" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rose-700">Mở sổ kỷ niệm <AppIcon name="next" /></Link>
          </section>
          <p className="text-xs text-stone-500">Số kế hoạch theo ngày hoàn thành mới được ghi lại từ phiên bản này.</p>
        </div>
      )}
    </main>
  );
}
