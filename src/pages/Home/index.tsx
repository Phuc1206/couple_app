import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../../components/common/AppIcon";
import { useUserStore } from "../../store/userStore";
import { listenTodos, ITodo } from "../../firebase/todo.service";
import { listenHomeData, updateWidgetText, updateMyMood, updateSpecialDays, IHomeData, ISpecialDay } from "../../firebase/home.service";
import { calculateLoveDays, calculateLoveTimeDetailed } from "../../utils/dateUtils";
import { formatDate, getDiary, saveDiary } from "../../firebase/diary.service";
import { anniversaryDate } from "../../constant/variable";
import { clearEmotionSignal, saveEmotionSignal, subscribeEmotionSignal, subscribeMySignal } from "../../firebase/emotion.service";
import LoveCounterCard from "./components/LoveCounterCard";
import MoodCard from "./components/MoodCard";
import WidgetCard from "./components/WidgetCard";
import TodoProgressCard from "./components/TodoProgressCard";
import SpecialDaysCard from "./components/SpecialDaysCard";
import DiaryCard from "./components/DiaryCard";
import SpecialDayModal from "./components/SpecialDayModal";
import LoveSOSCard from "./components/LoveSOSCard";
import LoveSOSModal from "./components/LoveSOSModal";
import AnniversaryMemoryCard from "./components/AnniversaryMemoryCard";

type ActionFeedback = {
  state: "pending" | "success" | "error";
  text: string;
};

export default function Home() {
  const diarySectionRef = useRef<HTMLDivElement>(null);
  const sosSectionRef = useRef<HTMLDivElement>(null);
  const currentUser = useUserStore((state) => state.currentUser);
  const partner: "Phuc" | "Linh" = currentUser === "Phuc" ? "Linh" : "Phuc";

  const [loveTime, setLoveTime] = useState(calculateLoveDays(anniversaryDate));

  const [todos, setTodos] = useState<ITodo[]>([]);
  const [homeData, setHomeData] = useState<IHomeData | null>(null);
  const [widgetInput, setWidgetInput] = useState("");
  const [isEditingWidget, setIsEditingWidget] = useState(false);
  // CÁC STATE CHO MODAL THÊM NGÀY ĐẶC BIỆT
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newType, setNewType] = useState<"anniversary" | "birthday" | "valentine" | "travel">("anniversary");

  // State quản lý chế độ xem thời gian yêu nhau
  const [viewMode, setViewMode] = useState<"days" | "seconds">("days");
  const [loveTimeDetailed, setLoveTimeDetailed] = useState(calculateLoveTimeDetailed(anniversaryDate));

  const [diaryNote, setDiaryNote] = useState("");
  const [diaryLove, setDiaryLove] = useState("");
  const [selectedDiaryDate, setSelectedDiaryDate] = useState(formatDate());
  const [isDiarySaved, setIsDiarySaved] = useState(false);
  const [loadedDiaryKey, setLoadedDiaryKey] = useState("");
  const diaryDraftKey = `couple-diary-draft:${currentUser}:${selectedDiaryDate}`;
  const [actionFeedback, setActionFeedback] = useState<ActionFeedback | null>(null);

  useEffect(() => {
    if (!actionFeedback || actionFeedback.state === "pending") return;

    const timeout = window.setTimeout(
      () => setActionFeedback(null),
      actionFeedback.state === "success" ? 3000 : 6000
    );

    return () => window.clearTimeout(timeout);
  }, [actionFeedback]);

  // 🚀 STATE QUẢN LÝ MENU CHỌN TÂM TRẠNG

  const [emotion, setEmotion] = useState("");
  const [reasons, setReasons] = useState<string[]>([]);
  const [needs, setNeeds] = useState<string[]>([]);
  const [level, setLevel] = useState<1 | 2 | 3>(2);
  const [message, setMessage] = useState("");
  const [partnerSignal, setPartnerSignal] = useState();
  const [mySignal, setMySignal] = useState();
  const [isSignalOpen, setIsSignalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeEmotionSignal(currentUser, (data) => {
      console.log(data, "signal");
      setPartnerSignal(data);
    });
    return unsubscribe;
  }, [currentUser]);
  useEffect(() => {
    const unsub = subscribeMySignal(currentUser, setMySignal);

    return unsub;
  }, [currentUser]);
  // LOGIC TỰ ĐỘNG ĐỔI INTERVAL THEO CHẾ ĐỘ XEM
  useEffect(() => {
    setLoveTime(calculateLoveDays(anniversaryDate));
    setLoveTimeDetailed(calculateLoveTimeDetailed(anniversaryDate));

    const intervalTime = viewMode === "seconds" ? 1000 : 60000;

    const timer = setInterval(() => {
      if (viewMode === "seconds") {
        setLoveTimeDetailed(calculateLoveTimeDetailed(anniversaryDate));
      } else {
        setLoveTime(calculateLoveDays(anniversaryDate));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [viewMode]);

  useEffect(() => {
    let active = true;
    const key = `couple-diary-draft:${currentUser}:${selectedDiaryDate}`;
    const loadDiary = async () => {
      let draft: { note: string; whatILove: string } | null = null;
      try {
        const savedDraft = window.localStorage.getItem(key);
        if (savedDraft) {
          const parsed: unknown = JSON.parse(savedDraft);
          if (parsed && typeof parsed === "object" && "note" in parsed && "whatILove" in parsed &&
            typeof parsed.note === "string" && typeof parsed.whatILove === "string") {
            draft = { note: parsed.note, whatILove: parsed.whatILove };
          }
        }
      } catch (error) {
        console.warn("Could not read diary draft:", error);
      }
      try {
        const data = await getDiary(currentUser, selectedDiaryDate);
        if (!active) return;
        setDiaryNote(draft?.note ?? data?.note ?? "");
        setDiaryLove(draft?.whatILove ?? data?.whatILove ?? "");
        setIsDiarySaved(!draft && Boolean(data));
        setLoadedDiaryKey(key);
      } catch (error) {
        if (!active) return;
        console.error("Could not load diary entry:", error);
        setDiaryNote(draft?.note ?? "");
        setDiaryLove(draft?.whatILove ?? "");
        setIsDiarySaved(false);
        setLoadedDiaryKey(key);
        setActionFeedback({ state: "error", text: "Không tải được nhật ký đã lưu; bản nháp trên thiết bị vẫn có thể chỉnh sửa." });
      }
    };

    void loadDiary();
    return () => { active = false; };
  }, [currentUser, selectedDiaryDate]);
  useEffect(() => {
    if (loadedDiaryKey !== diaryDraftKey || isDiarySaved) return;
    try {
      if (diaryNote.trim() || diaryLove.trim()) {
        window.localStorage.setItem(diaryDraftKey, JSON.stringify({ note: diaryNote, whatILove: diaryLove }));
      } else {
        window.localStorage.removeItem(diaryDraftKey);
      }
    } catch (error) {
      console.warn("Could not save diary draft:", error);
    }
  }, [diaryDraftKey, diaryLove, diaryNote, isDiarySaved, loadedDiaryKey]);
  useEffect(() => {
    const unsubTodos = listenTodos((data) => setTodos(data));
    const unsubHome = listenHomeData((data) => {
      setHomeData(data);

      if (!isEditingWidget) {
        setWidgetInput(data.widgetText);
      }
    });

    return () => {
      unsubTodos();
      unsubHome();
    };
  }, [isEditingWidget]);
  const runAction = async (successText: string, errorText: string, action: () => Promise<void>) => {
    setActionFeedback({ state: "pending", text: "Đang lưu thay đổi..." });
    try {
      await action();
      setActionFeedback({ state: "success", text: successText });
    } catch (error) {
      console.error(errorText, error);
      setActionFeedback({ state: "error", text: errorText });
    }
  };

  const handleSaveDiary = () =>
    runAction(
      "Đã lưu khoảnh khắc hôm nay ❤️",
      "Không lưu được nhật ký. Hãy thử lại.",
      async () => {
        await saveDiary(currentUser, selectedDiaryDate, {
          mood: myStatus?.mood || "🥰 Bình thường",
          note: diaryNote,
          whatILove: diaryLove
        });
        try { window.localStorage.removeItem(diaryDraftKey); } catch (error) { console.warn("Could not clear diary draft:", error); }
        setIsDiarySaved(true);
      }
    );

  const partnerStatus = homeData ? (partner === "Phuc" ? homeData.phucStatus : homeData.linhStatus) : null;
  const myStatus = homeData ? (currentUser === "Phuc" ? homeData.phucStatus : homeData.linhStatus) : null;

  const handleSaveWidget = () =>
    runAction("Đã cập nhật lời nhắn.", "Không cập nhật được lời nhắn. Hãy thử lại.", async () => {
      await updateWidgetText(widgetInput, currentUser);
      setIsEditingWidget(false);
    });

  const handleSelectMood = (selectedMood: string) =>
    runAction("Đã cập nhật tâm trạng.", "Không cập nhật được tâm trạng. Hãy thử lại.", () =>
      updateMyMood(currentUser, selectedMood)
    );

  const handleAddSpecialDay = async () => {
    if (!newTitle.trim() || !newDate) return;

    const newDay: ISpecialDay = {
      id: crypto.randomUUID(),
      title: newTitle.trim(),
      date: newDate,
      type: newType
    };

    const currentDays = homeData?.specialDays || [];
    const updatedDays = [...currentDays, newDay];

    await runAction("Đã thêm ngày đặc biệt.", "Không thêm được ngày đặc biệt. Hãy thử lại.", async () => {
      await updateSpecialDays(updatedDays);
      setNewTitle("");
      setNewDate("");
      setNewType("anniversary");
      setIsModalOpen(false);
    });
  };

  const handleDeleteSpecialDay = (idToXoa: string) => {
    const currentDays = homeData?.specialDays || [];
    const updatedDays = currentDays.filter((day) => day.id !== idToXoa);
    return runAction("Đã xóa ngày đặc biệt.", "Không xóa được ngày đặc biệt. Hãy thử lại.", () => updateSpecialDays(updatedDays));
  };

  const handleSaveSignal = async () => {
    await runAction("Đã gửi tín hiệu cảm xúc.", "Không gửi được tín hiệu. Hãy thử lại.", async () => {
      await saveEmotionSignal(currentUser, {
        emotion,
        reasons,
        needs,
        level,
        message,
        updatedAt: new Date().toISOString()
      });

      setEmotion("");
      setReasons([]);
      setNeeds([]);
      setLevel(2);
      setMessage("");
      setIsSignalOpen(false);
    });
  };
  const toggleView = () => {
    if (viewMode === "days") {
      setViewMode("seconds");
    } else {
      setViewMode("days");
    }
  };
  const handleDeleteEmotion = () =>
    runAction("Tín hiệu đã được xóa.", "Không xóa được tín hiệu. Hãy thử lại.", () => clearEmotionSignal(currentUser));
  return (
    <div className="relative w-full">
      {actionFeedback && (
        <p
          role={actionFeedback.state === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`app-feedback fixed inset-x-4 z-[10000] mx-auto max-w-lg rounded-xl border px-3 py-2 text-sm shadow-lg backdrop-blur-xl ${
            actionFeedback.state === "error"
              ? "border-red-400/20 bg-red-500/10 text-red-700"
              : actionFeedback.state === "success"
                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-800"
                : "border-stone-200 bg-white/5 text-stone-600"
          }`}
        >
          {actionFeedback.text}
        </p>
      )}
      <div className="flex w-full flex-col space-y-4 pr-1">
        <header className="px-1 pb-1 pt-2">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-rose-700">Cuốn sổ của chúng mình</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-stone-800">Mỗi ngày bên nhau</h1>
          <p className="mt-1 text-sm text-stone-600">Một góc nhỏ để nhớ, để kể và để thương.</p>
        </header>
        <div className="grid grid-cols-2 gap-3" aria-label="Lối tắt">
          <button
            type="button"
            onClick={() => {
              diarySectionRef.current?.scrollIntoView({ block: "start" });
              diarySectionRef.current?.focus({ preventScroll: true });
            }}
            className="rounded-2xl border border-stone-200 bg-[#fffaf3] px-4 py-3 text-left shadow-sm transition-colors hover:bg-rose-50"
          >
            <AppIcon name="diary" className="text-xl text-rose-700" />
            <span className="mt-1 block text-sm font-semibold text-stone-800">Viết nhật ký</span>
            <span className="block text-xs text-stone-600">Ghi lại hôm nay</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sosSectionRef.current?.scrollIntoView({ block: "start" });
              sosSectionRef.current?.focus({ preventScroll: true });
            }}
            className="rounded-2xl border border-rose-200 bg-[#fff3ee] px-4 py-3 text-left shadow-sm transition-colors hover:bg-rose-100"
          >
            <AppIcon name="care" className="text-xl text-rose-700" />
            <span className="mt-1 block text-sm font-semibold text-rose-800">Cần nhau</span>
            <span className="block text-xs text-stone-600">Gửi hoặc xem tín hiệu</span>
          </button>
        </div>
        {/* 1. BỘ ĐẾM NGÀY YÊU NHAU */}
        <LoveCounterCard viewMode={viewMode} setViewMode={toggleView} loveTime={loveTime} loveTimeDetailed={loveTimeDetailed} />
        <Link to="/week" className="flex items-center justify-between rounded-2xl border border-stone-200 bg-[#fffaf3] px-4 py-3 text-sm font-semibold text-rose-700 shadow-sm">
          <span className="flex items-center gap-2"><AppIcon name="diary" className="text-lg" /> Nhìn lại tuần của chúng mình</span><AppIcon name="next" className="text-lg" />
        </Link>

        {/* 2. TRẠNG THÁI ĐỐI PHƯƠNG & BẢN THÂN */}
        <MoodCard partner={partner} partnerStatus={partnerStatus} myStatus={myStatus} onSelectMood={handleSelectMood} />
        {/* 3. WIDGET ĐÔI REALTIME */}
        <WidgetCard
          data={homeData}
          isEditingWidget={isEditingWidget}
          setIsEditingWidget={setIsEditingWidget}
          widgetInput={widgetInput}
          setWidgetInput={setWidgetInput}
          onSaveWidget={handleSaveWidget}
        />
        <AnniversaryMemoryCard specialDays={homeData?.specialDays ?? []} />
        {/* 4. TIẾN ĐỘ TODO LIST */}
        <TodoProgressCard todos={todos} />
        {/* 5. DANH SÁCH CÁC NGÀY ĐẶC BIỆT */}
        <SpecialDaysCard homeData={homeData} setIsModalOpen={setIsModalOpen} onDeleteSpecialDay={handleDeleteSpecialDay} />
        {/* 6. THÔNG BÁO ĐẶC BIỆT */}
        <div ref={sosSectionRef} tabIndex={-1} className="scroll-mt-20 rounded-2xl">
          <LoveSOSCard
            partner={partner}
            partnerSignal={partnerSignal}
            mySignal={mySignal}
            onOpen={() => setIsSignalOpen(true)}
            onClear={handleDeleteEmotion}
          />
        </div>

        {/* 7. WIDGET NHẬT KÝ NHANH HÔM NAY */}
        <div ref={diarySectionRef} tabIndex={-1} className="scroll-mt-20 rounded-2xl">
          <DiaryCard
            selectedDiaryDate={selectedDiaryDate}
            setSelectedDiaryDate={setSelectedDiaryDate}
            onSaveDiary={handleSaveDiary}
            diaryLove={diaryLove}
            setDiaryLove={setDiaryLove}
            diaryNote={diaryNote}
            setDiaryNote={setDiaryNote}
            isDiarySaved={isDiarySaved}
            isLoadingDiary={loadedDiaryKey !== diaryDraftKey}
            setIsDiarySaved={setIsDiarySaved}
          />
        </div>
      </div>
      {/* LỚP PHỦ GLASSMORPHISM MODAL THÊM NGÀY */}
      {isModalOpen && (
        <SpecialDayModal
          setIsModalOpen={setIsModalOpen}
          newTitle={newTitle}
          setNewTitle={setNewTitle}
          newDate={newDate}
          setNewDate={setNewDate}
          newType={newType}
          setNewType={setNewType}
          onAddSpecialDay={handleAddSpecialDay}
        />
      )}
      {isSignalOpen && (
        <LoveSOSModal
          reasons={reasons}
          setReasons={setReasons}
          onSave={handleSaveSignal}
          open={isSignalOpen}
          onClose={() => setIsSignalOpen(false)}
          emotion={emotion}
          setEmotion={setEmotion}
          needs={needs}
          setNeeds={setNeeds}
          message={message}
          setMessage={setMessage}
        />
      )}
    </div>
  );
}
