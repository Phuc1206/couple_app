export const anniversaryDate = "2026-03-29";
export const moodList = [
  "🥰 Hạnh phúc",
  "💖 Nhớ người iu",
  "🤪 Nghịch ngợm",
  "😴 Buồn ngủ",
  "🐱 Đang dỗi",
  "🍽️ Đang đói bụng",
  "🔥 Đang tập trung",
  "🥺 Cần ôm ôm",
  '😳 Đang "iuuuu"',
  "💩 Đang đẻ"
];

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
