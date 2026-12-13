import { Highlight } from "../../runtime/python/highlight.jsx"
import { ticketStarter } from "./examples.js"
import { foundations } from "./foundations.js"
import { service } from "./service.js"

export default {
  id: "fastapi",
  title: "ساخت API با FastAPI",
  seoTitle: "آموزش FastAPI به فارسی با پروژهٔ API پشتیبانی",
  shortTitle: "FastAPI",
  description: "با پایتون API بساز، دریافت و ثبت تیکت فارسی را اعتبارسنجی و تست کن و سرویس را در Docker اجرا کن. پیش‌نیاز دوره، پایتون پایه است.",
  icon: "layers",
  color: "mint",
  language: { name: "پایتون", label: "FastAPI" },
  hero: { lead: "با FastAPI", emphasis: "یک API واقعی", tail: "بساز." },
  reference: { url: "https://fastapi.tiangolo.com/tutorial/", label: "راهنمای رسمی FastAPI", credit: "مطالعهٔ تکمیلی در مستندات FastAPI" },
  runtime: { Highlight },
  weeks: [...foundations, ...service],
  project: {
    title: "API تیکت‌های پشتیبانی فارسی",
    description: "سرویس محلی پشتیبانی بساز که تیکت فارسی ثبت کند، آن را با شناسه برگرداند و فهرست را بر اساس اولویت فیلتر کند. رفتار سرویس را تست کن و آن را در Docker بالا بیاور.",
    summary: "یک API قابل اجرا برای ثبت تیکت فارسی با اعتبارسنجی، تست و Docker بساز.",
    milestones: [
      ["قالب را اجرا کن", "قالب را با نام main.py ذخیره کن. وابستگی‌های هفتهٔ اول را نصب کن، سرور را اجرا کن و در /docs ببین که GET /health وضعیت ۲۰۰ و مقدار status برابر ok دارد."],
      ["ثبت و دریافت تیکت را بساز", "POST /tickets با عنوان، پیام و اولویت، تیکت یکتا بسازد و با ۲۰۱ برگرداند. GET /tickets/{ticket_id} همان تیکت را برگرداند. شناسهٔ ثبت‌نشده ۴۰۴ و بدنهٔ نامعتبر ۴۲۲ بگیرد."],
      ["فهرست را محدود و فیلتر کن", "در GET /tickets، اول priority را اعمال کن و بعد حداکثر limit نتیجه برگردان. دو تیکت فارسی با اولویت‌های متفاوت ثبت کن. با /tickets?priority=high&limit=1 نتیجه را در /docs ببین."],
      ["قرارداد API را تست کن", "چهار تست هفتهٔ چهارم را در test_main.py اجرا کن. یک تست هم اضافه کن که دو تیکت با اولویت متفاوت بسازد و تأیید کند فیلتر فقط اولویت درخواستی را برمی‌گرداند. با python -m pytest -q همه را اجرا کن."],
      ["نسخهٔ Docker را بررسی کن", "requirements.txt و Dockerfile هفتهٔ پنجم را اضافه کن. اگر Uvicorn محلی در حال اجراست، آن را قبل از اجرای کانتینر روی پورت ۸۰۰۰ متوقف کن. داخل /docs کانتینر یک تیکت ثبت کن و همان تیکت را از مسیر GET بخوان."],
    ],
    file: {
      filename: "main.py",
      starter: ticketStarter + '\n# Add POST /tickets, GET /tickets/{ticket_id}, and GET /tickets.\n',
    },
    reference: { url: "https://fastapi.tiangolo.com/tutorial/response-model/", label: "تعریف قرارداد پاسخ در مستندات FastAPI" },
  },
}
