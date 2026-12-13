export const images = [
  {
    id: "images",
    title: "ساخت image با Dockerfile",
    en: "Docker Images",
    icon: "package",
    color: "lavender",
    minutes: 45,
    description: "یک Dockerfile بنویس، فایل محلی را داخل image بگذار و نسخهٔ خودت را اجرا کن.",
    lessons: [
      {
        id: "dockerfile",
        title: "یک image کوچک برای یادداشت",
        text: "در یک پوشهٔ تازه، فایل message.txt را با یک خط متن بساز. سپس دستورات زیر را در Dockerfile کنار آن بگذار. FROM تصویر پایه را تعیین می‌کند، WORKDIR مسیر کاری را تنظیم می‌کند و COPY فایل را از زمینهٔ ساخت به image می‌برد. CMD فرمان پیش‌فرض زمان اجرا را مشخص می‌کند.",
        code: 'FROM alpine:3.22\nWORKDIR /app\nCOPY message.txt .\nCMD ["cat", "message.txt"]',
        reference: { url: "https://docs.docker.com/reference/dockerfile/", label: "مرجع Dockerfile در مستندات Docker" },
      },
      {
        id: "build",
        title: "زمینهٔ ساخت و برچسب image",
        text: "دستور را کنار Dockerfile اجرا کن. نقطهٔ پایان، پوشهٔ فعلی را به‌عنوان زمینهٔ ساخت انتخاب می‌کند. گزینهٔ -t نام و برچسب می‌دهد تا بعد با همان نام اجرا یا بررسی‌اش کنی.",
        code: "docker build -t docker-lab-note:1.0 .\ndocker run --rm docker-lab-note:1.0\ndocker image history docker-lab-note:1.0",
      },
      {
        id: "dockerignore",
        title: "فایل‌های اضافی را از زمینهٔ ساخت کنار بگذار",
        text: "در کنار Dockerfile، فایل .dockerignore مشخص می‌کند چه مسیرهایی به builder فرستاده نشوند. مسیرهای مربوط به تاریخچهٔ مخزن، فایل‌های محلی تنظیمات و خروجی‌های بزرگ را برای این پروژه کنار بگذار. فایل message.txt باید در زمینهٔ ساخت بماند تا COPY به آن دسترسی داشته باشد.",
        code: ".git\n.env\nnode_modules\nbuild/",
      },
    ],
    exercise: {
      title: "image اختصاصی بساز",
      task: "فایل message.txt را با متن welcome-to-docker بساز. Dockerfile را طوری تکمیل کن که با اجرای image پیام را چاپ کند. image را با نام docker-lab-welcome:1.0 بساز و آزمایش کن.",
      hint: "فایل message.txt باید کنار Dockerfile باشد. بعد از docker build با docker run --rm docker-lab-welcome:1.0 خروجی را ببین.",
      file: { filename: "Dockerfile", starter: "FROM alpine:3.22\nWORKDIR /app\n# Copy the note and define the default command.\n" },
      solution: 'FROM alpine:3.22\nWORKDIR /app\nCOPY message.txt .\nCMD ["cat", "message.txt"]',
    },
    quiz: [
      ["نقطه در پایان docker build -t docker-lab-note:1.0 . چه چیزی را مشخص می‌کند؟", ["پورت کانتینر", "زمینهٔ ساخت", "نام رجیستری"], 1, "نقطه یعنی builder پوشهٔ فعلی را به‌عنوان زمینهٔ ساخت دریافت می‌کند."],
      ["از چه فایلی برای کنار گذاشتن فایل‌های اضافی از زمینهٔ ساخت استفاده می‌کنی؟", [".dockerignore", "compose.yaml", "message.txt"], 0, "الگوهای .dockerignore ورودی‌های نامرتبط را از زمینهٔ ساخت حذف می‌کنند."],
    ],
  },
  {
    id: "cmd-entrypoint",
    title: "فرمان پیش‌فرض و ENTRYPOINT",
    en: "Docker CMD & Entrypoint",
    icon: "code",
    color: "peach",
    minutes: 40,
    description: "مشخص کن کانتینر همیشه چه برنامه‌ای را اجرا کند و کدام آرگومان‌ها قابل تغییر باشند.",
    lessons: [
      {
        id: "cmd-default",
        title: "فرمان پیش‌فرض با CMD",
        text: "در Dockerfile زیر، اجرای image بدون آرگومان یک پیام چاپ می‌کند. اگر بعد از نام image فرمان دیگری بنویسی، در این مثال آن فرمان جای CMD را می‌گیرد. CMD هنگام اجرای کانتینر استفاده می‌شود.",
        code: 'FROM alpine:3.22\nCMD ["echo", "default-message"]',
      },
      {
        id: "fixed-executable",
        title: "برنامهٔ ثابت و آرگومان پیش‌فرض",
        text: "وقتی ENTRYPOINT و CMD به‌شکل آرایهٔ JSON نوشته شوند، ENTRYPOINT برنامهٔ اجرایی را تعیین می‌کند و CMD آرگومان پیش‌فرض آن را می‌دهد. در نمونه، آرگومان بعد از نام image فقط متن echo را تغییر می‌دهد.",
        code: 'FROM alpine:3.22\nENTRYPOINT ["echo"]\nCMD ["hello-from-image"]',
        reference: { url: "https://docs.docker.com/reference/dockerfile/#understand-how-cmd-and-entrypoint-interact", label: "رفتار ترکیبی CMD و ENTRYPOINT" },
      },
      {
        id: "override",
        title: "مقایسهٔ اجرای معمول و جایگزینی موقت",
        text: "Dockerfile درس قبل را با نام زیر بساز. اجرای دوم آرگومان CMD را تغییر می‌دهد. در اجرای سوم --entrypoint برنامهٔ اجرایی را عوض می‌کند و -c پس از نام image به شِل داده می‌شود.",
        code: "docker build -t docker-lab-say:1.0 .\ndocker run --rm docker-lab-say:1.0\ndocker run --rm docker-lab-say:1.0 custom-message\ndocker run --rm --entrypoint sh docker-lab-say:1.0 -c 'echo debug-mode'",
      },
    ],
    exercise: {
      title: "ابزار پیام‌رسان با پیش‌فرض قابل تغییر",
      task: "یک image بساز که همیشه با echo اجرا شود. بدون آرگومان پیام ready را چاپ کند و وقتی به آن یک آرگومان می‌دهی، همان متن را چاپ کند. هر دو حالت را با docker run آزمایش کن.",
      hint: "برنامه را در ENTRYPOINT بگذار و متن پیش‌فرض را در CMD.",
      file: { filename: "Dockerfile", starter: "FROM alpine:3.22\n# Add the executable and its default argument.\n" },
      solution: 'FROM alpine:3.22\nENTRYPOINT ["echo"]\nCMD ["ready"]',
    },
    quiz: [
      ["با ENTRYPOINT به‌صورت آرایه و CMD به‌صورت آرایه، آرگومان بعد از نام image جای چه چیزی را می‌گیرد؟", ["FROM", "CMD", "WORKDIR"], 1, "فرمان اصلی از ENTRYPOINT می‌آید و آرگومان‌های اجرای کاربر جای CMD را می‌گیرند."],
      ["برای عوض کردن خود برنامهٔ ENTRYPOINT در یک اجرا، کدام گزینه مناسب است؟", ["--entrypoint", "--env-file", "--name"], 0, "گزینهٔ --entrypoint برنامهٔ اجرایی را برای همان کانتینر جایگزین می‌کند."],
    ],
  },
]
