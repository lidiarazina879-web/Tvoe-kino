(() => {
  const viewport = document.getElementById("hero-posters");

  if (!viewport) return;

  const originalSlides = [...viewport.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll("[data-dot]")];
  const prev = document.getElementById("hero-prev");
  const next = document.getElementById("hero-next");

  if (originalSlides.length < 2) return;

  const count = originalSlides.length;

  const track = document.createElement("div");
  track.className = "hero-posters-track";

  // Создаём копии карточек для бесконечного движения.
  const before = originalSlides.map((slide) => slide.cloneNode(true));

  const after = originalSlides.map((slide) => slide.cloneNode(true));

  [...before, ...originalSlides, ...after].forEach((slide) => {
    slide.classList.remove("side-left", "side-right", "active");

    slide.removeAttribute("data-slide");
    slide.setAttribute("aria-hidden", "true");
    slide.tabIndex = -1;

    track.appendChild(slide);
  });

  viewport.replaceChildren(track);
  viewport.classList.add("is-looping");

  let current = count;
  let timer = null;
  let isAnimating = false;

  const interval = 5000;
  const transitionMs = 760;

  // Подбираем ширину карточки так, чтобы три карточки помещались целиком.
  function fitCards() {
    const gap = parseFloat(getComputedStyle(viewport).getPropertyValue("--gap")) || 20;
    const w = viewport.clientWidth;
    const pad = 18; // запас под увеличенную центральную карточку
    let cw = (w - 2 * gap - 2 * pad) / 3;
    cw = Math.max(80, Math.min(cw, 300));
    viewport.style.setProperty("--cw", cw + "px");
  }

  function stepSize() {
    const slide = track.children[0];

    if (!slide) return 0;

    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap) || 0;

    return slide.getBoundingClientRect().width + gap;
  }

  function setTrackPosition(animate = true) {
    const slide = track.children[current];

    if (!slide) return;

    // Вычисляем положение выбранной карточки
    // относительно всей дорожки.
    const centerOffset = viewport.clientWidth / 2 - slide.offsetWidth / 2;

    const position = centerOffset - slide.offsetLeft;

    track.style.transition = animate
      ? `transform ${transitionMs}ms cubic-bezier(0.22, 0.61, 0.36, 1)`
      : "none";

    track.style.transform = `translate3d(${position}px, 0, 0)`;
  }

  function updateSlides() {
    [...track.children].forEach((slide, index) => {
      const relative = index - current;

      slide.classList.toggle("active", relative === 0);
      slide.classList.toggle("side-left", relative === -1);
      slide.classList.toggle("side-right", relative === 1);
      slide.classList.toggle("far-slide", Math.abs(relative) > 1);

      slide.setAttribute("aria-hidden", relative === 0 ? "false" : "true");

      slide.tabIndex = relative === 0 ? 0 : -1;

      if (Math.abs(relative) > 1) {
        slide.setAttribute("inert", "");
      } else {
        slide.removeAttribute("inert");
      }
    });

    const dotIndex = (((current - count) % count) + count) % count;

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === dotIndex);
    });
  }

  function show(nextIndex, animate = true) {
    if (isAnimating && animate) return;

    current = nextIndex;
    isAnimating = animate;

    updateSlides();
    setTrackPosition(animate);

    if (!animate) {
      isAnimating = false;
    }
  }

  track.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform") return;

    // Перемещаемся на центральный набор копий без скачка.
    if (current >= count * 2) {
      current -= count;
      show(current, false);
    } else if (current < count) {
      current += count;
      show(current, false);
    }

    isAnimating = false;
  });

  function move(direction) {
    if (isAnimating) return;

    show(current + direction);
    restart();
  }

  function stop() {
    clearTimeout(timer);
    timer = null;
  }

  function restart() {
    stop();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    timer = setTimeout(() => {
      move(1);
    }, interval);
  }

  prev?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      const currentDot = (((current - count) % count) + count) % count;

      let difference = index - currentDot;

      if (difference > count / 2) {
        difference -= count;
      }

      if (difference < -count / 2) {
        difference += count;
      }

      if (difference) {
        show(current + difference);
        restart();
      }
    });
  });

  viewport.addEventListener("mouseenter", stop);
  viewport.addEventListener("mouseleave", restart);
  viewport.addEventListener("focusin", stop);

  viewport.addEventListener("focusout", (event) => {
    if (!viewport.contains(event.relatedTarget)) {
      restart();
    }
  });

  window.addEventListener("resize", () => {
    fitCards();
    setTrackPosition(false);
  });

  fitCards();
  show(current, false);
  restart();
})();
