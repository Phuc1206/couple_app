import { useEffect, useState } from "react";
import { useUserStore } from "../../store/userStore";
import AppIcon from "../../components/common/AppIcon";
import {
  getLoveNotificationStatus,
  requestLoveNotificationPermission,
  sendLoveNotification,
  type LoveNotificationPermissionResult,
  type LoveNotificationStatus
} from "../../utils/notification";

export default function Profile() {
  const { currentUser, setCurrentUser } = useUserStore();
  const [notificationStatus, setNotificationStatus] = useState<LoveNotificationStatus>(getLoveNotificationStatus);
  const [permissionError, setPermissionError] = useState(false);
  const [notificationFeedback, setNotificationFeedback] = useState("");

  const handleEnableNotifications = async () => {
    const result: LoveNotificationPermissionResult = await requestLoveNotificationPermission();
    setPermissionError(result === "error");
    if (result !== "error") setNotificationStatus(getLoveNotificationStatus());
  };

  const handleTestNotification = async () => {
    setNotificationFeedback("Đang gửi thông báo thử...");
    const result = await sendLoveNotification("Nếu bạn thấy thông báo này thì web đã gửi thành công.");
    const messages = {
      sent: "Đã gửi thông báo thử. Nếu chưa thấy, hãy kiểm tra chế độ Tập trung và cài đặt thông báo của trình duyệt.",
      unsupported: "Trình duyệt này không hỗ trợ thông báo hệ thống.",
      insecure: "Thông báo cần mở trang web bằng HTTPS hoặc localhost.",
      "permission-denied": "Quyền thông báo chưa được cấp. Hãy bật quyền trong cài đặt trình duyệt.",
      error: "Không gửi được thông báo. Hãy kiểm tra cài đặt trình duyệt và thử lại."
    } satisfies Record<Awaited<ReturnType<typeof sendLoveNotification>>, string>;
    setNotificationFeedback(messages[result]);
  };

  useEffect(() => {
    const refreshStatus = () => setNotificationStatus(getLoveNotificationStatus());
    window.addEventListener("focus", refreshStatus);
    document.addEventListener("visibilitychange", refreshStatus);

    return () => {
      window.removeEventListener("focus", refreshStatus);
      document.removeEventListener("visibilitychange", refreshStatus);
    };
  }, []);

  const notificationMessage =
    notificationStatus === "granted"
      ? "Quyền thông báo đã được cấp. Thông báo hoạt động khi app đang mở; trình duyệt có thể tạm ngưng khi app chạy nền."
      : notificationStatus === "denied"
        ? "Thông báo đang bị chặn. Hãy cho phép trong cài đặt trang web của trình duyệt rồi quay lại đây."
        : notificationStatus === "unsupported"
          ? "Trình duyệt này không hỗ trợ thông báo. Trên iPhone, hãy thêm app vào Màn hình chính và dùng iOS 16.4 trở lên."
          : notificationStatus === "insecure"
            ? "Thông báo chỉ hoạt động trên HTTPS hoặc localhost."
          : permissionError
            ? "Không thể xin quyền thông báo. Hãy kiểm tra cài đặt trình duyệt và kết nối an toàn HTTPS."
            : "Bật thông báo để nhận cập nhật khi đang mở web.";

  return (
    <div className="app-pastel-page animate-fade-in flex min-h-[500px] w-full flex-col items-center justify-center rounded-[32px] p-6 backdrop-blur-3xl">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/10 text-rose-700">
        <AppIcon name="bear" className="text-4xl" />
      </div>

      <h3 className="text-base font-semibold text-stone-800">Ai đang dùng app thế nhỉ?</h3>
      <p className="mt-1 mb-8 text-[12px] text-stone-500">
        Hiện tại: <span className="font-medium text-rose-700">{currentUser === "Phuc" ? "Phúc" : "Linh"} <AppIcon name="heart" /></span>
      </p>

      {/* NÚT CHỌN USER */}
      <div className="w-full space-y-3">
        <button
          onClick={() => setCurrentUser("Phuc")}
          className={`flex w-full items-center justify-between rounded-2xl border p-4 transition-all ${
            currentUser === "Phuc"
              ? "border-pink-500/50 bg-pink-500/10 text-stone-800"
              : "border-stone-200 bg-white/5 text-stone-600 hover:border-stone-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fcd34d] text-xs font-bold text-black">P</div>
            <span className="text-sm font-medium">Mình là Phúc</span>
          </div>
          {currentUser === "Phuc" && <AppIcon name="heart" className="text-sm" />}
        </button>

        <button
          onClick={() => setCurrentUser("Linh")}
          className={`flex w-full items-center justify-between rounded-2xl border p-4 transition-all ${
            currentUser === "Linh"
              ? "border-pink-500/50 bg-pink-500/10 text-stone-800"
              : "border-stone-200 bg-white/5 text-stone-600 hover:border-stone-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-400 text-xs font-bold text-black">L</div>
            <span className="text-sm font-medium">Mình là Linh</span>
          </div>
          {currentUser === "Linh" && <AppIcon name="heart" className="text-sm" />}
        </button>
      </div>

      {notificationStatus !== "electron" && (
        <section className="mt-6 w-full rounded-2xl border border-stone-200 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <AppIcon name="bell" className="text-base" />
            Thông báo trên web
          </div>
          <p className="mt-2 text-xs leading-relaxed text-stone-500">{notificationMessage}</p>
          {notificationStatus === "default" && (
            <button
              type="button"
              onClick={handleEnableNotifications}
              className="mt-3 min-h-11 rounded-full border border-pink-400/30 bg-pink-500/20 px-4 py-2 text-xs font-medium text-rose-700 transition-colors hover:bg-pink-500/30"
            >
              Bật thông báo
            </button>
          )}
          {notificationStatus === "granted" && (
            <button
              type="button"
              onClick={handleTestNotification}
              className="mt-3 min-h-11 rounded-full border border-pink-400/30 bg-pink-500/20 px-4 py-2 text-xs font-medium text-rose-700 transition-colors hover:bg-pink-500/30"
            >
              Gửi thông báo thử
            </button>
          )}
          {notificationFeedback && <p className="mt-2 text-xs leading-relaxed text-stone-600" role="status">{notificationFeedback}</p>}
        </section>
      )}
    </div>
  );
}
