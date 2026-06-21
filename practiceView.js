/* ===================================================================
   VIEW: PRACTICE (Bài tập tổng hợp dạng Part 5 / Part 7)
   =================================================================== */

const PracticeView = (() => {
  let activeSetId = null;
  let currentQ = 0;
  let userAnswers = []; // index theo câu hỏi, giá trị là option đã chọn hoặc null
  let isSubmitted = false;

  function render() {
    const container = document.getElementById("view-practice");
    if (activeSetId) {
      renderRunner(container);
    } else {
      renderSetList(container);
    }
  }

  function renderSetList(container) {
    container.innerHTML = `
      <div class="view-header">
        <span class="view-eyebrow">Bài tập tổng hợp</span>
        <h1 class="view-title">Luyện đề theo dạng câu hỏi thật</h1>
        <p class="view-desc">Chọn một bộ đề để bắt đầu. Mỗi bộ mô phỏng đúng định dạng câu hỏi trong bài thi TOEIC.</p>
      </div>
      <div class="practice-set-grid" id="practice-set-grid"></div>
    `;

    const grid = document.getElementById("practice-set-grid");
    grid.innerHTML = PRACTICE_SETS.map(
      (set) => `
      <button class="set-card" data-id="${set.id}">
        <span class="pill ${set.type === "reading" ? "pill-success" : "pill-accent"}" style="width:fit-content;">
          ${set.type === "reading" ? "Đọc hiểu" : "Ngữ pháp & từ vựng"}
        </span>
        <div class="set-card-title">${set.title}</div>
        <div class="set-card-desc">${set.description}</div>
        <div class="set-card-footer">
          <span class="set-card-count">${set.questions.length} câu hỏi</span>
          <span style="color:var(--color-accent); font-size:var(--fs-sm); font-weight:700;">Bắt đầu →</span>
        </div>
      </button>
    `
    ).join("");

    grid.querySelectorAll(".set-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSetId = btn.dataset.id;
        currentQ = 0;
        const set = PRACTICE_SETS.find((s) => s.id === activeSetId);
        userAnswers = new Array(set.questions.length).fill(null);
        isSubmitted = false;
        render();
      });
    });
  }

  function renderRunner(container) {
    const set = PRACTICE_SETS.find((s) => s.id === activeSetId);

    if (isSubmitted) {
      renderSummary(container, set);
      return;
    }

    const q = set.questions[currentQ];
    const selected = userAnswers[currentQ];
    const hasAnswered = selected !== null;

    container.innerHTML = `
      <div class="practice-runner">
        <div class="runner-topbar">
          <button class="back-link" id="back-to-sets">${iconArrowLeft()} Quay lại danh sách</button>
          <span class="pill pill-neutral">${currentQ + 1} / ${set.questions.length}</span>
        </div>

        <div class="progress-track"><div class="progress-fill" style="width:${((currentQ + 1) / set.questions.length) * 100}%"></div></div>

        ${set.passage ? `
          <div class="passage-box">
            <div class="passage-title">${set.passage.title}</div>
            ${set.passage.body}
          </div>
        ` : ""}

        <div class="runner-q-card">
          <div class="runner-q-meta"><span>${set.title}</span><span>Câu ${currentQ + 1}</span></div>
          <div class="runner-q-text">${q.text}</div>
          <div class="quiz-options">
            ${q.options
              .map((opt, i) => {
                let cls = "";
                if (hasAnswered) {
                  if (i === q.answer) cls = "is-correct";
                  else if (i === selected) cls = "is-wrong";
                  cls += " is-disabled";
                }
                return `
                <button class="quiz-option ${cls}" data-opt="${i}" ${hasAnswered ? "disabled" : ""}>
                  <span class="quiz-option-letter">${String.fromCharCode(65 + i)}</span>
                  <span>${opt}</span>
                </button>
              `;
              })
              .join("")}
          </div>
          ${hasAnswered ? `<div class="quiz-explain">${q.explain}</div>` : ""}
        </div>

        <div style="display:flex; justify-content:flex-end; gap: var(--space-3);">
          <button class="btn btn-primary" id="next-q-btn" ${!hasAnswered ? "disabled" : ""}>
            ${currentQ === set.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}
          </button>
        </div>
      </div>
    `;

    document.getElementById("back-to-sets").addEventListener("click", () => {
      activeSetId = null;
      render();
    });

    if (!hasAnswered) {
      container.querySelectorAll(".quiz-option:not(.is-disabled)").forEach((btn) => {
        btn.addEventListener("click", () => {
          userAnswers[currentQ] = parseInt(btn.dataset.opt, 10);
          render();
        });
      });
    }

    const nextBtn = document.getElementById("next-q-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentQ < set.questions.length - 1) {
          currentQ++;
        } else {
          isSubmitted = true;
        }
        render();
      });
    }
  }

  function renderSummary(container, set) {
    const correctCount = userAnswers.filter((a, i) => a === set.questions[i].answer).length;
    const total = set.questions.length;
    const percent = Math.round((correctCount / total) * 100);

    container.innerHTML = `
      <div class="practice-runner">
        <div class="runner-topbar">
          <button class="back-link" id="back-to-sets">${iconArrowLeft()} Quay lại danh sách</button>
        </div>
        <div class="card runner-summary">
          <span class="view-eyebrow">Hoàn thành</span>
          <div class="runner-summary-score">${correctCount}/${total}</div>
          <p class="view-desc">Bạn đã trả lời đúng ${percent}% câu hỏi trong "${set.title}".</p>
          <div style="display:flex; gap: var(--space-3); margin-top: var(--space-3);">
            <button class="btn btn-primary" id="retry-set">Làm lại bộ đề</button>
            <button class="btn btn-ghost" id="back-to-sets-2">Chọn bộ đề khác</button>
          </div>
        </div>
      </div>
    `;

    const goBack = () => { activeSetId = null; render(); };
    document.getElementById("back-to-sets").addEventListener("click", goBack);
    document.getElementById("back-to-sets-2").addEventListener("click", goBack);
    document.getElementById("retry-set").addEventListener("click", () => {
      currentQ = 0;
      userAnswers = new Array(set.questions.length).fill(null);
      isSubmitted = false;
      render();
    });
  }

  function iconArrowLeft() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>`;
  }

  return { render };
})();
