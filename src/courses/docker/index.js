import { fundamentals } from "./fundamentals.js"
import { images } from "./images.js"
import { services } from "./services.js"

const labUrl = "https://kodekloud.com/studio/labs/docker"
const labReference = { url: labUrl, label: "فهرست آزمایشگاه‌های Docker در KodeKloud" }

const weeks = [...fundamentals, ...images, ...services].map((week, index) => ({
  ...week,
  number: index + 1,
  reference: labReference,
}))

weeks[0].help = {
  title: "دستورهای Docker را کجا اجرا کنم؟",
  text: "اگر Docker را نصب کرده‌ای، موتور Docker را اجرا کن و با docker version اتصال را بررسی کن. مثال‌ها با کانتینرهای لینوکسی نوشته شده‌اند. برای تمرین در مرورگر می‌توانی در فهرست KodeKloud آزمایشگاه هم‌نام با هر هفته را باز کنی. ویرایشگر پای‌درس برای ثبت و دانلود پاسخ است. برای تمرین‌هایی که به مرورگر یا پورت میزبان نیاز دارند، دستورها را روی سیستم خودت اجرا کن یا از امکانات همان آزمایشگاه برای باز کردن پورت استفاده کن.",
  reference: labReference,
}

export default {
  id: "docker",
  title: "آموزش Docker",
  seoTitle: "آموزش داکر (Docker) و Docker Compose به فارسی",
  shortTitle: "Docker",
  icon: "package",
  color: "lavender",
  description: "کانتینر اجرا کن، image بساز و یک برنامهٔ چندسرویسی را با Docker Compose بالا بیاور. بر اساس موضوعات آزمایشگاه‌های KodeKloud.",
  language: { name: "Docker", label: "Docker" },
  hero: { lead: "کار با Docker را", emphasis: "با تمرین", tail: "یاد بگیر." },
  reference: { ...labReference, credit: "بر اساس آزمایشگاه‌های Docker در KodeKloud" },
  weeks,
  project: {
    title: "سایت کوچک و بررسی‌کنندهٔ آن با Compose",
    description: "یک سایت ساده با Nginx بالا بیاور. سرویس بررسی‌کننده آن را از شبکهٔ داخلی باز می‌کند و نسخه‌ای از پاسخ را در یک volume نگه می‌دارد.",
    summary: "دو سرویس، یک شبکه و یک volume را در یک پروژهٔ Compose کنار هم بگذار.",
    milestones: [
      ["صفحه را آماده کن", "در پوشهٔ پروژه، site/index.html را با یک عنوان مشخص بساز. فایل compose.yaml را کنار پوشهٔ site بگذار."],
      ["پیکربندی را بررسی کن", "با docker compose config پیکربندی را بررسی کن. فقط پورت سرویس web روی آدرس محلی میزبان منتشر می‌شود."],
      ["وب‌سرور را راه‌اندازی کن", "با docker compose up -d web سرویس را راه بینداز و صفحه را در مرورگر از آدرس http://localhost:8080 ببین. اگر پورت ۸۰۸۰ اشغال است، بخش پورت میزبان را در فایل تغییر بده."],
      ["ارتباط داخلی و ذخیرهٔ گزارش را امتحان کن", "با docker compose run --rm probe پاسخ سایت را دریافت کن. سپس docker compose run --rm probe cat /reports/home.html را بزن تا ببینی گزارش پس از حذف کانتینر قبلی همچنان در volume است."],
      ["متوقف کن و دوباره بررسی کن", "با docker compose down سرویس را متوقف کن. دوباره web را بالا بیاور و گزارش ذخیره‌شده را بخوان. دستور down معمولی volume نام‌دار این پروژه را نگه می‌دارد."],
    ],
    file: {
      filename: "compose.yaml",
      starter: `services:
  web:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:80"
    volumes:
      - ./site:/usr/share/nginx/html:ro
  probe:
    image: busybox:1.37
    command: ["sh", "-c", "wget -qO /reports/home.html http://web/ && cat /reports/home.html"]
    volumes:
      - reports:/reports
volumes:
  reports:
`,
    },
    reference: { url: "https://docs.docker.com/compose/how-tos/networking/", label: "شبکهٔ سرویس‌ها در مستندات Docker Compose" },
  },
}
