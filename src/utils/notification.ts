import { isElectronRuntime } from "./platform";

export type LoveNotificationStatus = "electron" | "unsupported" | "insecure" | NotificationPermission;
export type LoveNotificationPermissionResult = NotificationPermission | "unsupported" | "insecure" | "error";
export type LoveNotificationSendResult = "sent" | "unsupported" | "insecure" | "permission-denied" | "error";

export const getLoveNotificationStatus = (): LoveNotificationStatus => {
  if (isElectronRuntime()) return "electron";
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  if (!window.isSecureContext) return "insecure";
  return Notification.permission;
};

export const requestLoveNotificationPermission = async (): Promise<LoveNotificationPermissionResult> => {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  if (!window.isSecureContext) return "insecure";

  try {
    return await Notification.requestPermission();
  } catch (error) {
    console.error("Could not request browser notification permission:", error);
    return "error";
  }
};

export const registerLoveNotificationServiceWorker = async () => {
  if (
    typeof window === "undefined" ||
    isElectronRuntime() ||
    !window.isSecureContext ||
    !("serviceWorker" in navigator)
  ) {
    return null;
  }

  const scriptUrl = new URL(`${import.meta.env.BASE_URL}sw.js`, window.location.origin);
  return navigator.serviceWorker.register(scriptUrl, { scope: import.meta.env.BASE_URL });
};

export const sendLoveNotification = async (message: string): Promise<LoveNotificationSendResult> => {
  if (typeof window === "undefined") return "unsupported";

  if (isElectronRuntime()) {
    window.ipcRenderer?.send("push-love-notification", message);
    return "sent";
  }

  if (!("Notification" in window)) return "unsupported";
  if (!window.isSecureContext) return "insecure";

  if (Notification.permission !== "granted") return "permission-denied";

  try {
    const title = "Cục cưng nhắn gửi 💖";
    const icon = new URL(`${import.meta.env.BASE_URL}love-letter-192.png`, window.location.origin).href;

    if ("serviceWorker" in navigator) {
      const scopeUrl = new URL(import.meta.env.BASE_URL, window.location.href).href;
      const registration = await navigator.serviceWorker.getRegistration(scopeUrl);
      if (registration && typeof registration.showNotification === "function") {
        await registration.showNotification(title, {
          body: message,
          icon,
          badge: icon,
          data: { url: window.location.href }
        });
        return "sent";
      }
    }

    const notification = new Notification(title, { body: message, icon });
    notification.onclick = () => window.focus();
    return "sent";
  } catch (error) {
    console.error("Could not show browser notification:", error);
    return "error";
  }
};
