
export const lastWeeks = [
{
  title: "تست واحد", en: "Unit Tests", icon: "check", color: "lavender",
  minutes: 45, description: "برای رفتار عادی، حالت‌های مرزی و خطاها تست بنویس و آن‌ها را با pytest اجرا کن.",
  lessons: [
    {
      title: "تابع قابل‌آزمایش و assert",
      text: "محاسبه را در یک تابع جدا از input و print بگذار تا تست بتواند آن را بدون دخالت کاربر صدا بزند. assert یک فرض را بررسی می‌کند و اگر برقرار نباشد AssertionError می‌دهد. برای تشخیص رفتار واقعی، مقدار مورد انتظار را از منطق مسئله به‌دست بیاور.",
      code: 'def discount(price, percent):\n    return price * (100 - percent) / 100\n\nassert discount(200, 25) == 150\nassert discount(200, 0) == 200\nprint("Checks passed")',
      output: "Checks passed"
    },
    {
      title: "اجرای تست‌ها با pytest",
      text: "تابع بالا را در prices.py ذخیره کن. pytest را با python -m pip install pytest نصب کن. فایل test_prices.py و تابع‌های آغازشده با test_ را از پوشهٔ همان فایل‌ها با python -m pytest اجرا کن. هر تست یک رفتار مشخص را بررسی می‌کند.",
      code: 'from prices import discount\n\ndef test_no_discount():\n    assert discount(200, 0) == 200\n\ndef test_full_discount():\n    assert discount(200, 100) == 0',
      output: "2 passed"
    },
    {
      title: "آزمودن خطاهای مورد انتظار",
      text: "می‌توانی خودِ رخ دادن خطا را بررسی کنی. pytest.raises تست را در صورت نبودن خطای مورد انتظار ناموفق می‌کند. موارد عادی و مرزی را جداگانه بنویس تا از نام تست مشخص باشد چه رفتاری شکسته است.",
      code: 'import pytest\n\ndef divide(a, b):\n    return a / b\n\ndef test_divide_by_zero():\n    with pytest.raises(ZeroDivisionError):\n        divide(10, 0)',
      output: "1 passed"
    }
  ],
  exercise: {
    title: "تست تبدیل زمان",
    task: "تابع total_minutes هفتهٔ ۰ را در time_converter.py قرار بده. در test_time_converter.py برای حالت معمولی و حالت صفر ساعت تست جدا بنویس. از همان پوشه python -m pytest را اجرا کن.",
    hint: "ورودی ۲ و ۱۵ باید ۱۳۵ بدهد. با import تابع را به فایل تست بیاور.",
    starter: 'from time_converter import total_minutes\n\ndef test_normal():\n    pass\n\ndef test_zero_hours():\n    pass',
    solution: 'from time_converter import total_minutes\n\ndef test_normal():\n    assert total_minutes(2, 15) == 135\n\ndef test_zero_hours():\n    assert total_minutes(0, 45) == 45'
  },
  quiz: [
    ["برای پیدا شدن خودکار تست، نام تابع در pytest معمولاً با چه چیزی شروع می‌شود؟", ["main_", "test_", "assert_"], 1, "pytest به‌طور پیش‌فرض تابع‌های test_ را در فایل‌های تست شناسایی می‌کند."],
    ["برای بررسی رخ دادن خطای مشخص چه ابزاری داری؟", ["pytest.raises", "print", "return"], 0, "pytest.raises وقوع نوع استثنا را بررسی می‌کند."]
  ]
},
{
  title: "کار با فایل‌ها", en: "File I/O", icon: "folder", color: "peach",
  minutes: 45, description: "متن و CSV را بخوان و بنویس تا داده‌های برنامه بعد از پایان اجرا باقی بمانند.",
  lessons: [
    {
      title: "باز کردن فایل و حالت‌ها",
      text: "با with فایل بعد از پایان بلوک بسته می‌شود. حالت r برای خواندن است، w از ابتدا می‌نویسد و محتوای قبلی را پاک می‌کند، و a به انتها اضافه می‌کند. encoding='utf-8' کار با متن فارسی را مستقل از تنظیمات سیستم می‌کند.",
      code: 'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Read Python\\nPractice loops\\n")\n\nwith open("notes.txt", encoding="utf-8") as file:\n    for line in file:\n        print(line.rstrip("\\n"))',
      output: "Read Python\nPractice loops"
    },
    {
      title: "ستون‌ها و ردیف‌های CSV",
      text: "CSV داده‌ها را در ردیف و ستون نگه می‌دارد. DictReader سطر سرستون را به نام کلیدها تبدیل می‌کند. مقادیر CSV به‌شکل رشته خوانده می‌شوند و برای جمع باید با int یا float تبدیلشان کنی. newline='' اجازه می‌دهد ماژول csv پایان خط‌ها را مدیریت کند.",
      code: 'import csv\n\nwith open("expenses.csv", "w", encoding="utf-8", newline="") as file:\n    writer = csv.DictWriter(file, fieldnames=["item", "amount"])\n    writer.writeheader()\n    writer.writerow({"item": "Tea", "amount": 30})\n\nwith open("expenses.csv", encoding="utf-8", newline="") as file:\n    for row in csv.DictReader(file):\n        print(row["item"], int(row["amount"]))',
      output: "Tea 30"
    },
    {
      title: "فایل‌های تصویری و دادهٔ باینری",
      text: "همهٔ فایل‌ها متن نیستند. کتابخانهٔ Pillow ساختار تصویر را می‌خواند تا بدون تفسیر دستی بایت‌ها بتوانی اندازه یا قالب را تغییر بدهی. بسته را با python -m pip install pillow نصب کن و عکس input.png را کنار برنامه قرار بده.",
      code: 'from PIL import Image\n\nwith Image.open("input.png") as image:\n    image.thumbnail((160, 160))\n    image.save("thumbnail.png")\n    print(image.size)',
      output: "(160, 120)  # for an example 4:3 source image"
    }
  ],
  exercise: {
    title: "جمع هزینه‌ها از CSV",
    task: "فایلی به‌نام expenses.csv با دو ستون item و amount بساز. دو ردیف Tea,30 و Bread,20 اضافه کن. تابع total_expenses را بنویس تا ستون amount را به‌صورت عدد صحیح جمع کند و ۵۰ بدهد.",
    hint: "csv.DictReader(file) را در حلقه بخوان. هر ردیف کلید amount دارد.",
    starter: 'import csv\n\ndef total_expenses(path):\n    pass\n\nprint(total_expenses("expenses.csv"))',
    solution: 'import csv\n\ndef total_expenses(path):\n    with open(path, encoding="utf-8", newline="") as file:\n        rows = csv.DictReader(file)\n        return sum(int(row["amount"]) for row in rows)\n\nprint(total_expenses("expenses.csv"))'
  },
  quiz: [
    ["کدام حالت متن را به انتهای فایل اضافه می‌کند؟", ["w", "r", "a"], 2, "حالت a مخفف append است."],
    ["مقدار 30 در یک CSV معمولی با DictReader به چه نوعی خوانده می‌شود؟", ["str", "int", "float"], 0, "برای محاسبه آن را صریحاً به عدد تبدیل کن."]
  ]
},
{
  title: "عبارت‌های منظم", en: "Regular Expressions", icon: "regex", color: "yellow",
  minutes: 45, description: "قالب متن را بررسی کن و بخش‌های موردنیاز را با الگو و گروه استخراج کن.",
  lessons: [
    {
      title: "الگو برای اعتبارسنجی",
      text: "re.fullmatch باید کل رشته را با الگو تطبیق بدهد. کلاس [0-9] یک رقم لاتین و {4} دقیقاً چهار تکرار مشخص می‌کند. پیشوند r یک رشتهٔ خام می‌سازد تا بک‌اسلش راحت‌تر به موتور الگو برسد.",
      code: 'import re\n\npattern = r"[0-9]{4}-[0-9]{2}-[0-9]{2}"\nfor value in ["2026-12-05", "date: 2026-12-05"]:\n    print(bool(re.fullmatch(pattern, value)))',
      output: "True\nFalse"
    },
    {
      title: "پیدا کردن و استخراج گروه‌ها",
      text: "re.search الگو را در بخشی از متن پیدا می‌کند و در صورت نبودن تطابق None می‌دهد. پرانتز یک گروه می‌سازد. group(1) متن نخستین گروه را برمی‌گرداند. در الگو، \\d رقم و + یک یا چند تکرار را نشان می‌دهد.",
      code: 'import re\n\nmessage = "Order #914 is ready"\nmatch = re.search(r"#(\\d+)", message)\nif match:\n    print(match.group(1))',
      output: "914"
    },
    {
      title: "جایگزینی و نشانه‌ها",
      text: "re.sub بخش‌های منطبق را عوض می‌کند. در الگو \\s فضای سفید، . تقریباً هر نویسه و \\. نقطهٔ واقعی است. ^ و $ برای لنگر ابتدا و انتها کاربرد دارند. الگو فقط ساختار را می‌سنجد، بنابراین بررسی تقویمی تاریخ به اعتبارسنجی جدا نیاز دارد.",
      code: 'import re\n\ntext = "Python   is\\tfun"\nprint(re.sub(r"\\s+", " ", text))',
      output: "Python is fun"
    }
  ],
  exercise: {
    title: "اعتبارسنجی شناسهٔ کالا",
    task: "تابع valid_id را بنویس تا دقیقاً دو حرف بزرگ انگلیسی، یک خط تیره و سه رقم لاتین را بپذیرد. AB-123 درست و ab-123، AB-12 و متن x AB-123 نامعتبرند.",
    hint: "الگو را با [A-Z]{2} شروع کن و با re.fullmatch کل متن را بررسی کن.",
    starter: 'import re\n\ndef valid_id(value):\n    pass\n\nprint(valid_id(input("ID: ")))',
    solution: 'import re\n\ndef valid_id(value):\n    return re.fullmatch(r"[A-Z]{2}-[0-9]{3}", value) is not None\n\nprint(valid_id(input("ID: ")))'
  },
  quiz: [
    ["برای تطبیق الگو با تمام رشته کدام تابع مناسب است؟", ["re.search", "re.sub", "re.fullmatch"], 2, "fullmatch فقط زمانی نتیجه می‌دهد که تمام رشته منطبق باشد."],
    ["الگوی [0-9]{3} چند رقم لازم دارد؟", ["دقیقاً ۳", "دست‌کم ۳", "حداکثر ۳"], 0, "{3} تعداد دقیق تکرارها را تعیین می‌کند."]
  ]
},
{
  title: "برنامه‌نویسی شیءگرا", en: "Object-Oriented Programming", icon: "layers", color: "mint",
  minutes: 50, description: "با کلاس، شیء، متد و ویژگی داده‌ها و رفتار مرتبط با آن‌ها را کنار هم قرار بده.",
  lessons: [
    {
      title: "کلاس، نمونه و self",
      text: "کلاس قالب تعریف یک نوع است و هر بار فراخوانی کلاس یک نمونه می‌سازد. __init__ مقدار اولیهٔ ویژگی‌ها را تنظیم می‌کند. self همان نمونه‌ای است که متد روی آن اجرا می‌شود و هنگام فراخوانی متد خودکار فرستاده می‌شود.",
      code: 'class Timer:\n    def __init__(self, minutes):\n        self.minutes = minutes\n\n    def seconds(self):\n        return self.minutes * 60\n\ntimer = Timer(5)\nprint(timer.seconds())',
      output: "300"
    },
    {
      title: "کنترل ویژگی و نمایش شیء",
      text: "با property می‌توان مقدار را مثل یک ویژگی خواند و با setter قانون تغییر آن را تعریف کرد. در این مثال، انتساب در __init__ همان اعتبارسنجی setter را انجام می‌دهد. __str__ متن خوانایی برای print فراهم می‌کند.",
      code: 'class Task:\n    def __init__(self, title):\n        self.title = title\n\n    @property\n    def title(self):\n        return self._title\n\n    @title.setter\n    def title(self, value):\n        value = value.strip()\n        if not value:\n            raise ValueError("Title is required")\n        self._title = value\n\n    def __str__(self):\n        return self.title\n\nprint(Task("  Study Python  "))',
      output: "Study Python"
    },
    {
      title: "وراثت و متد کلاس",
      text: "زیرکلاس می‌تواند رفتار کلاس والد را به ارث ببرد یا تغییر دهد. super به پیاده‌سازی والد دسترسی می‌دهد. متد کلاس به‌جای نمونه، خود کلاس را با cls می‌گیرد و می‌تواند نمونه را از یک قالب دیگر بسازد.",
      code: 'class Event:\n    def __init__(self, name):\n        self.name = name\n\n    @classmethod\n    def from_text(cls, text):\n        return cls(text.strip())\n\nclass Workshop(Event):\n    def __str__(self):\n        return f"Workshop: {self.name}"\n\nprint(Workshop.from_text(" Python "))',
      output: "Workshop: Python"
    }
  ],
  exercise: {
    title: "سبد خرید با کلاس",
    task: "کلاس Cart را پیاده کن. هر سبد یک لیست قیمت مستقل دارد. add یک قیمت نامنفی اضافه می‌کند و برای قیمت منفی ValueError می‌دهد. total مجموع را برمی‌گرداند. با دو سبد امتحان کن که افزودن به اولی دومی را تغییر ندهد.",
    hint: "لیست را در __init__ روی self بساز تا هر نمونه لیست خودش را داشته باشد.",
    starter: 'class Cart:\n    def __init__(self):\n        pass\n\n    def add(self, price):\n        pass\n\n    def total(self):\n        pass',
    solution: 'class Cart:\n    def __init__(self):\n        self.prices = []\n\n    def add(self, price):\n        if price < 0:\n            raise ValueError("Price must be non-negative")\n        self.prices.append(price)\n\n    def total(self):\n        return sum(self.prices)'
  },
  quiz: [
    ["self در یک متد نمونه به چه چیزی اشاره می‌کند؟", ["نمونهٔ جاری", "فایل برنامه", "اولین متغیر سراسری"], 0, "متد از طریق self به وضعیت نمونه‌ای که روی آن اجرا شده دسترسی دارد."],
    ["print(obj) برای نمایش متنی شیء از کدام متد استفاده می‌کند؟", ["__init__", "__str__", "__name__"], 1, "__str__ نمایش خوانای شیء را تعیین می‌کند."]
  ]
},
{
  title: "مباحث تکمیلی", en: "Et Cetera", icon: "sparkle", color: "lavender",
  minutes: 50, description: "با ابزارهای پایتون برای نوشتن کد خواناتر و پردازش داده آشنا شو.",
  lessons: [
    {
      title: "مجموعه، درک لیست و enumerate",
      text: "set اعضای تکراری را حذف می‌کند. sorted ترتیب قابل‌پیش‌بینی می‌دهد. درک لیست می‌تواند انتخاب یا تبدیل عناصر را در یک عبارت بنویسد. enumerate شمارنده و مقدار را کنار هم می‌دهد.",
      code: 'scores = [90, 60, 90, 80]\npassing = sorted({score for score in scores if score >= 80})\nlabels = [f"{index}. {score}" for index, score in enumerate(passing, start=1)]\nprint(labels)',
      output: "['1. 80', '2. 90']"
    },
    {
      title: "راهنمای نوع، توضیح تابع و argparse",
      text: "راهنمای نوع به خواننده و ابزار بررسی ایستا مثل mypy می‌گوید چه مقداری انتظار می‌رود. پایتون عموماً آن را هنگام اجرا تحمیل نمی‌کند. docstring نخستین رشتهٔ داخل تابع است و رفتار آن را توضیح می‌دهد. argparse ورودی‌های خط فرمان و پیام راهنما را مدیریت می‌کند.",
      code: 'import argparse\n\ndef seconds(minutes: int) -> int:\n    """Convert minutes to seconds."""\n    return minutes * 60\n\nparser = argparse.ArgumentParser()\nparser.add_argument("minutes", type=int)\nargs = parser.parse_args()\nprint(seconds(args.minutes))',
      output: "> python time_cli.py 5\n300"
    },
    {
      title: "باز کردن مقادیر و تولیدکننده‌ها",
      text: "با * می‌توان عناصر یک دنباله را به آرگومان‌های موقعیتی تبدیل کرد و با ** جفت‌های دیکشنری را به آرگومان‌های نام‌دار داد. تابعی که yield دارد تولیدکننده می‌سازد و هر مقدار را هنگام نیاز محاسبه می‌کند. این روش برای داده‌های بزرگ یا تولید تدریجی مفید است.",
      code: 'def multiples(step, count):\n    for number in range(1, count + 1):\n        yield step * number\n\nconfig = {"step": 3, "count": 4}\nvalues = multiples(**config)\nprint(next(values))\nprint(list(values))',
      output: "3\n[6, 9, 12]"
    }
  ],
  exercise: {
    title: "پاک‌سازی و مرتب‌سازی برچسب‌ها",
    task: "تابع unique_tags را بنویس. برچسب‌ها را بدون فاصلهٔ ابتدا و انتها و با حروف کوچک، به‌صورت یکتا و مرتب برگردان. برچسب خالی را دور بینداز. برای [' Python ', 'react', '', 'python'] باید ['python', 'react'] بگیری.",
    hint: "ابتدا یک لیست از برچسب‌های تمیز بساز و سپس موارد خالی را در ساخت مجموعه کنار بگذار.",
    starter: 'def unique_tags(tags: list[str]) -> list[str]:\n    pass\n\nprint(unique_tags([" Python ", "react", "", "python"]))',
    solution: 'def unique_tags(tags: list[str]) -> list[str]:\n    cleaned = [tag.strip().lower() for tag in tags]\n    return sorted({tag for tag in cleaned if tag})\n\nprint(unique_tags([" Python ", "react", "", "python"]))'
  },
  quiz: [
    ["کدام نوع داده به‌طور طبیعی تکرارها را حذف می‌کند؟", ["list", "set", "str"], 1, "set هر عضو متمایز را یک بار نگه می‌دارد."],
    ["چرا از yield استفاده می‌کنیم؟", ["برای تولید یک مقدار در هر مرحله", "برای تبدیل رشته به عدد", "برای گرفتن خطا"], 0, "تولیدکننده می‌تواند تا زمان درخواست مقدار بعدی مکث کند."]
  ]
}
];
