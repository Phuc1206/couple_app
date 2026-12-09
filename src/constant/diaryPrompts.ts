interface DiaryPromptGroup {
  category: string;
  prompts: string[];
}

interface DiaryPrompt {
  category: string;
  text: string;
}

const promptGroups: DiaryPromptGroup[] = [
  {
    category: "Khoảnh khắc thường ngày",
    prompts: [
      "Khoảnh khắc nào hôm nay bạn muốn lưu lại lâu hơn một chút?",
      "Điều bình thường nào hôm nay bỗng khiến bạn thấy thật dễ thương?",
      "Có chuyện gì nhỏ làm bạn bật cười hoặc mỉm cười hôm nay?",
      "Nếu hôm nay là một bức ảnh, bạn sẽ chụp lại khoảnh khắc nào?",
      "Âm thanh nào trong ngày hôm nay khiến bạn thấy thân thuộc?",
      "Một việc giản dị nào hôm nay làm ngày của bạn dễ chịu hơn?",
      "Khoảnh khắc nào khiến bạn thấy mình được ở đúng nơi, bên đúng người?",
      "Hôm nay có điều gì diễn ra khác với dự tính nhưng lại đáng nhớ?",
      "Bạn muốn kể lại chuyện gì trong ngày hôm nay cho người ấy nghe?",
      "Có phút giây yên bình nào bạn muốn cảm ơn hôm nay không?",
      "Một chi tiết nhỏ nào trong ngày mà có lẽ người khác sẽ bỏ qua?",
      "Hôm nay bạn đã dành thời gian cho điều gì khiến mình vui?",
      "Nếu chọn một màu cho hôm nay, bạn sẽ chọn màu gì và vì sao?",
      "Điều bất ngờ dễ chịu nhất trong ngày là gì?",
      "Hôm nay bạn đã làm được việc gì dù ban đầu hơi ngại hoặc lười?",
      "Một khoảnh khắc nào hôm nay khiến bạn muốn nói: 'May mà có ngày này'?"
    ]
  },
  {
    category: "Điều mình trân trọng",
    prompts: [
      "Hôm nay người ấy làm điều gì khiến bạn cảm thấy được quan tâm?",
      "Một nét tính cách nào của người ấy bạn càng hiểu càng quý?",
      "Bạn thích nhất điều gì ở cách người ấy nói chuyện với mình?",
      "Có hành động nhỏ nào của người ấy luôn khiến bạn thấy ấm lòng?",
      "Điều gì ở người ấy làm bạn cảm thấy có thể là chính mình?",
      "Hôm nay bạn muốn cảm ơn người ấy vì chuyện gì?",
      "Một điều người ấy làm rất tự nhiên nhưng bạn luôn để ý là gì?",
      "Bạn thấy tự hào về người ấy ở điểm nào gần đây?",
      "Có sở thích nào của người ấy mà bạn muốn hiểu thêm không?",
      "Khi nào bạn thấy người ấy đáng yêu nhất dù họ không biết?",
      "Một câu nói nào người ấy từng nói mà bạn vẫn nhớ?",
      "Người ấy đã giúp bạn nhìn một chuyện theo cách mới như thế nào?",
      "Bạn thích cách hai người chăm sóc nhau ở điểm nào?",
      "Một điều bạn mong người ấy biết rằng bạn rất trân trọng là gì?",
      "Điều gì ở người ấy khiến bạn vẫn muốn chọn đồng hành mỗi ngày?",
      "Nếu gửi người ấy một lời khen thật cụ thể hôm nay, bạn sẽ nói gì?"
    ]
  },
  {
    category: "Kỷ niệm của hai đứa",
    prompts: [
      "Kỷ niệm nào của hai bạn luôn khiến bạn vui khi nhớ lại?",
      "Lần đầu tiên hai bạn cùng cười thật nhiều là lúc nào?",
      "Buổi hẹn nào khiến bạn muốn được sống lại thêm một lần?",
      "Một chuyến đi hoặc lần cùng nhau đi đâu đó bạn nhớ nhất là gì?",
      "Có món ăn nào làm bạn nhớ ngay đến một ngày của hai người không?",
      "Lúc nào bạn nhận ra hai người đã thân thiết hơn trước?",
      "Một chuyện nhỏ ngày xưa giờ nhắc lại vẫn thấy buồn cười là gì?",
      "Nếu chọn một bài hát làm nhạc nền cho kỷ niệm của hai bạn, bạn chọn bài nào?",
      "Một nơi hai bạn từng đến mà bạn muốn quay lại cùng nhau?",
      "Kỷ niệm nào cho thấy hai người đã cùng vượt qua một điều khó?",
      "Bạn nhớ gì nhất về một ngày đặc biệt hai người từng có?",
      "Lần nào người ấy làm bạn bất ngờ theo cách đáng nhớ?",
      "Một bức ảnh cũ nào của hai bạn khiến bạn muốn kể lại câu chuyện phía sau?",
      "Nếu viết tên một chương trong chuyện tình của hai bạn đến hôm nay, bạn sẽ đặt tên gì?",
      "Điều gì từ những ngày đầu bên nhau vẫn còn nguyên đến bây giờ?",
      "Bạn muốn tạo thêm kỷ niệm nào giống như một kỷ niệm cũ mình yêu thích?"
    ]
  },
  {
    category: "Hiểu nhau hơn",
    prompts: [
      "Khi mệt, bạn muốn người ấy ở cạnh mình theo cách nào?",
      "Điều gì giúp bạn cảm thấy được lắng nghe thật sự?",
      "Bạn thường cần điều gì nhất sau một ngày dài?",
      "Có điều gì bạn muốn thử nhưng vẫn chưa kể với người ấy?",
      "Một thói quen nào bạn muốn hai người cùng xây dựng?",
      "Khi có hiểu lầm, điều gì giúp bạn bình tĩnh và gần nhau lại?",
      "Bạn thấy dễ mở lòng nhất khi hai người đang làm gì cùng nhau?",
      "Một ranh giới hoặc nhu cầu nhỏ nào giúp bạn cảm thấy thoải mái hơn?",
      "Bạn muốn được động viên bằng lời nói, hành động hay một cái ôm?",
      "Có điều gì bạn từng ngại nói nhưng giờ muốn chia sẻ nhẹ nhàng?",
      "Điều gì làm bạn cảm thấy an toàn khi ở bên người ấy?",
      "Bạn muốn hai người dành thêm thời gian cho điều gì?",
      "Khi bất đồng, cách nào giúp hai bạn vẫn tôn trọng nhau?",
      "Một điều bạn muốn người ấy hiểu hơn về cách bạn suy nghĩ là gì?",
      "Bạn có thể làm gì để người ấy cảm thấy được quan tâm hơn tuần này?",
      "Điều gì giúp hai bạn vừa gần gũi vừa có không gian riêng lành mạnh?"
    ]
  },
  {
    category: "Vui vui một chút",
    prompts: [
      "Nếu người ấy là một món ăn, bạn nghĩ sẽ là món gì?",
      "Hai bạn sẽ đặt tên gì cho một quán nhỏ do mình cùng mở?",
      "Nếu có một ngày nghỉ bất ngờ, hai bạn sẽ làm gì đầu tiên?",
      "Ai trong hai người có khả năng lạc đường cao hơn, và vì sao?",
      "Nếu nuôi một linh vật chung, hai bạn sẽ chọn con gì?",
      "Một biệt danh ngộ nghĩnh nào hợp với người ấy lúc này?",
      "Nếu chuyện tình của hai bạn là phim hài, cảnh nào chắc chắn có mặt?",
      "Hai bạn sẽ chọn siêu năng lực nào để giúp cuộc sống chung dễ hơn?",
      "Nếu đổi điện thoại một ngày, ứng dụng nào của người ấy làm bạn tò mò nhất?",
      "Thử thách vui nào hai bạn nên làm cùng nhau trong tuần tới?",
      "Nếu có thể dịch tiếng thú cưng, hai bạn muốn hỏi nó điều gì?",
      "Ai sẽ sống sót lâu hơn trong một chuyến cắm trại không có mạng?",
      "Nếu mở một bảo tàng về hai bạn, món đồ đầu tiên trưng bày là gì?",
      "Món đồ nào của người ấy có thể được trao giải 'xuất hiện nhiều nhất'?",
      "Nếu có một nút bấm để gọi món ăn ngay lập tức, hai bạn sẽ gọi gì?",
      "Một câu đùa riêng của hai người mà bạn vẫn thấy vui là gì?"
    ]
  },
  {
    category: "Cảm xúc và chăm sóc bản thân",
    prompts: [
      "Hôm nay cảm xúc nào xuất hiện nhiều nhất trong bạn?",
      "Cơ thể bạn đang muốn được nghỉ ngơi hay vận động một chút?",
      "Một điều bạn đã cố gắng hôm nay, dù không ai nhìn thấy?",
      "Điều gì bạn muốn tự khen mình sau ngày hôm nay?",
      "Có cảm xúc nào bạn đang muốn gọi tên thay vì gạt đi không?",
      "Việc nhỏ nào giúp bạn nạp lại năng lượng khi thấy quá tải?",
      "Hôm nay bạn có thể tử tế với bản thân thêm bằng cách nào?",
      "Có điều gì bạn muốn tạm đặt xuống để lòng nhẹ hơn?",
      "Bạn muốn nghe lời nhắn nào vào những ngày không được như ý?",
      "Một dấu hiệu nào cho bạn biết mình cần chậm lại?",
      "Điều gì gần đây khiến bạn cảm thấy mình đang trưởng thành?",
      "Bạn đã chăm sóc bản thân tốt ở điểm nào trong tuần này?",
      "Một nỗi lo nào sẽ nhỏ lại nếu bạn chia sẻ nó với người ấy?",
      "Bạn muốn dành cho mình một khoảng nghỉ như thế nào ngày mai?",
      "Hôm nay điều gì khiến bạn cảm thấy biết ơn cuộc sống của mình?",
      "Nếu tâm trạng hôm nay là thời tiết, đó sẽ là kiểu thời tiết nào?"
    ]
  },
  {
    category: "Ước mơ và ngày mai",
    prompts: [
      "Một điều giản dị bạn mong hai người cùng làm trong tháng này?",
      "Bạn muốn chuyến đi tiếp theo của hai người có cảm giác như thế nào?",
      "Có kỹ năng nào bạn muốn học cùng người ấy không?",
      "Một truyền thống nhỏ nào bạn muốn hai người tạo ra?",
      "Nếu lên kế hoạch cho một buổi hẹn không tốn nhiều tiền, bạn chọn gì?",
      "Bạn hình dung một ngày cuối tuần thật vui của hai người ra sao?",
      "Một mục tiêu cá nhân nào bạn muốn người ấy cổ vũ mình?",
      "Trong năm tới, bạn mong hai người sẽ cùng tự hào về điều gì?",
      "Một nơi mới bạn muốn khám phá cùng người ấy là đâu?",
      "Bạn muốn cùng người ấy thử một món ăn hoặc hoạt động nào?",
      "Một thói quen tốt nào sẽ làm cuộc sống của hai bạn dễ chịu hơn?",
      "Điều gì bạn mong hai người vẫn làm cho nhau dù đã lâu bên nhau?",
      "Nếu dành một ngày chỉ để chiều nhau, lịch trình sẽ thế nào?",
      "Một điều nhỏ bạn có thể bắt đầu ngay để tiến gần ước mơ của mình?",
      "Bạn muốn hai người lưu giữ những cột mốc tương lai bằng cách nào?",
      "Một lời hứa nhẹ nhàng, thực tế mà bạn muốn cùng nhau thực hiện?"
    ]
  },
  {
    category: "Những điều nhỏ xíu",
    prompts: [
      "Mùi hương nào khiến bạn thấy dễ chịu hoặc nhớ đến người ấy?",
      "Một món đồ nhỏ nào luôn làm bạn vui khi nhìn thấy?",
      "Bạn thích khoảnh khắc nào nhất trong ngày để nhắn tin cho người ấy?",
      "Một cử chỉ thân quen nào của người ấy khiến bạn mỉm cười?",
      "Nếu gửi người ấy một tấm ảnh ngay lúc này, bạn sẽ chụp gì?",
      "Có điều gì bạn muốn lưu lại trong chiếc hộp kỷ niệm của hai người?",
      "Một món quà nhỏ tự làm nào bạn nghĩ người ấy sẽ thích?",
      "Bạn thích được chào đón sau một ngày dài bằng điều gì?",
      "Một góc quen thuộc nào khiến bạn thấy bình yên?",
      "Nếu chọn một món đồ đôi không quá nổi bật, bạn muốn đó là gì?",
      "Bạn muốn cùng người ấy nghe lại câu chuyện nào vào một ngày mưa?",
      "Một tin nhắn đơn giản nào luôn có thể làm ngày bạn tốt hơn?",
      "Bạn thích điều gì nhất trong những lần hai người cùng ăn?",
      "Một ngày bình thường bên nhau trông đáng yêu nhất ở chi tiết nào?",
      "Nếu viết một dòng ghi chú cho người ấy hôm nay, bạn sẽ viết gì?",
      "Điều nhỏ nào bạn muốn làm cho người ấy mà không cần dịp đặc biệt?"
    ]
  }
];

const diaryPrompts: DiaryPrompt[] = [];
const promptRounds = Math.max(...promptGroups.map((group) => group.prompts.length));

for (let round = 0; round < promptRounds; round += 1) {
  for (const group of promptGroups) {
    const text = group.prompts[round];
    if (text) diaryPrompts.push({ category: group.category, text });
  }
}

const getDayOrdinal = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const parsedDate = new Date(timestamp);

  if (
    !Number.isFinite(timestamp) ||
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    return Math.floor(Date.now() / 86_400_000);
  }

  return Math.floor(timestamp / 86_400_000);
};

export const getDailyDiaryPrompt = (date: string, offset = 0): DiaryPrompt => {
  const index = ((getDayOrdinal(date) + offset) % diaryPrompts.length + diaryPrompts.length) % diaryPrompts.length;
  return diaryPrompts[index];
};
