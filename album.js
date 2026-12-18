/* کد صفحه‌ی آلبوم. اینجا دست نزن؛ تنظیمات توی config.js هست. */
const $ = (id) => document.getElementById(id);
const fa = (n) => Number(n).toLocaleString("fa-IR", { useGrouping: false });

const items = CONFIG.album || [];
const stage = $("stage");
const prevBtn = $("prev");
const nextBtn = $("next");

if (CONFIG.backgroundImage) {
  $("bg").style.setProperty("--bg-img", `url("${CONFIG.backgroundImage}")`);
  document.body.classList.add("has-bg");
}

/* شماره‌ی صفحه از آدرس (مثلا album.html#3) */
let index = Math.min(Math.max((parseInt(location.hash.slice(1), 10) || 1) - 1, 0), Math.max(items.length - 1, 0));

function render() {
  stage.innerHTML = "";

  if (items.length === 0) {
    stage.innerHTML = '<p class="empty">هنوز چیزی توی آلبوم نذاشتی.</p>';
    prevBtn.disabled = nextBtn.disabled = true;
    $("pageInfo").textContent = "";
    return;
  }

  const item = items[index];
  const page = document.createElement("div");
  page.className = "page";

  const frame = document.createElement("div");
  frame.className = "frame";

  if (item.type === "video") {
    const v = document.createElement("video");
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.onerror = () => frame.classList.add("missing");
    v.src = item.src;
    frame.appendChild(v);
  } else {
    const img = document.createElement("img");
    img.alt = item.caption || "";
    img.onerror = () => frame.classList.add("missing");
    img.src = item.src;
    frame.appendChild(img);
  }
  page.appendChild(frame);

  if (item.caption) {
    const cap = document.createElement("p");
    cap.className = "caption";
    cap.textContent = item.caption;
    page.appendChild(cap);
  }

  stage.appendChild(page);

  $("pageInfo").textContent = `${fa(index + 1)} از ${fa(items.length)}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === items.length - 1;
  history.replaceState(null, "", `#${index + 1}`);
}

function go(step) {
  const n = index + step;
  if (n < 0 || n >= items.length) return;
  index = n;
  render();
}

prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

/* کیبورد: چون سایت راست‌به‌چپه، فلش چپ = صفحه بعد */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") go(1);
  if (e.key === "ArrowRight") go(-1);
});

/* کشیدن انگشت روی موبایل */
let touchX = null;
document.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) < 60) return;
  go(dx < 0 ? 1 : -1);
});

render();
