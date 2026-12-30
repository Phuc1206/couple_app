import { db } from "./config";
import { doc, onSnapshot, serverTimestamp, updateDoc, type Timestamp } from "firebase/firestore";
export interface ISpecialDay {
  id: string;
  title: string;
  date: string; // Định dạng YYYY-MM-DD
  type: "anniversary" | "birthday" | "valentine" | "travel";
}
export interface IHomeData {
  widgetText: string;
  widgetUpdatedBy: string;
  widgetUpdatedAt?: Timestamp;
  phucStatus: { online: boolean; mood: string; lastActive: any };
  linhStatus: { online: boolean; mood: string; lastActive: any };
  specialDays: ISpecialDay[];
}

const homeDocRef = doc(db, "app_data", "homepage_shared");

// 1. Lắng nghe dữ liệu Trang chủ Realtime (Widget chữ, trạng thái online)
export const listenHomeData = (callback: (data: IHomeData) => void) => {
  return onSnapshot(homeDocRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.data() as IHomeData);
    }
  });
};

// 2. Cập nhật chữ trong Widget đôi
export const updateWidgetText = async (text: string, sender: "Phuc" | "Linh") => {
  await updateDoc(homeDocRef, {
    widgetText: text,
    widgetUpdatedBy: sender,
    widgetUpdatedAt: serverTimestamp()
  });
};

// 3. Cập nhật Tâm trạng (Mood)
export const updateMyMood = async (user: "Phuc" | "Linh", mood: string) => {
  const fieldToUpdate = user === "Phuc" ? "phucStatus.mood" : "linhStatus.mood";
  await updateDoc(homeDocRef, { [fieldToUpdate]: mood });
};

// Hàm cập nhật trạng thái Online/Offline và thời gian hoạt động cuối cùng
export const updateOnlineStatus = async (user: "Phuc" | "Linh", isOnline: boolean) => {
  const statusField = user === "Phuc" ? "phucStatus" : "linhStatus";

  await updateDoc(homeDocRef, {
    [`${statusField}.online`]: isOnline,
    [`${statusField}.lastActive`]: new Date() // Lưu lại lúc mấy giờ luôn
  });
};

export const updateSpecialDays = async (newDays: ISpecialDay[]) => {
  await updateDoc(homeDocRef, {
    specialDays: newDays
  });
};
