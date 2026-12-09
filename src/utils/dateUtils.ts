export const calculateLoveDays = (startDateString: string) => {
  const start = new Date(startDateString);
  const now = new Date();

  // Tính tổng số ngày
  const diffTime = Math.abs(now.getTime() - start.getTime());
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Tính chi tiết Năm - Tháng - Ngày
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months--;
    // Lấy số ngày của tháng trước
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonth;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { totalDays, years, months, days };
};

export const getDaysUntil = (dateString: string, isRecurring: boolean = true) => {
  const [year, month, day] = dateString.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let targetDate = new Date(year, month - 1, day);

  if (isRecurring && targetDate < today) {
    targetDate = new Date(today.getFullYear() + 1, month - 1, day);
  }

  return Math.round((targetDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
};

export const getCountdown = (dateString: string, isRecurring: boolean = true) => {
  const daysUntil = getDaysUntil(dateString, isRecurring);

  if (daysUntil < 0) return "Đã qua";
  if (daysUntil === 0) return "Hôm nay 🎉";
  return `Còn ${daysUntil} ngày`;
};
export const calculateLoveTimeDetailed = (startDateString: string) => {
  const start = new Date(startDateString);
  const now = new Date();

  const diffTime = Math.abs(now.getTime() - start.getTime());

  // Tính tổng số theo từng đơn vị riêng biệt
  const totalHours = Math.floor(diffTime / (1000 * 60 * 60));
  // const totalMinutes = Math.floor(diffTime / (1000 * 60));
  const totalSeconds = Math.floor(diffTime / 1000);

  // Lấy phần dư để hiển thị kiểu: X giờ Y phút Z giây
  const displayHours = totalHours;
  const displayMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
  const displaySeconds = Math.floor((diffTime % (1000 * 60)) / 1000);

  return {
    totalSeconds,
    displayHours,
    displayMinutes,
    displaySeconds
  };
};

export const formatSignalTime = (date: string) => {
  const diff = Date.now() - new Date(date).getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 1) return "Vừa xong";
  if (minutes < 60) return `${minutes} phút trước`;
  if (hours < 24) return `${hours} giờ trước`;

  return new Date(date).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
};
