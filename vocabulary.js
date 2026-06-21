/* ===================================================================
   DỮ LIỆU TỪ VỰNG TOEIC
   Phân theo chủ đề thường gặp trong đề thi TOEIC
   Mỗi từ có: từ, phiên âm IPA, từ loại, nghĩa, câu ví dụ, chủ đề
   =================================================================== */

const VOCAB_DATA = [
  // ---- Chủ đề: Văn phòng & Nhân sự ----
  { id: "v01", word: "colleague", ipa: "/ˈkɒliːɡ/", pos: "n.", meaning: "đồng nghiệp", example: "She discussed the project with her colleague before the meeting.", topic: "Văn phòng" },
  { id: "v02", word: "supervisor", ipa: "/ˈsuːpəvaɪzə/", pos: "n.", meaning: "người giám sát, quản lý trực tiếp", example: "Please ask your supervisor to approve the request.", topic: "Văn phòng" },
  { id: "v03", word: "deadline", ipa: "/ˈdedlaɪn/", pos: "n.", meaning: "hạn chót", example: "The deadline for the report has been extended to Friday.", topic: "Văn phòng" },
  { id: "v04", word: "negotiate", ipa: "/nɪˈɡəʊʃieɪt/", pos: "v.", meaning: "đàm phán, thương lượng", example: "Both companies agreed to negotiate a new contract.", topic: "Văn phòng" },
  { id: "v05", word: "resign", ipa: "/rɪˈzaɪn/", pos: "v.", meaning: "từ chức", example: "He decided to resign from his position after ten years.", topic: "Văn phòng" },
  { id: "v06", word: "candidate", ipa: "/ˈkændɪdət/", pos: "n.", meaning: "ứng viên", example: "Only three candidates were selected for the final interview.", topic: "Văn phòng" },
  { id: "v07", word: "promotion", ipa: "/prəˈməʊʃn/", pos: "n.", meaning: "sự thăng chức", example: "She received a promotion after completing the project successfully.", topic: "Văn phòng" },
  { id: "v08", word: "qualification", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", pos: "n.", meaning: "bằng cấp, trình độ", example: "Applicants must have the necessary qualifications for the role.", topic: "Văn phòng" },

  // ---- Chủ đề: Tài chính & Kinh doanh ----
  { id: "v09", word: "revenue", ipa: "/ˈrevənjuː/", pos: "n.", meaning: "doanh thu", example: "The company's revenue increased by 15 percent this quarter.", topic: "Tài chính" },
  { id: "v10", word: "invoice", ipa: "/ˈɪnvɔɪs/", pos: "n.", meaning: "hóa đơn", example: "Please send the invoice to the accounting department.", topic: "Tài chính" },
  { id: "v11", word: "budget", ipa: "/ˈbʌdʒɪt/", pos: "n.", meaning: "ngân sách", example: "We need to stay within the budget for this campaign.", topic: "Tài chính" },
  { id: "v12", word: "merger", ipa: "/ˈmɜːdʒə/", pos: "n.", meaning: "sự sáp nhập", example: "The merger between the two firms was announced yesterday.", topic: "Tài chính" },
  { id: "v13", word: "shareholder", ipa: "/ˈʃeəhəʊldə/", pos: "n.", meaning: "cổ đông", example: "Shareholders will vote on the proposal next month.", topic: "Tài chính" },
  { id: "v14", word: "subsidiary", ipa: "/səbˈsɪdiəri/", pos: "n.", meaning: "công ty con", example: "The subsidiary operates independently from the parent company.", topic: "Tài chính" },

  // ---- Chủ đề: Du lịch & Khách sạn ----
  { id: "v15", word: "itinerary", ipa: "/aɪˈtɪnərəri/", pos: "n.", meaning: "lịch trình", example: "The travel agent prepared a detailed itinerary for the trip.", topic: "Du lịch" },
  { id: "v16", word: "accommodation", ipa: "/əˌkɒməˈdeɪʃn/", pos: "n.", meaning: "chỗ ở", example: "The hotel offers comfortable accommodation near the airport.", topic: "Du lịch" },
  { id: "v17", word: "reservation", ipa: "/ˌrezəˈveɪʃn/", pos: "n.", meaning: "việc đặt chỗ trước", example: "I'd like to make a reservation for two people tonight.", topic: "Du lịch" },
  { id: "v18", word: "boarding pass", ipa: "/ˈbɔːdɪŋ pɑːs/", pos: "n.", meaning: "thẻ lên máy bay", example: "Please have your boarding pass ready at the gate.", topic: "Du lịch" },
  { id: "v19", word: "amenities", ipa: "/əˈmiːnətiz/", pos: "n.", meaning: "tiện nghi", example: "The resort offers a wide range of amenities for guests.", topic: "Du lịch" },

  // ---- Chủ đề: Mua sắm & Quảng cáo ----
  { id: "v20", word: "merchandise", ipa: "/ˈmɜːtʃəndaɪz/", pos: "n.", meaning: "hàng hóa", example: "The store offers a discount on all merchandise this week.", topic: "Mua sắm" },
  { id: "v21", word: "warranty", ipa: "/ˈwɒrənti/", pos: "n.", meaning: "bảo hành", example: "This product comes with a two-year warranty.", topic: "Mua sắm" },
  { id: "v22", word: "refund", ipa: "/ˈriːfʌnd/", pos: "n./v.", meaning: "hoàn tiền", example: "Customers can request a refund within 30 days of purchase.", topic: "Mua sắm" },
  { id: "v23", word: "voucher", ipa: "/ˈvaʊtʃə/", pos: "n.", meaning: "phiếu mua hàng/giảm giá", example: "She used a voucher to get a discount on her order.", topic: "Mua sắm" },
  { id: "v24", word: "inventory", ipa: "/ˈɪnvəntri/", pos: "n.", meaning: "hàng tồn kho", example: "The manager checked the inventory before placing a new order.", topic: "Mua sắm" },

  // ---- Chủ đề: Hội nghị & Sự kiện ----
  { id: "v25", word: "keynote speaker", ipa: "/ˈkiːnəʊt ˈspiːkə/", pos: "n.", meaning: "diễn giả chính", example: "The keynote speaker will open the conference at 9 a.m.", topic: "Hội nghị" },
  { id: "v26", word: "attendee", ipa: "/əˌtenˈdiː/", pos: "n.", meaning: "người tham dự", example: "All attendees must register at the front desk.", topic: "Hội nghị" },
  { id: "v27", word: "venue", ipa: "/ˈvenjuː/", pos: "n.", meaning: "địa điểm tổ chức", example: "The venue for the seminar was changed at the last minute.", topic: "Hội nghị" },
  { id: "v28", word: "agenda", ipa: "/əˈdʒendə/", pos: "n.", meaning: "chương trình nghị sự", example: "Let's review the agenda before the meeting starts.", topic: "Hội nghị" },

  // ---- Chủ đề: Sản xuất & Hậu cần ----
  { id: "v29", word: "manufacture", ipa: "/ˌmænjuˈfæktʃə/", pos: "v.", meaning: "sản xuất", example: "The factory manufactures electronic components for export.", topic: "Sản xuất" },
  { id: "v30", word: "shipment", ipa: "/ˈʃɪpmənt/", pos: "n.", meaning: "lô hàng", example: "The shipment is expected to arrive by next Tuesday.", topic: "Sản xuất" },
  { id: "v31", word: "defective", ipa: "/dɪˈfektɪv/", pos: "adj.", meaning: "bị lỗi, khiếm khuyết", example: "Defective products will be replaced free of charge.", topic: "Sản xuất" },
  { id: "v32", word: "supplier", ipa: "/səˈplaɪə/", pos: "n.", meaning: "nhà cung cấp", example: "We need to find a reliable supplier for raw materials.", topic: "Sản xuất" },
];

const VOCAB_TOPICS = [...new Set(VOCAB_DATA.map(w => w.topic))];
