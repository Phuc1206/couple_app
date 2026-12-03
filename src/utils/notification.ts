import { isElectronRuntime } from "./platform";

export type LoveNotificationStatus = "electron" | "unsupported" | NotificationPermission;
export type LoveNotificationPermissionResult = NotificationPermission | "unsupported" | "error";

export const getLoveNotificationStatus = (): LoveNotificationStatus => {
  if (isElectronRuntime()) return "electron";
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  return Notification.permission;
};

export const requestLoveNotificationPermission = async (): Promise<LoveNotificationPermissionResult> => {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";

  try {
    return await Notification.requestPermission();
  } catch (error) {
    console.error("Could not request browser notification permission:", error);
    return "error";
  }
};

export const sendLoveNotification = (message: string) => {
  if (typeof window === "undefined") return;

  if (isElectronRuntime()) {
    window.ipcRenderer?.send("push-love-notification", message);
    return;
  }

  if (!("Notification" in window)) {
    console.warn("Browser notifications are not supported.");
    return;
  }

  if (Notification.permission !== "granted") return;

  try {
    const notification = new Notification("Cục cưng nhắn gửi 💖", { body: message });
    notification.onclick = () => window.focus();
  } catch (error) {
    console.error("Could not show browser notification:", error);
  }
};
