/* کد صفحه‌ی اصلی. اینجا دست نزن؛ تنظیمات توی config.js هست. */
const $ = (id) => document.getElementById(id);
const fa = (n) => Number(n).toLocaleString("fa-IR", { useGrouping: false });
const faBig = (n) => Number(n).toLocaleString("fa-IR");

/* اسم‌ها */
$("name1").textContent = CONFIG.name1;
$("name2").textContent = CONFIG.name2;
document.title = `${CONFIG.name1} و ${CONFIG.name2}`;

/* پس‌زمینه‌ی دلخواه (اختیاری) */
if (CONFIG.backgroundImage) {
  $("bg").style.setProperty("--bg-img", `url("${CONFIG.backgroundImage}")`);
  document.body.classList.add("has-bg");
}

/* شمارنده */
const start = new Date(CONFIG.startDate).getTime();

function tick() {
  const totalSeconds = Math.floor(Math.max(0, Date.now() - start) / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);

  $("cDays").textContent = faBig(Math.floor(totalSeconds / 86400));
  $("cHours").textContent = fa(Math.floor(totalSeconds / 3600) % 24);
  $("cMinutes").textContent = fa(totalMinutes % 60);
  $("cSeconds").textContent = fa(totalSeconds % 60);

  $("totals").textContent =
    `یعنی ${faBig(totalMinutes)} دقیقه و ${faBig(totalSeconds)} ثانیه کنار هم بودیم`;
}
tick();
setInterval(tick, 1000);

/* عکس: اگه فایل پیدا نشد، قاب خالی نشون میده */
function setPhoto(imgEl, boxEl, src) {
  if (!src) { boxEl.classList.add("missing"); return; }
  imgEl.onerror = () => boxEl.classList.add("missing");
  imgEl.src = src;
}

/* روزی که آشنا شدیم */
$("meetDay").textContent = CONFIG.firstMeetDay;
$("meetStory").textContent = CONFIG.firstMeetStory;
setPhoto($("meetPhoto"), $("meetPhotoBox"), CONFIG.firstMeetPhoto);

/* اولین جایی که رفتیم */
$("placeName").textContent = CONFIG.firstPlace;
$("placeStory").textContent = CONFIG.firstPlaceStory;
setPhoto($("placePhoto"), $("placePhotoBox"), CONFIG.firstPlacePhoto);
