/* ===================================================================
   VIEW: HOME (Dashboard tổng quan)
   =================================================================== */

const HomeView = (() => {
  function render() {
    const container = document.getElementById("view-home");
    container.innerHTML = `
      <div class="hero">
        <span class="view-eyebrow">Phòng luyện thi TOEIC</span>
        <h1 class="hero-title">Luyện đủ 4 kỹ năng nền tảng,<br/>chuẩn bị vững vàng cho kỳ thi.</h1>
        <p class="hero-desc">Sửa phát âm bằng giọng nói thật, ghi nhớ từ vựng theo chủ đề, nắm chắc ngữ pháp trọng tâm, và luyện đề theo đúng định dạng TOEIC.</p>
      </div>

      <div class="module-grid">
        ${moduleCard("pronunciation", "var(--color-accent)", iconMic(), "Phát âm", "Ghi âm giọng nói và nhận điểm chấm tự động theo từng từ.", "Bắt đầu luyện nói")}
        ${moduleCard("vocabulary", "var(--color-success)", iconCards(), "Từ vựng", `${VOCAB_DATA.length} từ theo ${VOCAB_TOPICS.length} chủ đề công sở thường gặp.`, "Mở flashcard")}
        ${moduleCard("grammar", "#A78BFA", iconBook(), "Ngữ pháp", `${GRAMMAR_LESSONS.length} chuyên đề trọng tâm kèm câu hỏi luyện tập.`, "Xem bài giảng")}
        ${moduleCard("practice", "#F4C95D", iconTarget(), "Bài tập", "Luyện đề mô phỏng Part 5 và Part 7 với lời giải chi tiết.", "Làm bài ngay")}
      </div>

      <span class="section-label">Tổng quan nội dung</span>
      <div class="stats-row">
        <div class="stat-card"><div class="stat-num">${VOCAB_DATA.length}</div><div class="stat-label">Từ vựng</div></div>
        <div class="stat-card"><div class="stat-num">${GRAMMAR_LESSONS.length}</div><div class="stat-label">Chuyên đề ngữ pháp</div></div>
        <div class="stat-card"><div class="stat-num">${PRONUNCIATION_DATA.length}</div><div class="stat-label">Bài luyện phát âm</div></div>
        <div class="stat-card"><div class="stat-num">${PRACTICE_SETS.reduce((sum, s) => sum + s.questions.length, 0)}</div><div class="stat-label">Câu hỏi luyện tập</div></div>
      </div>
    `;

    container.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => App.navigate(el.dataset.goto));
    });
  }

  function moduleCard(view, color, icon, title, desc, cta) {
    return `
      <button class="module-card" style="--module-color:${color}" data-goto="${view}">
        <div class="module-icon">${icon}</div>
        <div class="module-title">${title}</div>
        <div class="module-desc">${desc}</div>
        <div class="module-cta">${cta} →</div>
      </button>
    `;
  }

  function iconMic() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>`;
  }
  function iconCards() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="2"></rect><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"></path></svg>`;
  }
  function iconBook() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`;
  }
  function iconTarget() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`;
  }

  return { render };
})();
