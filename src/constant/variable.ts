export const anniversaryDate = "2026-03-29";
export const moodList = [
  { label: "Hạnh phúc", icon: "smile" },
  { label: "Nhớ người iu", icon: "letter" },
  { label: "Nghịch ngợm", icon: "sparkles" },
  { label: "Buồn ngủ", icon: "moon" },
  { label: "Đang dỗi", icon: "cloud" },
  { label: "Đang đói bụng", icon: "bowl" },
  { label: "Đang tập trung", icon: "focus" },
  { label: "Cần ôm ôm", icon: "care" },
  { label: "Đang \"iuuuu\"", icon: "heart" },
  { label: "Đang đẻ", icon: "bear" },
  { label: "Thấy bình yên", icon: "leaf" },
  { label: "Hào hứng", icon: "sun" },
  { label: "Hơi buồn", icon: "cloud" },
  { label: "Mệt một chút", icon: "moon" },
  { label: "Muốn được lắng nghe", icon: "care" },
  { label: "Muốn gặp nhau", icon: "heart" },
  { label: "Đang nhớ nhà", icon: "home" },
  { label: "Biết ơn", icon: "gift" },
] as const;

export const dailyMoodOptions = [
  { id: "crying", emoji: "😭", label: "Khóc" },
  { id: "sad", emoji: "😔", label: "Buồn" },
  { id: "normal", emoji: "😐", label: "Bình thường" },
  { id: "slightly-happy", emoji: "🙂", label: "Hơi vui" },
  { id: "happy", emoji: "😄", label: "Vui vẻ" }
] as const;

export type DailyMoodId = (typeof dailyMoodOptions)[number]["id"];

export const emotionMap: any = {
  STRESS: "😮‍💨 Xì chét",
  SAD: "😔 Buồn",
  EXHAUSTED: "😩 Kiệt sức",
  SICK: "🤒 Bệnh",
  ANXIOUS: "😰 Lo lắng"
};

export const reasonMap: any = {
  WORK: "💼 Công việc",
  LOVE: "❤️ Người yêu",
  FAMILY: "🏠 Gia đình",
  HEALTH: "🏥 Sức khỏe",
  PRIVATE: "🤍 Chuyện riêng"
};

export const needMap: any = {
  SPACE: "🌱 Cần ở một mình",
  WAIT: "⏳ Đợi một chút xéo",
  HUG: "🫂 Ôm ôm",
  CALL: "📞 Gọi điện",
  WALK: "🚶 Đi dạo"
};

export const emotions = [
  {
    id: "SAD",
    emoji: "😔",
    label: "Buồn"
  },
  {
    id: "STRESS",
    emoji: "😮‍💨",
    label: "Stress"
  },
  {
    id: "EXHAUSTED",
    emoji: "😩",
    label: "Kiệt sức"
  },
  {
    id: "SICK",
    emoji: "🤒",
    label: "Ốm"
  },
  {
    id: "ANXIOUS",
    emoji: "😰",
    label: "Lo lắng"
  },
  {
    id: "MISS",
    emoji: "🥺",
    label: "Nhớ anh/em"
  },
  {
    id: "LONELY",
    emoji: "🫥",
    label: "Cô đơn"
  },
  {
    id: "OVERTHINK",
    emoji: "🌀",
    label: "Nghĩ nhiều"
  }
];
export const needOptions = ["🤗 Ôm", "👂 Lắng nghe", "📞 Gọi điện", "🏠 Ở cạnh em", "🍰 Dẫn đi ăn"];
