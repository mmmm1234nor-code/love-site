/* =====================================================
   ✏️ همه‌ی تنظیمات سایت فقط توی همین فایله.
   فقط متن‌های داخل "" رو عوض کن و Ctrl+S بزن.
   ===================================================== */
const CONFIG = {
  // اسم‌ها
  name1: "محمدحسین",
  name2: "تمنا",

  // تاریخ و ساعت شروع (به میلادی!  فرمت: سال-ماه-روزTساعت:دقیقه:ثانیه)
  // مثال: 14 فوریه 2024 ساعت 6 و نیم عصر  →  "2024-02-14T18:30:00"
  startDate: "2026-06-03T00:00:00",

  // پس‌زمینه‌ی دلخواه (اختیاری). اگه خالی بذاری، همون پس‌زمینه‌ی مینیمال صورتی/یاسی میاد
  backgroundImage: "", // مثلا "images/background.jpg"

  // روزی که با هم آشنا شدید (به هر شکلی که خواستی بنویس، شمسی هم میشه)
  firstMeetDay: "۱۳ خرداد ۱۴۰۵",
  firstMeetStory: "روزی که همدیگه رو دیدیم و همه‌چیز شروع شد.",
  firstMeetPhoto: "images/first-meet.jpg",

  // اولین جایی که با هم رفتید
  firstPlace: "۲۰ خرداد ۱۴۰۵",
  firstPlaceStory: "اولین دیت ما؛ اولین باری که با هم بیرون رفتیم.",
  firstPlacePhoto: "images/first-place.jpg",

  // ===== آلبوم من =====
  // هر خط = یه صفحه. type یا "photo" یا "video".
  // ترتیب خطوط همون ترتیب صفحه‌هاست. هر چند صفحه خواستی اضافه یا کم کن.
  album: [
    { type: "photo", src: "images/photo1.jpg", caption: " دوست دارم" },
    { type: "video", src: "video/video1.mp4", caption: "از لحظه‌ای که دیدمت" },
    { type: "photo", src: "images/photo2.jpg", caption: "از وقتی که باهات حرف زدم" },
    { type: "video", src: "video/video2.mp4", caption: "از وقتی که منتظر پیام‌هات موندم" },
    { type: "photo", src: "images/photo3.jpg", caption: "از وقتی که بودنت آرومم کرد" },
    { type: "video", src: "video/video3.mp4", caption: "از وقتی که بهت فکر کردم" },
    { type: "photo", src: "images/photo4.jpg", caption: "از وقتی که دلم برات تنگ شد" },
    { type: "video", src: "video/video4.mp4", caption: "از وقتی که خنده‌هات برام قشنگ شد" },
    { type: "photo", src: "images/photo5.jpg", caption: "از وقتی که لبخندت حالمو خوب کرد" },
    { type: "video", src: "video/video5.mp4", caption: "از وقتی که حضورت برام مهم شد" },
    { type: "photo", src: "images/photo6.jpg", caption: "از وقتی که روزام با تو قشنگ‌تر شد" },
    { type: "video", src: "video/video6.mp4", caption: "از وقتی که به بودنت عادت کردم" },
    { type: "photo", src: "images/photo7.jpg", caption: "از وقتی که فهمیدم فرق داری" },
    { type: "video", src: "video/video7.mp4", caption: "و از وقتی که فهمیدم دوست داشتنت انتخاب دلم نیست، حس قلبمه. ❤️" }
  ]
};
