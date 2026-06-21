/* ===================================================================
   DỮ LIỆU NGỮ PHÁP TOEIC
   Mỗi bài gồm: tiêu đề, giải thích, ví dụ, và câu hỏi luyện tập
   =================================================================== */

const GRAMMAR_LESSONS = [
  {
    id: "g01",
    title: "Thì hiện tại hoàn thành",
    tag: "Verb Tense",
    explanation:
      "Dùng để diễn tả hành động bắt đầu trong quá khứ và còn liên quan đến hiện tại, hoặc kinh nghiệm chưa xác định thời gian cụ thể. Công thức: have/has + V3 (past participle). Trong TOEIC, thường xuất hiện trong email công việc, báo cáo tiến độ.",
    formula: "S + have/has + V(p.p) + ...",
    examples: [
      { en: "The company has implemented a new policy this month.", vi: "Công ty đã triển khai một chính sách mới trong tháng này." },
      { en: "We have already sent the invoice to the client.", vi: "Chúng tôi đã gửi hóa đơn cho khách hàng rồi." },
    ],
    quiz: [
      {
        question: "The manager ___ the report since 9 a.m.",
        options: ["writes", "wrote", "has been writing", "will write"],
        answer: 2,
        explain: "Hành động bắt đầu trong quá khứ (9 a.m.) và vẫn tiếp diễn → hiện tại hoàn thành tiếp diễn 'has been writing'.",
      },
      {
        question: "She ___ in this department for five years.",
        options: ["works", "has worked", "worked", "is working"],
        answer: 1,
        explain: "'for five years' chỉ khoảng thời gian kéo dài đến hiện tại → dùng hiện tại hoàn thành 'has worked'.",
      },
    ],
  },
  {
    id: "g02",
    title: "Câu bị động (Passive Voice)",
    tag: "Voice",
    explanation:
      "Câu bị động được dùng nhiều trong TOEIC Part 5, 6 khi nhấn mạnh vào đối tượng chịu tác động thay vì người thực hiện hành động. Công thức: be + V3. Lưu ý chia 'be' theo đúng thì của câu chủ động gốc.",
    formula: "S + be (chia thì) + V(p.p) + (by O)",
    examples: [
      { en: "The contract was signed by both parties yesterday.", vi: "Hợp đồng đã được ký bởi cả hai bên hôm qua." },
      { en: "New employees are trained during the first week.", vi: "Nhân viên mới được đào tạo trong tuần đầu tiên." },
    ],
    quiz: [
      {
        question: "All applications ___ carefully before the deadline.",
        options: ["review", "are reviewing", "will be reviewed", "reviewed"],
        answer: 2,
        explain: "'Applications' là chủ ngữ chịu tác động (bị xem xét) → dùng bị động tương lai 'will be reviewed'.",
      },
      {
        question: "The new software ___ by the IT team last week.",
        options: ["installed", "was installed", "installs", "is installing"],
        answer: 1,
        explain: "Hành động xảy ra trong quá khứ và phần mềm là đối tượng được cài đặt → bị động quá khứ đơn 'was installed'.",
      },
    ],
  },
  {
    id: "g03",
    title: "Mệnh đề quan hệ (Relative Clauses)",
    tag: "Clauses",
    explanation:
      "Dùng who/which/that/whose để bổ nghĩa cho danh từ đứng trước. 'Who' dùng cho người, 'which' cho vật, 'that' có thể thay cho cả hai trong mệnh đề xác định, 'whose' chỉ sở hữu.",
    formula: "N + who/which/that/whose + clause",
    examples: [
      { en: "The employee who received the award works in marketing.", vi: "Nhân viên người nhận giải thưởng làm việc ở phòng marketing." },
      { en: "This is the product that customers requested most.", vi: "Đây là sản phẩm mà khách hàng yêu cầu nhiều nhất." },
    ],
    quiz: [
      {
        question: "The client ___ order was delayed has filed a complaint.",
        options: ["who", "which", "whose", "that"],
        answer: 2,
        explain: "'order' thuộc về 'client' (sở hữu) → dùng 'whose'.",
      },
      {
        question: "We need a printer ___ can handle large volumes.",
        options: ["who", "which", "whose", "whom"],
        answer: 1,
        explain: "'printer' là vật, không phải người → dùng 'which'.",
      },
    ],
  },
  {
    id: "g04",
    title: "Giới từ chỉ thời gian & nơi chốn",
    tag: "Prepositions",
    explanation:
      "Một trong những dạng câu hỏi phổ biến nhất ở Part 5. 'In' dùng cho tháng/năm/khoảng thời gian dài, 'on' cho ngày cụ thể, 'at' cho giờ/địa điểm cụ thể. 'By' nghĩa là trước hoặc đến hạn, 'until' nghĩa là duy trì đến thời điểm đó.",
    formula: "in + tháng/năm | on + ngày | at + giờ/địa điểm",
    examples: [
      { en: "The meeting will start at 10 a.m. on Monday.", vi: "Cuộc họp sẽ bắt đầu lúc 10 giờ sáng vào thứ Hai." },
      { en: "All reports must be submitted by Friday.", vi: "Tất cả báo cáo phải được nộp trước thứ Sáu." },
    ],
    quiz: [
      {
        question: "The store will remain open ___ 9 p.m. every day.",
        options: ["in", "on", "until", "by"],
        answer: 2,
        explain: "'until' diễn tả hành động kéo dài liên tục đến thời điểm nêu ra (mở cửa liên tục đến 9 giờ tối).",
      },
      {
        question: "Please submit the form ___ the end of this week.",
        options: ["by", "until", "in", "at"],
        answer: 0,
        explain: "'by' nghĩa là 'trước hoặc đến hạn' — phù hợp với deadline, không yêu cầu hành động liên tục.",
      },
    ],
  },
  {
    id: "g05",
    title: "So sánh hơn & so sánh nhất",
    tag: "Comparison",
    explanation:
      "Tính từ ngắn (1 âm tiết): thêm -er/-est. Tính từ dài (2+ âm tiết): more/most + adj. Một số tính từ bất quy tắc: good→better→best, bad→worse→worst.",
    formula: "adj-er/more + adj... than | the adj-est/the most + adj",
    examples: [
      { en: "This plan is more efficient than the previous one.", vi: "Kế hoạch này hiệu quả hơn kế hoạch trước." },
      { en: "She is the most experienced candidate among them.", vi: "Cô ấy là ứng viên giàu kinh nghiệm nhất trong số đó." },
    ],
    quiz: [
      {
        question: "Our new office is ___ than the old one.",
        options: ["spacious", "more spacious", "most spacious", "spaciousest"],
        answer: 1,
        explain: "'spacious' là tính từ dài (3 âm tiết) → dùng 'more spacious' khi so sánh hơn.",
      },
      {
        question: "This is ___ proposal we have received this year.",
        options: ["a good", "better", "the best", "well"],
        answer: 2,
        explain: "Có 'this year' (so sánh trong phạm vi rộng) → dùng so sánh nhất 'the best'.",
      },
    ],
  },
  {
    id: "g06",
    title: "Danh động từ & động từ nguyên mẫu (Gerund vs. Infinitive)",
    tag: "Verb Forms",
    explanation:
      "Một số động từ chỉ theo sau bởi V-ing (enjoy, suggest, consider, avoid), một số chỉ theo sau bởi to-V (decide, plan, agree, want). Đây là điểm ngữ pháp hay gây nhầm lẫn trong Part 5.",
    formula: "V + V-ing  hoặc  V + to-V (tùy động từ chính)",
    examples: [
      { en: "The team decided to postpone the launch.", vi: "Đội ngũ quyết định hoãn việc ra mắt." },
      { en: "We suggest scheduling the call for next week.", vi: "Chúng tôi đề xuất lên lịch cuộc gọi vào tuần tới." },
    ],
    quiz: [
      {
        question: "The manager avoided ___ a final decision too quickly.",
        options: ["to make", "making", "make", "made"],
        answer: 1,
        explain: "'avoid' luôn theo sau bởi V-ing → 'avoided making'.",
      },
      {
        question: "They agreed ___ the contract by the end of the month.",
        options: ["signing", "to sign", "sign", "signed"],
        answer: 1,
        explain: "'agree' theo sau bởi to-V → 'agreed to sign'.",
      },
    ],
  },
];
