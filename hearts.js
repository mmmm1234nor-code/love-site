/* قلب‌های کوچکی که آروم از پایین صفحه بالا میان. اینجا دست نزن. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const box = document.createElement("div");
  box.className = "hearts";
  box.setAttribute("aria-hidden", "true");

  const COUNT = 18; // تعداد قلب‌ها؛ کمترش کنی آرومتر میشه
  for (let i = 0; i < COUNT; i++) {
    const h = document.createElement("span");
    h.textContent = "♥";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 12 + Math.random() * 26 + "px";
    h.style.animationDuration = 12 + Math.random() * 14 + "s";
    h.style.animationDelay = -Math.random() * 20 + "s";
    h.style.setProperty("--o", (0.25 + Math.random() * 0.4).toFixed(2));
    box.appendChild(h);
  }

  document.body.prepend(box);
})();
