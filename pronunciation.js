/* ===================================================================
   DỮ LIỆU LUYỆN PHÁT ÂM
   Các từ/câu thường xuất hiện trong TOEIC Speaking & giao tiếp công sở,
   tập trung vào các âm người Việt hay phát âm sai (th, r/l, đuôi -s/-ed...)
   =================================================================== */

const PRONUNCIATION_DATA = [
  {
    id: "pr01",
    level: "Từ đơn",
    text: "schedule",
    ipa: "/ˈʃedjuːl/",
    tip: "Âm 'sch' đọc là /ʃ/ (giống 'sh'), không phải /sk/. Nhấn trọng âm vào 'sche'.",
    focus: "Phụ âm đầu",
  },
  {
    id: "pr02",
    level: "Từ đơn",
    text: "available",
    ipa: "/əˈveɪləbl/",
    tip: "Trọng âm rơi vào âm tiết thứ 2 'vai'. Âm cuối 'le' đọc nhẹ, gần như /l/.",
    focus: "Trọng âm",
  },
  {
    id: "pr03",
    level: "Từ đơn",
    text: "thorough",
    ipa: "/ˈθʌrə/",
    tip: "Âm 'th' là âm /θ/ — đặt lưỡi giữa hai hàm răng, đẩy hơi ra, không phát thành /t/ hay /s/ như người Việt hay nhầm.",
    focus: "Âm th",
  },
  {
    id: "pr04",
    level: "Từ đơn",
    text: "reliable",
    ipa: "/rɪˈlaɪəbl/",
    tip: "Phân biệt rõ /r/ và /l/: /r/ cong lưỡi không chạm vòm miệng, /l/ đầu lưỡi chạm răng cửa trên.",
    focus: "Âm r/l",
  },
  {
    id: "pr05",
    level: "Cụm từ",
    text: "as soon as possible",
    ipa: "/əz suːn əz ˈpɒsəbl/",
    tip: "Nối âm 'as' và 'soon': /əz suːn/ đọc liền mạch, không tách rời từng từ.",
    focus: "Nối âm",
  },
  {
    id: "pr06",
    level: "Cụm từ",
    text: "thirty-three thousand",
    ipa: "/ˈθɜːti θriː ˈθaʊznd/",
    tip: "Ba âm /θ/ liên tiếp — luyện chậm từng từ trước khi ghép lại, giữ lưỡi đúng vị trí.",
    focus: "Âm th lặp lại",
  },
  {
    id: "pr07",
    level: "Cụm từ",
    text: "she sells seashells",
    ipa: "/ʃiː selz ˈsiːʃelz/",
    tip: "Phân biệt /ʃ/ (sh) và /s/: 'sh' tròn môi, 's' không tròn môi. Đây là câu luyện phổ biến cho âm xát.",
    focus: "Âm s/sh",
  },
  {
    id: "pr08",
    level: "Câu",
    text: "The meeting has been rescheduled to next Thursday.",
    ipa: "/ðə ˈmiːtɪŋ həz biːn ˌriːˈʃedjuːld tə nekst ˈθɜːzdeɪ/",
    tip: "Chú ý đuôi '-ed' trong 'rescheduled' đọc là /d/ vì âm trước nó ('schedule' kết thúc bằng nguyên âm). 'Thursday' bắt đầu bằng /θ/.",
    focus: "Đuôi -ed & âm th",
  },
  {
    id: "pr09",
    level: "Câu",
    text: "We appreciate your prompt response to this request.",
    ipa: "/wiː əˈpriːʃieɪt jɔːr prɒmpt rɪˈspɒns tə ðɪs rɪˈkwest/",
    tip: "'appreciate' trọng âm rơi vào âm tiết thứ 2. Nối liền 'your prompt' không ngắt quãng.",
    focus: "Trọng âm câu",
  },
  {
    id: "pr10",
    level: "Câu",
    text: "Please make sure all reports are submitted by Friday.",
    ipa: "/pliːz meɪk ʃʊər ɔːl rɪˈpɔːts ɑːr səbˈmɪtɪd baɪ ˈfraɪdeɪ/",
    tip: "Đuôi 's' trong 'reports' đọc là /s/ (vì 't' là âm vô thanh). Đuôi '-ed' trong 'submitted' đọc /ɪd/ vì 't' đứng trước.",
    focus: "Đuôi -s & -ed",
  },
];
