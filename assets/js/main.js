/* ==========================================================================
   가족 소식지형 모바일 청첩장 — main.js
   - 외부 라이브러리 없음
   - 주소 복사 버튼(클립보드 + 구형 브라우저 대체), 토스트 안내
   - 스크롤 등장 효과 (모션 최소화 설정 시 생략)
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 토스트 ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* ---------- 클립보드 복사 ---------- */
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  var copyButtons = document.querySelectorAll("[data-copy]");
  Array.prototype.forEach.call(copyButtons, function (button) {
    var labelEl = button.querySelector(".copy-btn__label");
    var originalLabel = labelEl ? labelEl.textContent : "";
    var resetTimer = null;

    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy") || "";
      if (!text) return;

      copyText(text).then(function (ok) {
        if (ok) {
          showToast("주소를 복사했어요");
          button.classList.add("is-copied");
          if (labelEl) labelEl.textContent = "복사됨";
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            button.classList.remove("is-copied");
            if (labelEl) labelEl.textContent = originalLabel;
          }, 2000);
        } else {
          showToast("주소를 직접 선택해 복사해 주세요");
        }
      });
    });
  });

  /* ---------- 스크롤 등장 효과 ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll("[data-reveal]");

  if (!reduceMotion && "IntersectionObserver" in window && targets.length) {
    var root = document.documentElement;
    root.classList.add("js-reveal");

    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add("is-hidden");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    Array.prototype.forEach.call(targets, function (el) {
      observer.observe(el);
    });

    /* 첫 화면에 이미 보이는 섹션은 바로 드러냄 */
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(targets, function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.remove("is-hidden");
          observer.unobserve(el);
        }
      });
    });
  }
})();
