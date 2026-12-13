import { healthApp, lookupRoute, statusRoute } from "./examples.js"

const docs = "https://fastapi.tiangolo.com/tutorial/"

export const foundations = [
  {
    id: "first-api",
    number: 1,
    title: "اولین API با FastAPI",
    en: "First API",
    icon: "code",
    color: "mint",
    minutes: 40,
    description: "یک سرور محلی بالا بیاور و نخستین درخواست HTTP را در مستندات تعاملی امتحان کن.",
    help: {
      title: "مثال‌ها را کجا اجرا کنم؟",
      text: "برای این دوره پایتون ۳٫۱۰ یا جدیدتر لازم است. دستورها را در ترمینال و داخل یک پوشهٔ تمرینی اجرا کن. ویرایشگر پای‌درس برای ویرایش، ذخیرهٔ پیش‌نویس و دانلود فایل است. سرور FastAPI روی سیستم خودت اجرا می‌شود.",
    },
    lessons: [
      {
        id: "setup",
        title: "محیط مجازی و نصب ابزارها",
        text: "در پوشهٔ تمرین با venv محیط جدا بساز. در PowerShell با فرمان خط دوم و در لینوکس یا macOS با فرمان خط سوم آن را فعال کن. اگر نام فرمان پایتون روی سیستم تو py یا python3 است، همان را برای ساخت محیط به کار ببر. بعد از فعال‌سازی، خط آخر را اجرا کن.",
        code: "python -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1\nsource .venv/bin/activate\npython -m pip install 'fastapi>=0.115,<1' 'pydantic>=2,<3' 'uvicorn>=0.30,<1'",
      },
      {
        id: "health",
        title: "مسیر سلامت و پاسخ JSON",
        text: "این کد را در main.py ذخیره کن. دکوراتور app.get تابع health را به درخواست GET روی مسیر /health وصل می‌کند. FastAPI دیکشنری برگشتی را به JSON تبدیل می‌کند. پاسخ موفق این مسیر کد ۲۰۰ دارد.",
        code: healthApp,
        file: { filename: "main.py", starter: healthApp },
        output: '{"status":"ok"}',
      },
      {
        id: "swagger",
        title: "اجرای سرور و فرستادن درخواست",
        text: "این فرمان را در پوشهٔ main.py اجرا کن. main:app یعنی متغیر app در ماژول main. در مرورگر http://127.0.0.1:8000/docs را باز کن و روی GET /health، سپس Try it out و Execute بزن. کد وضعیت و بدنه را ببین. گزینهٔ reload برای توسعهٔ محلی است و پس از ذخیرهٔ فایل سرور را دوباره بارگذاری می‌کند.",
        code: "python -m uvicorn main:app --reload",
      },
    ],
    exercise: {
      title: "وضعیت سرویس پشتیبانی را گزارش کن",
      task: 'به main.py مسیر GET /status اضافه کن که {"service":"support"} برگرداند. آن را در /docs اجرا کن و کد ۲۰۰ را بررسی کن.',
      hint: "از الگوی مسیر /health استفاده کن و نام تابع را تغییر بده.",
      file: { filename: "main.py", starter: healthApp },
      solution: healthApp + statusRoute,
    },
    quiz: [
      ["در main:app، بخش main به چه چیزی اشاره دارد؟", ["ماژول main.py", "شمارهٔ پورت", "نام مسیر"], 0, "Uvicorn متغیر app را از ماژول main بارگذاری می‌کند."],
      ["در /docs برای فرستادن درخواست آزمایشی از چه گزینه‌ای استفاده می‌کنی؟", ["Schemas", "Try it out", "Responses"], 1, "با Try it out فرم درخواست را باز کن و سپس Execute را بزن."],
    ],
    reference: { url: docs + "first-steps/", label: "قدم‌های اول در مستندات FastAPI" },
  },
  {
    id: "request-parameters",
    number: 2,
    title: "پارامترهای مسیر و پرس‌وجو",
    en: "Path and Query Parameters",
    icon: "search",
    color: "lavender",
    minutes: 45,
    description: "شناسه را از مسیر بگیر و گزینه‌های فهرست را از query string بخوان.",
    lessons: [
      {
        id: "path",
        title: "شناسهٔ تیکت در مسیر",
        text: "این تابع را به main.py هفتهٔ اول اضافه کن. FastAPI بخش ticket_id را از URL می‌گیرد و به int تبدیل می‌کند. درخواست /tickets/7 شناسهٔ ۷ را برمی‌گرداند. درخواست /tickets/abc با ۴۲۲ رد می‌شود چون متن abc عدد صحیح نیست.",
        code: lookupRoute.trimStart(),
        output: '{"id":7}',
      },
      {
        id: "query",
        title: "مقدار پیش‌فرض برای گزینهٔ فهرست",
        text: "تابع زیر را به همان فایل اضافه کن. پارامتر limit در الگوی مسیر نیامده و از query string خوانده می‌شود. درخواست /tickets مقدار پیش‌فرض ۱۰ را می‌گیرد. درخواست /tickets?limit=3 مقدار ۳ را می‌گیرد. فعلاً فقط مقدار را برای تمرین برمی‌گردانیم.",
        code: '@app.get("/tickets")\ndef list_tickets(limit: int = 10):\n    return {"limit": limit}',
      },
      {
        id: "query-bounds",
        title: "محدود کردن تعداد نتایج",
        text: "دو import را بالای فایل بگذار و تابع list_tickets را با نسخهٔ زیر جایگزین کن. Query بازهٔ مجاز را به FastAPI می‌دهد و Annotated نوع int را برای خود پارامتر حفظ می‌کند. درخواست limit=20 موفق است و limit=21 پاسخ ۴۲۲ می‌گیرد. هر دو حالت را از /docs امتحان کن.",
        code: 'from typing import Annotated\nfrom fastapi import Query\n\n\n@app.get("/tickets")\ndef list_tickets(limit: Annotated[int, Query(ge=1, le=20)] = 10):\n    return {"limit": limit}',
      },
    ],
    exercise: {
      title: "صفحهٔ فهرست تیکت‌ها را مشخص کن",
      task: 'به GET /tickets پارامتر page با پیش‌فرض ۱ و حداقل ۱ اضافه کن. پاسخ باید هر دو مقدار را داشته باشد. برای ?limit=3&page=2 انتظار {"limit":3,"page":2} داریم و برای page=0 انتظار ۴۲۲.',
      hint: "مانند limit از Annotated و Query استفاده کن. برای page کافی است ge=1 بگذاری.",
      file: {
        filename: "main.py",
        starter: 'from typing import Annotated\nfrom fastapi import Query\n\n' + healthApp + '\n\n@app.get("/tickets")\ndef list_tickets(limit: Annotated[int, Query(ge=1, le=20)] = 10):\n    return {"limit": limit}\n',
      },
      solution: 'from typing import Annotated\nfrom fastapi import Query\n\n' + healthApp + '\n\n@app.get("/tickets")\ndef list_tickets(\n    limit: Annotated[int, Query(ge=1, le=20)] = 10,\n    page: Annotated[int, Query(ge=1)] = 1,\n):\n    return {"limit": limit, "page": page}\n',
    },
    quiz: [
      ["در /tickets/7?limit=3 کدام مقدار از query string می‌آید؟", ["7", "3", "tickets"], 1, "بعد از علامت سؤال، limit به صورت نام و مقدار ارسال می‌شود."],
      ["اگر limit تا ۲۰ مجاز باشد، /tickets?limit=21 چه وضعیتی دارد؟", ["200", "404", "422"], 2, "درخواست هنگام اعتبارسنجی محدودهٔ limit رد می‌شود."],
    ],
    reference: { url: docs + "query-params-str-validations/", label: "اعتبارسنجی پارامترهای پرس‌وجو در FastAPI" },
  },
]
