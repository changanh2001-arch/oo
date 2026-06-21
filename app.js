/* ===================================================================
   APP CONTROLLER
   Quản lý điều hướng giữa các view (Home, Pronunciation, Vocabulary,
   Grammar, Practice). Mỗi view tự render nội dung của nó khi được gọi.
   =================================================================== */

const App = (() => {
  const VIEWS = ["home", "pronunciation", "vocabulary", "grammar", "practice"];
  let currentView = "home";

  // Đếm số ngày học liên tiếp — lưu trong bộ nhớ phiên (không dùng localStorage
  // theo đúng yêu cầu môi trường), khởi tạo ngẫu nhiên hợp lý để minh họa UI.
  const streakDays = 1;

  function init() {
    renderShell();
    HomeView.render();
    PronunciationView.render();
    VocabularyView.render();
    GrammarView.render();
    PracticeView.render();
    navigate("home");

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && currentView === "practice") {
        // Không can thiệp; để PracticeView tự xử lý back nội bộ
      }
    });
  }

  function renderShell() {
    document.getElementById("app").innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand">
            <div class="brand-mark">T</div>
            <div>
              <div class="brand-name">TOEIC Studio</div>
              <div class="brand-sub">PHÒNG LUYỆN THI</div>
            </div>
          </div>

          <nav class="nav-list" aria-label="Điều hướng chính">
            ${navItem("home", iconHome(), "Trang chủ")}
            ${navItem("pronunciation", iconMic(), "Phát âm")}
            ${navItem("vocabulary", iconCards(), "Từ vựng")}
            ${navItem("grammar", iconBook(), "Ngữ pháp")}
            ${navItem("practice", iconTarget(), "Bài tập")}
          </nav>

          <div class="sidebar-footer">
            <div class="streak-row">
              <span class="streak-num">${streakDays}</span>
              <span class="streak-label">ngày học liên tiếp 🔥</span>
            </div>
          </div>
        </aside>

        <main class="main">
          <div class="view" id="view-home"></div>
          <div class="view" id="view-pronunciation"></div>
          <div class="view" id="view-vocabulary"></div>
          <div class="view" id="view-grammar"></div>
          <div class="view" id="view-practice"></div>
        </main>
      </div>
    `;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });
  }

  function navItem(view, icon, label) {
    return `
      <button class="nav-item" data-view="${view}">
        ${icon}
        <span>${label}</span>
      </button>
    `;
  }

  function navigate(view) {
    if (!VIEWS.includes(view)) return;
    currentView = view;

    document.querySelectorAll(".view").forEach((el) => el.classList.remove("is-active"));
    document.getElementById(`view-${view}`).classList.add("is-active");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === view);
    });

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function iconHome() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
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

  return { init, navigate };
})();

document.addEventListener("DOMContentLoaded", App.init);
