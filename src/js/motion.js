/** motion.js — progresso de scroll, header, parallax leve, contadores e digitação */
document.addEventListener("DOMContentLoaded", () => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bar = Object.assign(document.createElement("div"), { className: "scroll-progress" });
  document.body.appendChild(bar);
  const header = document.querySelector(".site-header");
  const layers = [...document.querySelectorAll("[data-speed]")];
  let ticking = false;

  const update = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header && header.classList.toggle("is-scrolled", y > 20);
    if (!calm) layers.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const center = r.top + r.height / 2 - innerHeight / 2;
      el.style.transform = `translate3d(0,${(-center * parseFloat(el.dataset.speed)).toFixed(1)}px,0)`;
    });
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();

  // delays escalonados nos cards
  document.querySelectorAll(".cards .reveal, .stats .reveal").forEach((el, i) => el.style.setProperty("--d", `${(i % 3) * 0.12}s`));

  // contadores
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (calm) return (el.textContent = end + "+");
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + "+";
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
  });

  // texto digitado
  const typed = document.querySelector("[data-typed]");
  if (typed) {
    const words = typed.dataset.typed.split("|");
    if (calm) return (typed.textContent = words[0]);
    let w = 0, c = 0, del = false;
    const loop = () => {
      const word = words[w];
      typed.textContent = word.slice(0, c);
      c += del ? -1 : 1;
      let wait = del ? 40 : 90;
      if (!del && c > word.length) { del = true; wait = 1400; }
      else if (del && c < 0) { del = false; w = (w + 1) % words.length; c = 0; wait = 300; }
      setTimeout(loop, wait);
    };
    loop();
  }
});

// V2: brilho nos cards, tilt 3D na foto e luz que acompanha o mouse
document.addEventListener("DOMContentLoaded", () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".card,.stat").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
  addEventListener("pointermove", (e) => {
    document.body.style.setProperty("--cx", `${e.clientX}px`);
    document.body.style.setProperty("--cy", `${e.clientY}px`);
  }, { passive: true });
  const img = document.querySelector(".portrait .img");
  const box = document.querySelector(".portrait");
  if (img && box) {
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      img.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
      img.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 12}deg`);
    });
    box.addEventListener("pointerleave", () => { img.style.setProperty("--rx", "0deg"); img.style.setProperty("--ry", "0deg"); });
  }
});
