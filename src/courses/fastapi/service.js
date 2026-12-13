import { createRoute, createTest, dockerfile, errorTests, filterRoute, getRoute, ticketStarter } from "./examples.js"

const docs = "https://fastapi.tiangolo.com/tutorial/"

export const service = [
  {
    id: "ticket-api",
    number: 3,
    title: "ثبت تیکت، اعتبارسنجی و خطاها",
    en: "Request Bodies and Errors",
    icon: "layers",
    color: "peach",
    minutes: 60,
    description: "بدنهٔ JSON را اعتبارسنجی کن و برای ثبت تیکت و دریافت آن قرارداد مشخص بساز.",
    lessons: [
      {
        id: "schema",
        title: "مدل ورودی و مدل پاسخ",
        text: "برای این هفته از فایل کامل main.py زیر شروع کن. TicketCreate داده‌ای است که کاربر می‌فرستد. Pydantic فاصله‌های ابتدا و انتهای متن را حذف می‌کند و طول عنوان و پیام را می‌سنجد. Ticket همان مشخصات را به همراه شناسه دارد که سرور تخصیص می‌دهد. تیکت‌های این تمرین در حافظهٔ همین فرایند هستند و با راه‌اندازی مجدد پاک می‌شوند.",
        code: ticketStarter,
        file: { filename: "main.py", starter: ticketStarter },
      },
      {
        id: "create",
        title: "ثبت تیکت با POST و پاسخ ۲۰۱",
        text: "این مسیر را به انتهای main.py اضافه کن. مدل TicketCreate به FastAPI می‌گوید ورودی را از بدنهٔ JSON بخواند. ورودی نامعتبر پاسخ ۴۲۲ می‌گیرد. برای ثبت موفق، مدل Ticket پاسخ را مشخص می‌کند و کد ۲۰۱ نشان می‌دهد رکورد تازه ساخته شده است. برای آزمایش در /docs، یک عنوان و پیام فارسی بفرست و شناسه را یادداشت کن.",
        code: createRoute.trimStart(),
        output: '{"title":"ورود به حساب","message":"صفحه ورود باز نمی‌شود","priority":"normal","id":1}',
      },
      {
        id: "not-found",
        title: "دریافت تیکت و پاسخ ۴۰۴",
        text: "این مسیر را هم به فایل اضافه کن. شناسهٔ تیکتی که ساختی باید پاسخ ۲۰۰ بدهد. برای شناسهٔ عددی ثبت‌نشده HTTPException جریان عادی تابع را متوقف می‌کند و FastAPI کد ۴۰۴ را همراه detail برمی‌گرداند. اگر نوع شناسه از ابتدا نامعتبر باشد، اعتبارسنجی مسیر کد ۴۲۲ می‌دهد.",
        code: getRoute.trimStart(),
        output: '{"detail":"Ticket not found"}',
      },
    ],
    exercise: {
      title: "فهرست تیکت‌ها را بر اساس اولویت فیلتر کن",
      task: "به نسخهٔ کامل main.py مسیر GET /tickets اضافه کن. limit باید بین ۱ و ۲۰ باشد و پیش‌فرض ۱۰ داشته باشد. priority اختیاری است و اگر ارسال شود، فقط تیکت‌های همان اولویت را برگردان. در /docs دو تیکت با اولویت متفاوت بساز و فیلتر را امتحان کن.",
      hint: "از نوع Literal برای اولویت و از Query برای بازهٔ limit استفاده کن. قبل از برش فهرست، فیلتر را اعمال کن.",
      file: { filename: "main.py", starter: ticketStarter + createRoute + getRoute },
      solution: ticketStarter + createRoute + getRoute + filterRoute,
    },
    quiz: [
      ["ثبت موفق یک تیکت تازه در این API چه کدی دارد؟", ["201", "404", "422"], 0, "برای POST کد ۲۰۱ را به عنوان وضعیت ایجاد رکورد تعریف کردیم."],
      ["درخواست یک شناسهٔ عددی که در حافظه وجود ندارد چه کدی می‌گیرد؟", ["200", "404", "422"], 1, "شناسه معتبر است و تیکت متناظر پیدا نشده است."],
      ["اگر طول پیام از حداقل کمتر باشد چه اتفاقی می‌افتد؟", ["تیکت با پیام خالی ذخیره می‌شود.", "خطای 404 برمی‌گردد.", "اعتبارسنجی با کد 422 درخواست را رد می‌کند."], 2, "FastAPI اعتبارسنجی مدل ورودی را پیش از اجرای تابع انجام می‌دهد."],
    ],
    reference: { url: docs + "body/", label: "بدنهٔ درخواست در مستندات FastAPI" },
  },
  {
    id: "api-tests",
    number: 4,
    title: "تست رفتار API با pytest",
    en: "API Testing",
    icon: "check",
    color: "lavender",
    minutes: 50,
    description: "قرارداد API را با تست مسیر موفق و دو حالت خطا بررسی کن.",
    lessons: [
      {
        id: "test-client",
        title: "نصب ابزار تست و آماده‌سازی فایل‌ها",
        text: "در همان محیط مجازی هفتهٔ اول دستور نصب را اجرا کن. فایل main.py کامل هفتهٔ سوم را نگه دار و test_main.py را کنار آن بساز. TestClient مستقیماً به برنامه درخواست می‌فرستد، پس برای این تست‌ها به اجرای جداگانهٔ Uvicorn نیازی نیست.",
        code: "python -m pip install pytest httpx",
      },
      {
        id: "happy-path",
        title: "ثبت و بازیابی یک تیکت در یک تست",
        text: "کد را در test_main.py بگذار و python -m pytest -q را اجرا کن. تست، تیکت خودش را می‌سازد و شناسه را از پاسخ ثبت می‌گیرد. به این ترتیب به شمارهٔ ثابتی مثل ۱ یا ترتیب اجرای تست‌ها وابسته نیست. علاوه بر کد وضعیت، محتوای پاسخ را هم بررسی می‌کند.",
        code: createTest,
        file: { filename: "test_main.py", starter: createTest },
      },
      {
        id: "edge-cases",
        title: "آزمودن خطاهای ۴۲۲ و ۴۰۴",
        text: "این تست‌ها را به انتهای test_main.py اضافه کن. در تست اول، محل خطای اعتبارسنجی نشان می‌دهد مشکل از title در بدنه بوده است. در تست دوم، شناسهٔ منفی را امتحان می‌کنیم چون شمارنده فقط شناسهٔ مثبت تولید می‌کند. فرمان pytest را دوباره اجرا کن تا هر سه تست بررسی شوند.",
        code: errorTests.trimStart(),
      },
    ],
    exercise: {
      title: "تست سلامت سرویس را اضافه کن",
      task: 'در test_main.py بنویس که GET /health باید وضعیت ۲۰۰ و بدنهٔ {"status":"ok"} بدهد. با python -m pytest -q هر چهار تست را اجرا کن.',
      hint: "با client.get درخواست بفرست و status_code و json را جدا بررسی کن.",
      file: { filename: "test_main.py", starter: createTest + errorTests },
      solution: createTest + errorTests + '\n\ndef test_health():\n    response = client.get("/health")\n    assert response.status_code == 200\n    assert response.json() == {"status": "ok"}\n',
    },
    quiz: [
      ["چرا تست شناسه را از پاسخ POST می‌خواند؟", ["تا شناسهٔ تیکت همان تست را داشته باشد.", "تا همهٔ تست‌ها حتماً شناسهٔ ۱ بگیرند.", "برای اجرای Uvicorn."], 0, "تست، دادهٔ لازم را خودش می‌سازد و به ترتیب اجرای تست‌ها تکیه نمی‌کند."],
      ["در تست ورودی نامعتبر، چه چیزی کنار کد ۴۲۲ بررسی شد؟", ["نام فایل Dockerfile", "محل خطا در بدنهٔ درخواست", "کد خروج pytest"], 1, "فیلد loc به ما می‌گوید کدام بخش ورودی رد شده است."],
    ],
    reference: { url: docs + "testing/", label: "تست FastAPI با TestClient" },
  },
  {
    id: "docker-deployment",
    number: 5,
    title: "اجرای API در Docker",
    en: "Docker Deployment",
    icon: "package",
    color: "mint",
    minutes: 45,
    description: "از سرویس تیکت‌ها یک image بساز و مسیر سلامت را از مرورگر میزبان بررسی کن.",
    lessons: [
      {
        id: "dependencies",
        title: "ثبت وابستگی‌های اجرای سرویس",
        text: "این فهرست را در requirements.txt کنار main.py ذخیره کن. این فایل بسته‌های موردنیاز سرور را نصب می‌کند. pytest و httpx را برای اجرای تست در محیط توسعه نگه دار.",
        code: "fastapi>=0.115,<1\npydantic>=2,<3\nuvicorn>=0.30,<1",
      },
      {
        id: "dockerfile",
        title: "ساخت image برای سرویس",
        text: "کد زیر را در Dockerfile کنار main.py و requirements.txt ذخیره کن. نصب وابستگی قبل از کپی فایل برنامه اجازه می‌دهد Docker در تغییرهای کد از لایهٔ نصب قبلی استفاده کند. سرور در کانتینر با کاربر عادی و روی 0.0.0.0 اجرا می‌شود تا نگاشت پورت کار کند.",
        code: dockerfile,
        file: { filename: "Dockerfile", starter: dockerfile },
      },
      {
        id: "smoke-test",
        title: "اجرای کانتینر و بررسی سرویس از میزبان",
        text: "پس از راه‌اندازی Docker، دو خط اول را از پوشهٔ پروژه اجرا کن. در مرورگر http://127.0.0.1:8000/health و سپس /docs را باز کن. پورت فقط روی آدرس محلی میزبان منتشر می‌شود. دستور سوم لاگ را نشان می‌دهد. پس از بررسی، با خط آخر کانتینر را متوقف کن. گزینهٔ rm در فرمان run باعث می‌شود کانتینر پس از توقف حذف شود.",
        code: "docker build -t paydars-support-api .\ndocker run --rm -d --name paydars-support-api -p 127.0.0.1:8000:8000 paydars-support-api\ndocker logs paydars-support-api\ndocker stop paydars-support-api",
      },
    ],
    exercise: {
      title: "API را روی یک پورت دیگر اجرا کن",
      task: "همان image را طوری اجرا کن که مرورگر میزبان از پورت ۸۰۸۰ به /health برسد. سرور داخل کانتینر همچنان روی ۸۰۰۰ گوش می‌دهد. بعد از بررسی پاسخ، کانتینر را متوقف کن.",
      hint: "در بخش -p عدد اول بعد از آدرس میزبان، پورت میزبان است.",
      file: { filename: "verify-container.txt", starter: "docker run --rm -d --name paydars-support-api -p 127.0.0.1:8000:8000 paydars-support-api\n" },
      solution: "docker run --rm -d --name paydars-support-api -p 127.0.0.1:8080:8000 paydars-support-api\n# Open http://127.0.0.1:8080/health and verify the JSON response.\ndocker stop paydars-support-api",
    },
    quiz: [
      ["در نگاشت 127.0.0.1:8080:8000 مرورگر میزبان از چه پورتی استفاده می‌کند؟", ["8000", "8080", "80"], 1, "پورت ۸۰۸۰ میزبان به پورت ۸۰۰۰ کانتینر فرستاده می‌شود."],
      ["پس از راه‌اندازی یک کانتینر تازه، وضعیت تیکت‌های نمونه چیست؟", ["فهرست از نو خالی است.", "تیکت‌ها از image بازیابی می‌شوند.", "Docker تیکت‌ها را در volume ذخیره کرده است."], 0, "فهرست در حافظهٔ فرایند پایتون نگهداری می‌شود و در هر اجرا از نو ساخته می‌شود."],
    ],
    reference: { url: "https://fastapi.tiangolo.com/deployment/docker/", label: "راهنمای اجرای FastAPI در کانتینر" },
  },
]
