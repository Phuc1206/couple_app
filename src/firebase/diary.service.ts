import { db } from "./config";
import { doc, setDoc, getDoc, collection, getDocs, query, where, documentId, onSnapshot, orderBy, limit, startAfter } from "firebase/firestore";
import { dailyMoodOptions, type DailyMoodId } from "../constant/variable";

export interface IDiaryEntry {
  mood: string;
  note: string;
  whatILove: string;
  updatedBy: string;
  updatedAt: string;
}
export const formatDate = (date: Date = new Date()) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const getTodayStr = () => formatDate();

// 1. Lưu nhật ký của hôm nay
export const saveTodayDiary = async (
  user: "Phuc" | "Linh",
  data: {
    mood: string;
    note: string;
    whatILove: string;
  }
) => {
  return saveDiary(user, getTodayStr(), data);
};
export const saveDiary = async (
  user: "Phuc" | "Linh",
  date: string,
  data: {
    mood: string;
    note: string;
    whatILove: string;
  }
) => {
  const docRef = doc(db, "app_data", "homepage_shared", "diary_shared", date);

  await setDoc(
    docRef,
    {
      [user === "Phuc" ? "phucData" : "linhData"]: {
        ...data,
        updatedAt: new Date().toISOString()
      }
    },
    { merge: true }
  );
};
export const getDiary = async (
  user: "Phuc" | "Linh",
  date: string
): Promise<{
  mood: string;
  note: string;
  whatILove: string;
} | null> => {
  const docRef = doc(db, "app_data", "homepage_shared", "diary_shared", date);

  const snapshot = await getDoc(docRef);

  if (snapshot.exists()) {
    const data = snapshot.data();

    return user === "Phuc" ? data.phucData || null : data.linhData || null;
  }

  return null;
};
// 2. Lấy dữ liệu nhật ký hôm nay của User
export const getTodayDiary = async (user: "Phuc" | "Linh") => {
  return getDiary(user, getTodayStr());
};

export interface IDiaryTimelineItem {
  id: string; // Document ID chính là ngày dạng YYYY-MM-DD
  phucMood?: DailyMoodId;
  linhMood?: DailyMoodId;
  phucData?: { mood: string; note: string; whatILove: string; updatedAt: string };
  linhData?: { mood: string; note: string; whatILove: string; updatedAt: string };
}

export interface IDailyMoodEntry {
  id: string;
  phucMood?: DailyMoodId;
  linhMood?: DailyMoodId;
}

export const saveDailyMood = async (user: "Phuc" | "Linh", date: string, mood: DailyMoodId) => {
  const docRef = doc(db, "app_data", "homepage_shared", "diary_shared", date);
  const field = user === "Phuc" ? "phucMood" : "linhMood";
  const updatedAtField = user === "Phuc" ? "phucMoodUpdatedAt" : "linhMoodUpdatedAt";

  await setDoc(docRef, { [field]: mood, [updatedAtField]: new Date().toISOString() }, { merge: true });
};

export const listenMonthMoods = (
  year: number,
  month: number,
  onData: (entries: IDailyMoodEntry[]) => void,
  onError: (error: Error) => void
) => {
  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-31`;
  const moodCollection = collection(db, "app_data", "homepage_shared", "diary_shared");
  const readMood = (value: unknown) => dailyMoodOptions.find((option) => option.id === value)?.id;

  return onSnapshot(
    query(moodCollection, where(documentId(), ">=", startDate), where(documentId(), "<=", endDate)),
    (snapshot) => {
      const entries = snapshot.docs.map((day) => {
        const data = day.data();
        const phucMood = readMood(data.phucMood);
        const linhMood = readMood(data.linhMood);

        return {
          id: day.id,
          ...(phucMood ? { phucMood } : {}),
          ...(linhMood ? { linhMood } : {})
        };
      });

      onData(entries);
    },
    onError
  );
};

// 🚀 HÀM LẤY TOÀN BỘ NHẬT KÝ TỪ APP_DATA (Xếp ngày mới nhất lên đầu)
export const getAllDiaries = async (): Promise<IDiaryTimelineItem[]> => {
  // Trỏ đúng vào đường dẫn Subcollection con nằm trong app_data
  const diaryCollection = collection(db, "app_data", "homepage_shared", "diary_shared");

  // Sắp xếp theo ID của document (ngày YYYY-MM-DD) giảm dần để ngày mới nhất nằm trên cùng
  const snapshot = await getDocs(diaryCollection);

  const diaries: IDiaryTimelineItem[] = [];
  snapshot.forEach((doc) => {
    diaries.push({
      id: doc.id,
      ...doc.data()
    });
  });

  return diaries.sort((a, b) => b.id.localeCompare(a.id));
};

const diaryCollectionRef = collection(db, "app_data", "homepage_shared", "diary_shared");
const toTimelineItem = (entry: { id: string; data: () => Record<string, unknown> }): IDiaryTimelineItem => ({
  id: entry.id,
  ...entry.data()
} as IDiaryTimelineItem);

export const getDiaryPage = async (cursor?: string, month?: string, pageSize = 20) => {
  const constraints = [
    ...(month ? [where(documentId(), ">=", `${month}-01`), where(documentId(), "<=", `${month}-31`)] : []),
    orderBy(documentId(), "desc"),
    ...(cursor ? [startAfter(cursor)] : []),
    limit(pageSize + 1)
  ];
  const snapshot = await getDocs(query(diaryCollectionRef, ...constraints));
  const page = snapshot.docs.slice(0, pageSize);
  return {
    entries: page.map(toTimelineItem),
    nextCursor: snapshot.docs.length > pageSize ? page[page.length - 1]?.id : undefined
  };
};

export const getWeekDiaries = async (startDate: string, endDate: string): Promise<IDiaryTimelineItem[]> => {
  const snapshot = await getDocs(query(
    diaryCollectionRef,
    where(documentId(), ">=", startDate),
    where(documentId(), "<=", endDate)
  ));
  return snapshot.docs.map(toTimelineItem).sort((a, b) => b.id.localeCompare(a.id));
};

export const getAnniversaryDiaries = async (monthDay: string, firstYear: number, currentYear: number) => {
  const years = Array.from({ length: Math.max(0, currentYear - firstYear) }, (_, index) => currentYear - 1 - index);
  const snapshots = await Promise.all(years.map((year) => getDoc(doc(diaryCollectionRef, `${year}-${monthDay}`))));
  return snapshots.filter((snapshot) => snapshot.exists()).map(toTimelineItem);
};
