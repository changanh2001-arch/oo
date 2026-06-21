/* ===================================================================
   VIEW: PRONUNCIATION (Luyện & Sửa Phát Âm)
   =================================================================== */

const PronunciationView = (() => {
  let currentItem = PRONUNCIATION_DATA[0];
  let scorer = new PronunciationScorer();
  let lastResult = null;

  function render() {
    const container = document.getElementById("view-pronunciation");
    container.innerHTML = `
      <div class="view-header">
        <span class="view-eyebrow">Luyện & sửa phát âm</span>
        <h1 class="view-title">Nói đúng, nói tự nhiên</h1>
        <p class="view-desc">Ghi âm giọng nói của bạn, hệ thống sẽ nhận diện và so sánh với câu mẫu để chấm điểm độ chính xác.</p>
      </div>

      ${!scorer.isSupported ? `
        <div class="browser-warning" style="margin-bottom: var(--space-5);">
          ${iconWarning()}
          <div>
            <strong>Trình duyệt chưa hỗ trợ nhận diện giọng nói.</strong><br/>
            Hãy dùng Chrome hoặc Edge trên máy tính để sử dụng tính năng ghi âm và chấm điểm. Bạn vẫn có thể xem IPA và mẹo phát âm bên dưới.
          </div>
        </div>
      ` : ""}

      <div class="pron-layout">
        <nav class="pron-list" id="pron-list" aria-label="Danh sách từ và câu luyện tập"></nav>
        <div class="card pron-practice-card" id="pron-practice-panel"></div>
      </div>
    `;

    renderList();
    renderPracticePanel();
  }

  function renderList() {
    const list = document.getElementById("pron-list");
    list.innerHTML = PRONUNCIATION_DATA.map(
      (item) => `
      <button class="pron-list-item ${item.id === currentItem.id ? "is-active" : ""}" data-id="${item.id}">
        <div class="pron-list-item-text">${item.text}</div>
        <div class="pron-list-item-level">${item.level} · ${item.focus}</div>
      </button>
    `
    ).join("");

    list.querySelectorAll(".pron-list-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentItem = PRONUNCIATION_DATA.find((i) => i.id === btn.dataset.id);
        lastResult = null;
        renderList();
        renderPracticePanel();
      });
    });
  }

  function renderPracticePanel() {
    const panel = document.getElementById("pron-practice-panel");
    panel.innerHTML = `
      <div class="pron-target">
        <div class="pron-target-text">${currentItem.text}</div>
        <div class="pron-target-ipa">${currentItem.ipa}</div>
        <p class="pron-target-tip">💡 ${currentItem.tip}</p>
      </div>

      <div class="pron-record-zone">
        <div class="waveform" id="waveform">
          ${Array.from({ length: 24 }).map(() => `<div class="waveform-bar"></div>`).join("")}
        </div>
        <button class="record-btn" id="record-btn" aria-label="Bắt đầu ghi âm" ${!scorer.isSupported ? "disabled" : ""}>
          ${iconMic()}
        </button>
        <p class="record-status" id="record-status">Nhấn để bắt đầu ghi âm</p>
      </div>

      <div id="pron-result-zone"></div>
    `;

    if (lastResult) renderResult();

    const recordBtn = document.getElementById("record-btn");
    if (recordBtn && scorer.isSupported) {
      recordBtn.addEventListener("click", handleRecordClick);
    }
  }

  function handleRecordClick() {
    const recordBtn = document.getElementById("record-btn");
    const waveform = document.getElementById("waveform");
    const status = document.getElementById("record-status");

    if (scorer.isListening) {
      scorer.stop();
      return;
    }

    recordBtn.classList.add("is-recording");
    waveform.classList.add("is-recording");
    status.textContent = "Đang nghe... hãy nói rõ ràng";
    document.getElementById("pron-result-zone").innerHTML = "";

    scorer.start(
      (transcript) => {
        lastResult = PronunciationScorer.score(currentItem.text, transcript);
        status.textContent = "Đã ghi nhận!";
      },
      (error) => {
        if (error === "not-supported") {
          status.textContent = "Trình duyệt không hỗ trợ ghi âm.";
        } else if (error === "no-speech") {
          status.textContent = "Không nghe thấy giọng nói, hãy thử lại.";
        } else if (error === "not-allowed") {
          status.textContent = "Vui lòng cho phép truy cập micro.";
        } else {
          status.textContent = "Có lỗi xảy ra, hãy thử lại.";
        }
      },
      () => {
        recordBtn.classList.remove("is-recording");
        waveform.classList.remove("is-recording");
        if (lastResult) renderResult();
      }
    );
  }

  function renderResult() {
    const zone = document.getElementById("pron-result-zone");
    const r = lastResult;
    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (r.score / 100) * circumference;
    const colorVar = `var(--color-${r.verdictColor})`;

    zone.innerHTML = `
      <div class="pron-result">
        <div class="score-row">
          <div class="score-ring">
            <svg width="96" height="96" viewBox="0 0 96 96">
              <circle class="score-ring-bg" cx="48" cy="48" r="40"></circle>
              <circle class="score-ring-fill" cx="48" cy="48" r="40"
                stroke="${colorVar}"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"></circle>
            </svg>
            <div class="score-ring-num">${r.score}</div>
          </div>
          <div class="score-details">
            <div class="score-verdict" style="color:${colorVar}">${r.verdict}</div>
            <div class="score-transcript">Bạn đã nói: "${r.spokenText}"</div>
          </div>
        </div>
        <div class="word-chips">
          ${r.wordDetails
            .map(
              (w) =>
                `<span class="word-chip ${w.matched ? "is-matched" : "is-unmatched"}">${w.matched ? "✓" : "✕"} ${w.word}</span>`
            )
            .join("")}
        </div>
        <div class="pron-actions">
          <button class="btn btn-primary" id="retry-btn">${iconMic(16)} Thử lại</button>
          <button class="btn btn-ghost" id="next-btn">Câu tiếp theo →</button>
        </div>
      </div>
    `;

    document.getElementById("retry-btn").addEventListener("click", () => {
      lastResult = null;
      renderPracticePanel();
      handleRecordClick();
    });
    document.getElementById("next-btn").addEventListener("click", () => {
      const idx = PRONUNCIATION_DATA.findIndex((i) => i.id === currentItem.id);
      currentItem = PRONUNCIATION_DATA[(idx + 1) % PRONUNCIATION_DATA.length];
      lastResult = null;
      renderList();
      renderPracticePanel();
    });
  }

  function iconMic(size = 28) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`;
  }
  function iconWarning() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
  }

  return { render };
})();
