const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Атты тамгама-тамга чыгаруу */
let n = 0;
document.querySelectorAll(".ln").forEach((line) => {
  [...line.dataset.t].forEach((c) => {
    const s = document.createElement("span");
    s.className = "ch" + (c === "." ? " dot" : "");
    s.style.setProperty("--i", n++);
    s.textContent = c;
    line.appendChild(s);
  });
});

/* 2. Терилип жаткан сап */
const phrases = ["Информатика студенти", "Аман калуу оюнун жасап жатам", "Кол менен иштерди автоматташтырам", "Веб-сайттарды нөлдөн курам"];
const typing = document.getElementById("typing");
let p = 0, i = 0, del = false;
(function type() {
  const cur = phrases[p];
  i += del ? -1 : 1;
  typing.textContent = cur.slice(0, i);
  let d = del ? 25 : 60;
  if (!del && i === cur.length) { del = true; d = 1800; }
  else if (del && i === 0) { del = false; p = (p + 1) % phrases.length; d = 400; }
  setTimeout(type, d);
})();

/* 3. Чычкан: жарык жана координаттар */
const glow = document.getElementById("glow"), hud = document.getElementById("hud");
const pad = (v) => String(Math.round(v)).padStart(3, "0");
const mouse = { x: -999, y: -999 };
addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  hud.innerHTML = `x: ${pad(e.clientX)} &nbsp; y: ${pad(e.clientY)}`;
});

/* 4. Түйүндөр тору (канвас) */
const cv = document.getElementById("net"), cx = cv.getContext("2d");
let W, H, nodes = [];
function fit() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(90, Math.floor((W * H) / 14000));
  nodes = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45 }));
}
function frame() {
  cx.clearRect(0, 0, W, H);
  const r = cv.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
  for (const a of nodes) {
    if (!reduce) { a.x += a.vx; a.y += a.vy; }
    if (a.x < 0 || a.x > W) a.vx *= -1;
    if (a.y < 0 || a.y > H) a.vy *= -1;
    const dm = Math.hypot(a.x - mx, a.y - my);
    cx.beginPath(); cx.arc(a.x, a.y, dm < 170 ? 2.8 : 1.6, 0, 6.3);
    cx.fillStyle = dm < 170 ? "#7CFFB2" : "rgba(125,138,153,.7)"; cx.fill();
    if (dm < 190) { cx.strokeStyle = `rgba(124,255,178,${(1 - dm / 190) * .7})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mx, my); cx.stroke(); }
    for (const b of nodes) {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { cx.strokeStyle = `rgba(125,138,153,${(1 - d / 130) * .35})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    }
  }
  requestAnimationFrame(frame);
}
fit(); addEventListener("resize", fit); frame();

/* 5. Көрүнгөндө чыгуу жана сандар */
const io = new IntersectionObserver((es) => es.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll("[data-n]").forEach((b) => {
    const to = +b.dataset.n; let v = 0;
    const t = setInterval(() => { b.textContent = ++v; if (v >= to) clearInterval(t); }, 260);
  });
  io.unobserve(en.target);
}), { threshold: 0.2 });
document.querySelectorAll(".rv").forEach((el, k) => { el.style.transitionDelay = (k % 3) * 0.08 + "s"; io.observe(el); });

/* 6. Көчүрүү баскычтары */
const toast = document.getElementById("toast");
document.querySelectorAll(".copy").forEach((b) => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = "Көчүрүлдү ✓"; }
  catch { toast.textContent = b.dataset.copy; }
  toast.classList.add("on"); setTimeout(() => toast.classList.remove("on"), 1800);
}));

/* 7. Скролл сызыгы */
const bar = document.getElementById("progress");
addEventListener("scroll", () => { bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 + "%"; }, { passive: true });
