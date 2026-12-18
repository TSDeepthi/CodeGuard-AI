(() => {
  const STAGE_W = 1600;
  const STAGE_H = 900;
  const slides = [...document.querySelectorAll(".slide")];
  const frame = document.getElementById("frame");
  const stage = document.getElementById("stage");
  const viewport = document.querySelector(".viewport");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const dotsEl = document.getElementById("dots");
  const nowEl = document.getElementById("now");
  const totalEl = document.getElementById("total");
  const progress = document.getElementById("progress");
  const live = document.getElementById("live");
  const help = document.getElementById("help");
  const reveal = document.getElementById("reveal");

  let index = 0;

  totalEl.textContent = String(slides.length);

  slides.forEach((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${i + 1}: ${slide.dataset.title}`);
    dot.addEventListener("click", () => go(i));
    dotsEl.appendChild(dot);
  });

  function fit() {
    const rect = viewport.getBoundingClientRect();
    const style = getComputedStyle(viewport);
    const availW = rect.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availH = rect.height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const scale = Math.min(availW / STAGE_W, availH / STAGE_H);
    frame.style.width = `${STAGE_W * scale}px`;
    frame.style.height = `${STAGE_H * scale}px`;
    stage.style.transform = `scale(${scale})`;
  }

  function updateChrome() {
    nowEl.textContent = String(index + 1);
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
    progress.style.transform = `scaleX(${(index + 1) / slides.length})`;
    [...dotsEl.children].forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle("is-on", on);
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    document.title = index === 0 ? "CodeGuard AI" : `${slides[index].dataset.title} · CodeGuard AI`;
  }

  function announce() {
    live.textContent = `Slide ${index + 1} of ${slides.length}. ${slides[index].dataset.title}.`;
  }

  function go(nextIndex, options = {}) {
    if (nextIndex < 0 || nextIndex >= slides.length || nextIndex === index) return;
    const direction = nextIndex > index ? 1 : -1;
    const current = slides[index];
    const upcoming = slides[nextIndex];

    upcoming.classList.remove("is-current", "is-in", "is-leaving", "to-left", "to-right", "from-left");
    if (direction < 0) upcoming.classList.add("from-left");
    void upcoming.offsetWidth;
    upcoming.classList.add("is-current", "is-in");
    upcoming.setAttribute("aria-hidden", "false");

    current.classList.remove("is-current", "is-in");
    current.classList.add("is-leaving", direction > 0 ? "to-left" : "to-right");
    current.setAttribute("aria-hidden", "true");

    window.setTimeout(() => {
      current.classList.remove("is-leaving", "to-left", "to-right");
    }, 720);

    index = nextIndex;
    updateChrome();
    announce();
    if (options.history !== false) {
      history.pushState({ slide: index }, "", `#${index + 1}`);
    }
  }

  function next() {
    go(index + 1);
  }

  function prev() {
    go(index - 1);
  }

  function toggleChrome() {
    document.body.classList.toggle("chrome-hidden");
    const hidden = document.body.classList.contains("chrome-hidden");
    reveal.hidden = !hidden;
    if (hidden) reveal.focus();
    requestAnimationFrame(fit);
  }

  function toggleHelp(force) {
    const open = typeof force === "boolean" ? force : help.hidden;
    help.hidden = !open;
    if (open) document.getElementById("help-close").focus();
  }

  function toggleFullscreen() {
    const root = document.documentElement;
    if (!document.fullscreenElement) {
      if (root.requestFullscreen) root.requestFullscreen();
      else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  document.getElementById("fullscreen").addEventListener("click", toggleFullscreen);
  document.getElementById("hide-chrome").addEventListener("click", toggleChrome);
  reveal.addEventListener("click", toggleChrome);
  document.getElementById("help-open").addEventListener("click", () => toggleHelp(true));
  document.getElementById("help-close").addEventListener("click", () => toggleHelp(false));
  help.addEventListener("click", (event) => {
    if (event.target === help) toggleHelp(false);
  });

  document.addEventListener("fullscreenchange", () => {
    document.getElementById("fullscreen").setAttribute(
      "aria-pressed",
      document.fullscreenElement ? "true" : "false"
    );
  });

  window.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
    if (typing) return;

    if (event.key === "Escape") {
      if (!help.hidden) {
        toggleHelp(false);
        event.preventDefault();
      }
      return;
    }

    if (event.key === "?" || (event.key === "/" && event.shiftKey)) {
      toggleHelp();
      event.preventDefault();
      return;
    }

    if (!help.hidden) return;

    const onButton = target && target.tagName === "BUTTON";
    if ((event.key === " " || event.key === "Spacebar") && onButton) return;

    const actions = {
      ArrowRight: next,
      ArrowDown: next,
      PageDown: next,
      " ": next,
      Spacebar: next,
      ArrowLeft: prev,
      ArrowUp: prev,
      PageUp: prev,
      Home: () => go(0),
      End: () => go(slides.length - 1),
      h: toggleChrome,
      H: toggleChrome,
      f: toggleFullscreen,
      F: toggleFullscreen,
    };

    if (actions[event.key]) {
      event.preventDefault();
      actions[event.key]();
      return;
    }

    if (event.key === "0") {
      event.preventDefault();
      go(slides.length - 1);
      return;
    }

    if (/^[1-9]$/.test(event.key)) {
      const n = Number(event.key) - 1;
      if (n < slides.length) {
        event.preventDefault();
        go(n);
      }
    }
  });

  let pointerStart = null;
  frame.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  frame.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  });
  frame.addEventListener("pointercancel", () => {
    pointerStart = null;
  });

  window.addEventListener("popstate", () => {
    const hashed = Number(location.hash.replace("#", ""));
    if (hashed >= 1 && hashed <= slides.length) go(hashed - 1, { history: false });
  });

  window.addEventListener("resize", fit);
  if ("ResizeObserver" in window) {
    new ResizeObserver(fit).observe(viewport);
  }

  const hashed = Number(location.hash.replace("#", ""));
  if (hashed >= 1 && hashed <= slides.length) index = hashed - 1;

  slides.forEach((slide, i) => {
    const on = i === index;
    slide.classList.toggle("is-current", on);
    slide.classList.toggle("is-in", on);
    slide.setAttribute("aria-hidden", on ? "false" : "true");
  });

  fit();
  updateChrome();
  history.replaceState({ slide: index }, "", `#${index + 1}`);
  document.body.classList.add("is-ready");
  announce();
})();
