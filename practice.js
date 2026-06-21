/* ===================================================================
   DỮ LIỆU BÀI TẬP TỔNG HỢP
   Mô phỏng các dạng câu hỏi TOEIC Part 5 (ngữ pháp/từ vựng trong câu)
   và Part 7 (đọc hiểu đoạn văn ngắn)
   =================================================================== */

const PRACTICE_SETS = [
  {
    id: "p5",
    title: "Part 5 — Hoàn thành câu",
    description: "Chọn từ/cụm từ thích hợp nhất để hoàn thành câu. Dạng bài kiểm tra từ vựng và ngữ pháp trong ngữ cảnh câu đơn.",
    type: "sentence",
    questions: [
      {
        text: "All staff members are required to ___ the new safety guidelines by next Monday.",
        options: ["review", "reviewing", "reviewed", "reviews"],
        answer: 0,
        explain: "Sau 'required to' cần động từ nguyên mẫu (to + V) → 'to review'.",
      },
      {
        text: "The marketing report was ___ detailed than we expected.",
        options: ["much", "many", "more", "most"],
        answer: 2,
        explain: "Cấu trúc so sánh hơn với tính từ dài 'detailed' cần 'more' + adj + than.",
      },
      {
        text: "Despite the heavy rain, the outdoor event ___ as scheduled.",
        options: ["proceeded", "proceeds", "proceeding", "to proceed"],
        answer: 0,
        explain: "Cần động từ chính chia ở thì quá khứ vì có ngữ cảnh sự kiện đã xảy ra → 'proceeded'.",
      },
      {
        text: "Employees who ___ the training program will receive a certificate.",
        options: ["complete", "completes", "completing", "completed"],
        answer: 0,
        explain: "Sau chủ ngữ số nhiều 'employees who' cần động từ chia số nhiều ở hiện tại đơn → 'complete'.",
      },
      {
        text: "The board members will meet ___ discuss the merger proposal.",
        options: ["for", "to", "so", "in order"],
        answer: 1,
        explain: "'to' + V diễn tả mục đích: gặp để (làm gì) → 'meet to discuss'.",
      },
      {
        text: "The new policy applies ___ all full-time employees.",
        options: ["to", "for", "with", "on"],
        answer: 0,
        explain: "Cụm cố định 'apply to someone/something' nghĩa là áp dụng cho ai/cái gì.",
      },
      {
        text: "The CEO ___ the annual report at the shareholders meeting next week.",
        options: ["presents", "will present", "presented", "presenting"],
        answer: 1,
        explain: "'next week' chỉ thời gian tương lai → dùng thì tương lai đơn 'will present'.",
      },
      {
        text: "It is essential ___ all documents are submitted before the deadline.",
        options: ["that", "what", "which", "where"],
        answer: 0,
        explain: "Cấu trúc 'It is essential that + S + V' diễn tả sự cần thiết.",
      },
    ],
  },
  {
    id: "p7a",
    title: "Part 7 — Đọc hiểu: Thông báo nội bộ",
    description: "Đọc đoạn thông báo và trả lời câu hỏi liên quan.",
    type: "reading",
    passage: {
      title: "Office Notice",
      body:
        "To: All Employees\nFrom: Facilities Department\nSubject: Office Renovation Schedule\n\nPlease be informed that the third floor will undergo renovation from July 7 to July 18. During this period, employees on the third floor will be temporarily relocated to the fourth floor. The cafeteria will remain open, but the main entrance will be closed; please use the side entrance on Park Street. We apologize for any inconvenience and appreciate your cooperation.",
    },
    questions: [
      {
        text: "What is the purpose of the notice?",
        options: [
          "To announce a new employee",
          "To inform staff about a renovation schedule",
          "To advertise a cafeteria menu change",
          "To request feedback on office design",
        ],
        answer: 1,
        explain: "Đoạn văn thông báo lịch sửa chữa tầng 3 từ ngày 7 đến 18 tháng 7.",
      },
      {
        text: "Where will third-floor employees work during the renovation?",
        options: ["At home", "On the fourth floor", "In the cafeteria", "At a different building"],
        answer: 1,
        explain: "Văn bản nêu rõ nhân viên sẽ được chuyển tạm lên tầng 4.",
      },
      {
        text: "Which entrance should employees use during this period?",
        options: ["The main entrance", "The cafeteria entrance", "The side entrance on Park Street", "The parking garage entrance"],
        answer: 2,
        explain: "Thông báo yêu cầu dùng cửa bên trên đường Park Street vì cửa chính đóng.",
      },
    ],
  },
  {
    id: "p7b",
    title: "Part 7 — Đọc hiểu: Email công việc",
    description: "Đọc email và trả lời câu hỏi liên quan.",
    type: "reading",
    passage: {
      title: "Email",
      body:
        "Subject: Update on Order #4521\n\nDear Ms. Tran,\n\nThank you for your recent order. Unfortunately, one item in your order is currently out of stock and will not be available until next month. We can either ship the remaining items now and send the missing item separately at no extra charge, or hold the entire shipment until all items are available. Please let us know your preference by replying to this email.\n\nBest regards,\nCustomer Service Team",
    },
    questions: [
      {
        text: "Why is the customer service team contacting Ms. Tran?",
        options: [
          "To confirm her payment was received",
          "To inform her that an item is out of stock",
          "To offer her a discount",
          "To cancel her order entirely",
        ],
        answer: 1,
        explain: "Email thông báo một sản phẩm trong đơn hàng hiện đang hết hàng.",
      },
      {
        text: "What does the company offer to do?",
        options: [
          "Refund the entire order",
          "Ship available items now and send the rest later for free",
          "Replace the item with a different product",
          "Cancel the missing item only",
        ],
        answer: 1,
        explain: "Công ty đề nghị giao các món có sẵn trước và gửi món thiếu sau, không tính thêm phí.",
      },
    ],
  },
];
