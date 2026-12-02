/* ============================================================
   Интерактивная презентация «Здоровый образ жизни. Что это?»
   Управление: клик по половинам, клавиши, свайпы, кнопки HUD.
   ============================================================ */

(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;
  let current = 0;

  const curNumEl = document.getElementById("curNum");
  const totalNumEl = document.getElementById("totalNum");
  const progressFill = document.getElementById("progressFill");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnFull = document.getElementById("btnFull");
  const navLeft = document.getElementById("navLeft");
  const navRight = document.getElementById("navRight");

  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Отрисовка ---------- */
  function render(index, direction = 1) {
    if (index < 0 || index >= total) return;

    slides.forEach((s, i) => {
      s.classList.remove("active", "exit-left");
      if (i === index) {
        s.classList.add("active");
      } else if (i === current && direction > 0) {
        s.classList.add("exit-left");
      }
    });

    current = index;

    curNumEl.textContent = pad(index + 1);
    totalNumEl.textContent = pad(total);

    const percent = total === 1 ? 100 : (index / (total - 1)) * 100;
    progressFill.style.width = percent + "%";

    btnPrev.disabled = index === 0;
    btnNext.disabled = index === total - 1;
  }

  function next() {
    if (current < total - 1) render(current + 1, 1);
  }
  function prev() {
    if (current > 0) render(current - 1, -1);
  }
  function first() { if (current !== 0) render(0, -1); }
  function last() { if (current !== total - 1) render(total - 1, 1); }

  /* ---------- Клик по половинам ---------- */
  navLeft.addEventListener("click", prev);
  navRight.addEventListener("click", next);

  /* ---------- Кнопки ---------- */
  btnPrev.addEventListener("click", (e) => { e.stopPropagation(); prev(); });
  btnNext.addEventListener("click", (e) => { e.stopPropagation(); next(); });

  /* ---------- Полноэкранный режим ---------- */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) el.msRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      else if (document.msExitFullscreen) document.msExitFullscreen();
    }
  }
  btnFull.addEventListener("click", (e) => { e.stopPropagation(); toggleFullscreen(); });

  /* ---------- Клавиатура ---------- */
  document.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowLeft": prev(); break;
      case "ArrowRight": next(); break;
      case " ":
      case "Spacebar":
        e.preventDefault();
        next();
        break;
      case "Home":
        e.preventDefault();
        first();
        break;
      case "End":
        e.preventDefault();
        last();
        break;
      case "f":
      case "F":
        e.preventDefault();
        toggleFullscreen();
        break;
      case "Escape":
        if (document.fullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen();
        }
        break;
      default:
        break;
    }
  });

  /* ---------- Свайпы ---------- */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;

  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchActive = true;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!touchActive) return;
    touchActive = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;

    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;

    if (dx < 0) next();
    else prev();
  }, { passive: true });

  /* ---------- Инициализация ---------- */
  totalNumEl.textContent = pad(total);
  render(0, 1);

  /* ---------- Служебная защита от «пустых» кликов по интерактиву ---------- */
  // Клики по кнопкам HUD уже остановлены; ссылок и видео в проекте нет,
  // но правило сохраняет поведение при добавлении интерактива.
  document.querySelectorAll("a, button, video, input, textarea, select")
    .forEach((el) => {
      el.addEventListener("click", (e) => e.stopPropagation());
    });

  // На случай изменения размера — прогресс-бар пересчитывается автоматически,
  // так как ширина задаётся в процентах.
})();