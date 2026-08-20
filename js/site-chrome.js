/* ==========================================================================
   BYVO — SITE CHROME
   헤더/푸터 공통 컴포넌트의 동작. 13개 페이지가 모두 이 파일을 씁니다.
   테마 키와 data-theme 속성은 기존 js/theme.js 와 동일한 규약입니다.
   ========================================================================== */
(function () {
  var KEY = "byvo_theme_preference";

  function current() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {
      /* 프라이빗 모드 등 저장 불가 — 표시에는 영향 없음 */
    }
    var label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
    document.querySelectorAll(".site-theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(theme === "light"));
      btn.setAttribute("aria-label", label);
    });
    document.querySelectorAll("img[data-dark][data-light]").forEach(function (img) {
      img.src = img.dataset[theme];
    });
  }

  // head 의 초기화 스크립트가 이미 정한 값을 그대로 반영합니다.
  apply(current());

  // 위임 방식이라 헤더가 언제 삽입되든 동작합니다.
  document.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest(".site-theme-toggle");
    if (!btn) return;
    apply(current() === "light" ? "dark" : "light");
  });
})();
