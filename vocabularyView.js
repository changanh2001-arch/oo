/* ===================================================================
   VIEW: VOCABULARY (Flashcard)
   =================================================================== */

const VocabularyView = (() => {
  let activeTopic = "Tất cả";
  let currentIndex = 0;
  let isFlipped = false;

  function getFilteredWords() {
    if (activeTopic === "Tất cả") return VOCAB_DATA;
    return VOCAB_DATA.filter((w) => w.topic === activeTopic);
  }

  function render() {
    const container = document.getElementById("view-vocabulary");
    container.innerHTML = `
      <div class="view-header">
        <span class="view-eyebrow">Từ vựng TOEIC</span>
        <h1 class="view-title">Học từ vựng theo chủ đề</h1>
        <p class="view-desc">Lật thẻ để kiểm tra nghĩa, dùng phím mũi tên hoặc nút điều hướng để chuyển thẻ tiếp theo.</p>
      </div>

      <div class="vocab-toolbar" id="vocab-toolbar"></div>

      <div class="vocab-stage">
        <div class="flashcard-counter" id="flashcard-counter"></div>
        <div class="flashcard-scene">
          <div class="flashcard" id="flashcard" tabindex="0" role="button" aria-label="Nhấn để lật thẻ"></div>
        </div>
        <div class="flashcard-controls">
          <button class="flashcard-nav-btn" id="prev-card" aria-label="Thẻ trước">${iconChevron("left")}</button>
          <button class="btn btn-primary" id="flip-card">Lật thẻ</button>
          <button class="flashcard-nav-btn" id="next-card" aria-label="Thẻ sau">${iconChevron("right")}</button>
        </div>
      </div>

      <span class="section-label" style="margin-top: var(--space-7);">Toàn bộ danh sách</span>
      <div class="vocab-grid" id="vocab-grid"></div>
    `;

    renderToolbar();
    renderCard();
    renderGrid();

    document.getElementById("flip-card").addEventListener("click", flipCard);
    document.getElementById("flashcard").addEventListener("click", flipCard);
    document.getElementById("flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
    });
    document.getElementById("prev-card").addEventListener("click", () => navigate(-1));
    document.getElementById("next-card").addEventListener("click", () => navigate(1));
  }

  function renderToolbar() {
    const toolbar = document.getElementById("vocab-toolbar");
    const topics = ["Tất cả", ...VOCAB_TOPICS];
    toolbar.innerHTML = topics
      .map(
        (t) =>
          `<button class="topic-chip ${t === activeTopic ? "is-active" : ""}" data-topic="${t}">${t}</button>`
      )
      .join("");

    toolbar.querySelectorAll(".topic-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.topic;
        currentIndex = 0;
        isFlipped = false;
        renderToolbar();
        renderCard();
        renderGrid();
      });
    });
  }

  function flipCard() {
    isFlipped = !isFlipped;
    document.getElementById("flashcard").classList.toggle("is-flipped", isFlipped);
  }

  function navigate(dir) {
    const words = getFilteredWords();
    currentIndex = (currentIndex + dir + words.length) % words.length;
    isFlipped = false;
    renderCard();
  }

  function renderCard() {
    const words = getFilteredWords();
    const word = words[currentIndex] || words[0];
    document.getElementById("flashcard-counter").textContent = `${currentIndex + 1} / ${words.length}`;

    const card = document.getElementById("flashcard");
    card.classList.remove("is-flipped");
    card.innerHTML = `
      <div class="flashcard-face flashcard-front">
        <span class="pill pill-accent flashcard-topic-tag">${word.topic}</span>
        <div class="flashcard-word">${word.word}</div>
        <div class="flashcard-ipa">${word.ipa}</div>
        <div class="flashcard-pos">${word.pos}</div>
        <span class="flashcard-hint">Nhấn để xem nghĩa</span>
      </div>
      <div class="flashcard-face flashcard-back">
        <div class="flashcard-meaning">${word.meaning}</div>
        <div class="flashcard-example">"${word.example}"</div>
      </div>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById("vocab-grid");
    grid.innerHTML = getFilteredWords()
      .map(
        (w) => `
        <div class="vocab-grid-item">
          <div class="vocab-grid-word">${w.word}</div>
          <div class="vocab-grid-ipa">${w.ipa}</div>
          <div class="vocab-grid-meaning">${w.meaning}</div>
        </div>
      `
      )
      .join("");
  }

  function iconChevron(dir) {
    const d = dir === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6";
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
  }

  return { render };
})();
