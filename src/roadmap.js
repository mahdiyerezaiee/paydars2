export const stages = [
  {
    id: "engineering", title: "پایه‌های مهندسی نرم‌افزار", icon: "code", tone: "violet",
    description: "یک برنامهٔ پایتون بساز و آن را به یک سرویس قابل اجرا تبدیل کن.",
    topics: [
      { id: "python", title: "پایتون و تست", label: "Python · pytest", course: "python", learn: "توابع، ماژول‌ها، خطاها، محیط مجازی و تست واحد را در یک پروژه کنار هم بگذار.", practice: "یک ابزار خط فرمان بساز که تیکت‌ها را از CSV بخواند. خواندن فایل خالی و ردیف نامعتبر را تست کن." },
      { id: "git", title: "کنترل نسخه و همکاری", label: "Git · GitHub", course: "git", learn: "تغییرها را با commit ثبت کن، روی شاخه کار کن و Pull Request قابل بازبینی بساز.", practice: "برای قابلیت گزارش تیکت یک شاخه بساز و در Pull Request توضیح بده چطور می‌شود تغییر را آزمایش کرد." },
      { id: "api", title: "ساخت API", label: "HTTP · FastAPI", course: "fastapi", learn: "ورودی و خروجی JSON، کدهای HTTP و قرارداد API را با اعتبارسنجی و تست پیاده کن.", practice: "مسیرهای ثبت و دریافت تیکت بساز و پاسخ‌های ۲۰۱، ۴۰۴ و ۴۲۲ را تست کن." },
      { id: "docker", title: "اجرای سرویس در کانتینر", label: "Docker · Compose", course: "docker", learn: "سرویس را به image تبدیل کن و تنظیمات، پورت و وابستگی‌ها را در Compose تعریف کن.", practice: "API تیکت را در یک کانتینر اجرا کن و از سیستم میزبان پاسخ مسیر سلامت را بررسی کن." },
    ],
  },
  {
    id: "data", title: "داده و مبانی یادگیری ماشین", icon: "layers", tone: "blue",
    description: "از دادهٔ خام به یک روش پایهٔ قابل اندازه‌گیری برس.",
    topics: [
      { id: "sql", title: "ذخیره و پرس‌وجوی داده", label: "SQL · PostgreSQL", learn: "کلید، ارتباط جدول‌ها، فیلتر، تجمیع و JOIN را برای تحلیل داده تمرین کن.", practice: "جدول تیکت و دسته‌بندی بساز و تعداد تیکت‌های باز را به تفکیک دسته گزارش کن.", source: ["CS50 SQL", "https://cs50.harvard.edu/sql/"] },
      { id: "data-prep", title: "پاک‌سازی و آماده‌سازی", label: "pandas · Data quality", learn: "مقادیر خالی، ردیف تکراری و برچسب ناسازگار را پیدا کن و قبل از آموزش، دادهٔ آزمون را جدا کن.", practice: "یک فایل تیکت فارسی را پاک‌سازی کن و تعداد ردیف‌های حذف‌شده و توزیع برچسب‌ها را گزارش کن." },
      { id: "classic-ml", title: "مدل پایه و معیارها", label: "scikit-learn · Metrics", learn: "یک مدل دسته‌بندی را آموزش بده و با روش پایه، precision، recall و خطاهای هر کلاس مقایسه کن.", practice: "دسته‌بند تیکت را با حدسِ پرتکرارترین دسته مقایسه کن و سه خطای مدل را بررسی کن.", source: ["Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"] },
    ],
  },
  {
    id: "llm", title: "ساخت اپ با مدل زبانی", icon: "sparkle", tone: "pink",
    description: "مدل را به یک قابلیت قابل‌اعتماد در محصول تبدیل کن.",
    topics: [
      { id: "llm-basics", title: "مبانی مدل‌های زبانی", label: "Tokens · Context", learn: "توکن، پنجرهٔ زمینه، مدل میزبانی‌شده و محلی، و اثر طول ورودی بر زمان و هزینه را بشناس.", practice: "یک تیکت کوتاه و یک تیکت بلند را به مدل بده و تعداد توکن‌ها و زمان پاسخ را ثبت کن.", source: ["Hugging Face LLM Course", "https://huggingface.co/learn/llm-course/chapter1/1"] },
      { id: "structured-output", title: "پرامپت و خروجی ساختاریافته", label: "Prompting · JSON Schema", learn: "دستور، مثال و دادهٔ کاربر را مشخص کن. خروجی مدل را با یک schema بررسی کن و شکست اعتبارسنجی را مدیریت کن.", practice: "از پیام تیکت، دسته و اولویت استخراج کن. جواب را در برابر چند نمونهٔ فارسی و یک ورودی مبهم بسنج." },
      { id: "tool-calling", title: "فراخوانی ابزار", label: "Tool calling · Workflows", learn: "ابزارها را با ورودی مشخص معرفی کن. فراخوانی پیشنهادی مدل را پیش از اجرای ابزار در برنامه اعتبارسنجی کن.", practice: "یک ابزار فقط‌خواندنی برای مشاهدهٔ وضعیت تیکت بساز و شناسهٔ نامعتبر را در برنامه رد کن." },
    ],
  },
  {
    id: "retrieval", title: "جست‌وجو و پاسخ مستند", icon: "search", tone: "mint",
    description: "دستیار را به مستندات وصل کن و منبع هر پاسخ را نشان بده.",
    topics: [
      { id: "indexing", title: "آماده‌سازی و نمایه‌سازی سند", label: "Chunking · Embeddings", learn: "سند را به قطعه‌های قابل بازیابی تقسیم کن و شناسه، عنوان و نشانی منبع را همراه بردار ذخیره کن.", practice: "راهنمای پشتیبانی فارسی را نمایه‌سازی کن و اثر دو اندازهٔ قطعه را روی سه پرسش مقایسه کن." },
      { id: "retrieval-quality", title: "بازیابی و مرتب‌سازی نتایج", label: "Vector Search · Reranking", learn: "جست‌وجوی کلمه‌ای و برداری را مقایسه کن. کیفیت بازیابی را با پرسش‌هایی که سند درستشان معلوم است بسنج.", practice: "برای ده پرسش، بررسی کن آیا سند درست در میان پنج نتیجهٔ اول قرار می‌گیرد." },
      { id: "rag", title: "ساخت دستیار RAG", label: "Grounding · Citations", learn: "متن بازیابی‌شده و نشانی منابع را به مدل بده. وقتی مدرک کافی پیدا نمی‌شود، پاسخ را محدود کن.", practice: "به پنج سؤال با منبع پاسخ بده و برای دو پرسش خارج از مستندات، ناکافی بودن اطلاعات را گزارش کن.", source: ["LLM Zoomcamp", "https://datatalksclub.github.io/docs/courses/llm-zoomcamp/curriculum/"] },
    ],
  },
  {
    id: "quality", title: "ارزیابی و انتشار", icon: "check", tone: "amber",
    description: "پیش از انتشار کیفیت را بسنج و پس از انتشار رفتار سرویس را پایش کن.",
    topics: [
      { id: "evals", title: "ارزیابی و تست رگرسیون", label: "Evals · Regression", learn: "برای بازیابی، درستی پاسخ و استناد معیارهای جدا تعریف کن. هر تغییر را روی یک مجموعهٔ ثابت بسنج.", practice: "برای بیست پرسش فارسی پاسخ مورد انتظار بنویس و کیفیت دو نسخهٔ دستیار را مقایسه کن." },
      { id: "reliability", title: "حریم خصوصی و قابلیت اطمینان", label: "Privacy · Reliability", learn: "دسترسی به داده و ابزار را در سمت برنامه کنترل کن. دادهٔ حساس را از لاگ حذف کن و برای تماس مدل timeout بگذار.", practice: "بررسی کن که هر کاربر فقط تیکت خودش را می‌بیند و قطع سرویس مدل پیام خطای قابل‌فهم می‌دهد." },
      { id: "operate", title: "استقرار و پایش", label: "CI · Observability", learn: "تست‌ها را در CI اجرا کن و زمان پاسخ، نرخ خطا و مصرف توکن را پس از انتشار ثبت کن.", practice: "سرویس را با Docker منتشر کن و برای زمان پاسخ یا نرخ خطا یک آستانهٔ بررسی تعریف کن.", source: ["MLOps Zoomcamp", "https://datatalksclub.github.io/docs/courses/mlops-zoomcamp/"] },
    ],
  },
  {
    id: "specialization", title: "شاخه‌های تخصصی", icon: "branch", tone: "violet", optional: true,
    description: "با توجه به محصولی که می‌سازی، یکی از شاخه‌ها را عمیق‌تر دنبال کن.",
    topics: [
      { id: "agents", title: "گردش‌کار و عامل‌ها", label: "Agents · Human review", learn: "گردش‌کار چندمرحله‌ای را با ثبت وضعیت، محدودیت گام و بررسی انسانی برای اقدام‌های حساس طراحی کن.", practice: "یک دستیار پشتیبانی بساز که پاسخ را پیش‌نویس کند و ارسال را به تأیید کاربر وابسته کند." },
      { id: "adaptation", title: "تطبیق مدل و اجرای محلی", label: "PyTorch · Fine-tuning", learn: "هزینه و کیفیت یک مدل محلی یا تطبیق‌یافته را در برابر مدل پایه روی همان مجموعهٔ آزمون بسنج.", practice: "یک مدل کوچک محلی را برای دسته‌بندی تیکت ارزیابی کن و محدودیت زمان و حافظه‌اش را گزارش کن." },
      { id: "multimodal", title: "ورودی تصویر و صوت", label: "Vision · Speech", learn: "استخراج متن از تصویر و تبدیل گفتار به متن را به مسیر پردازش اضافه کن و کیفیت آن‌ها را جداگانه بررسی کن.", practice: "سه تصویر خطا یا پیام صوتی فارسی را به متن تبدیل کن و قبل از ثبت تیکت، متن را برای بازبینی نمایش بده." },
    ],
  },
]

export const coreTopics = stages.filter(stage => !stage.optional).flatMap(stage => stage.topics)
export const roadmapCourseIds = stages.flatMap(stage => stage.topics.flatMap(topic => topic.course ? [topic.course] : []))
