/* ===================================================================
   VIEW: GRAMMAR (Bài giảng + Quiz)
   =================================================================== */

const GrammarView = (() => {
  let openLessonId = null;
  // Lưu trạng thái đã trả lời cho mỗi câu quiz: { [lessonId]: { [qIndex]: selectedOptionIndex } }
  let answers = {};

  function render() {
    const container = document.getElementById("view-grammar");
    container.innerHTML = `
      <div class="view-header">
        <span class="view-eyebrow">Ngữ pháp TOEIC</span>
        <h1 class="view-title">Nắm chắc ngữ pháp trọng tâm</h1>
        <p class="view-desc">Mỗi bài học gồm giải thích ngắn gọn, ví dụ thực tế và câu hỏi luyện tập ngay bên dưới.</p>
      </div>
      <div class="grammar-list" id="grammar-list"></div>
    `;
    renderList();
  }

  function renderList() {
    const list = document.getElementById("grammar-list");
    list.innerHTML = GRAMMAR_LESSONS.map((lesson) => {
      const isOpen = lesson.id === openLessonId;
      return `
      <div class="lesson-card ${isOpen ? "is-open" : ""}" id="lesson-${lesson.id}">
        <button class="lesson-header" data-id="${lesson.id}" aria-expanded="${isOpen}">
          <div class="lesson-header-text">
            <span class="pill pill-neutral" style="width:fit-content;">${lesson.tag}</span>
            <span class="lesson-title">${lesson.title}</span>
          </div>
          <svg class="lesson-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg>
        </button>
        <div class="lesson-body">
          <div class="lesson-body-inner">
            <p class="lesson-explanation">${lesson.explanation}</p>
            <div class="formula-box">${lesson.formula}</div>
            <div>
              <span class="section-label">Ví dụ</span>
              <div class="example-list">
                ${lesson.examples
                  .map(
                    (ex) => `
                  <div class="example-item">
                    <div class="example-en">${ex.en}</div>
                    <div class="example-vi">${ex.vi}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
            <div>
              <span class="section-label">Luyện tập</span>
              <div class="lesson-quiz" id="quiz-${lesson.id}"></div>
            </div>
          </div>
        </div>
      </div>
      `;
    }).join("");

    list.querySelectorAll(".lesson-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        openLessonId = openLessonId === id ? null : id;
        renderList();
        if (openLessonId) renderQuiz(openLessonId);
      });
    });

    if (openLessonId) renderQuiz(openLessonId);
  }

  function renderQuiz(lessonId) {
    const lesson = GRAMMAR_LESSONS.find((l) => l.id === lessonId);
    const quizContainer = document.getElementById(`quiz-${lessonId}`);
    if (!quizContainer) return;

    if (!answers[lessonId]) answers[lessonId] = {};

    quizContainer.innerHTML = lesson.quiz
      .map((q, qIndex) => {
        const selected = answers[lessonId][qIndex];
        const hasAnswered = selected !== undefined;
        return `
        <div class="quiz-q-card">
          <div class="quiz-q-text">${qIndex + 1}. ${q.question}</div>
          <div class="quiz-options">
            ${q.options
              .map((opt, optIndex) => {
                let cls = "";
                if (hasAnswered) {
                  if (optIndex === q.answer) cls = "is-correct";
                  else if (optIndex === selected) cls = "is-wrong";
                  cls += " is-disabled";
                }
                return `
                <button class="quiz-option ${cls}" data-lesson="${lessonId}" data-q="${qIndex}" data-opt="${optIndex}" ${hasAnswered ? "disabled" : ""}>
                  <span class="quiz-option-letter">${String.fromCharCode(65 + optIndex)}</span>
                  <span>${opt}</span>
                </button>
              `;
              })
              .join("")}
          </div>
          ${hasAnswered ? `<div class="quiz-explain">${q.explain}</div>` : ""}
        </div>
      `;
      })
      .join("");

    quizContainer.querySelectorAll(".quiz-option:not(.is-disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { lesson: lId, q, opt } = btn.dataset;
        answers[lId][q] = parseInt(opt, 10);
        renderQuiz(lId);
      });
    });
  }

  return { render };
})();
