export const extraLessons = {
  0: [
    {
      title: "متد رشته، آرگومان نام‌دار و محدودهٔ متغیر",
      text: "متد تابعی است که روی یک مقدار صدا زده می‌شود. title کلمات یک رشته را برای نمایش آماده می‌کند و split رشته را به کلمات می‌شکند. در print با sep فاصلهٔ بین خروجی‌ها و با end انتهای خروجی را تغییر بده. متغیر تعریف‌شده درون تابع معمولاً فقط در همان تابع در دسترس است.",
      code: 'def show_name(raw_name):\n    first, last = raw_name.strip().title().split()\n    print(last, first, sep=", ", end="!\\n")\n\nshow_name("  sara karimi  ")',
      output: "Karimi, Sara!"
    }
  ],
  2: [
    {
      title: "پیمایش با اندیس و ساخت خروجی",
      text: "len تعداد اعضا را می‌دهد. range(len(items)) اندیس‌هایی تولید می‌کند که می‌توانی با آن‌ها از لیست عضو بخوانی. اگر هر ردیف شکل یکسانی دارد، ضرب رشته در عدد متن ردیف را تکرار می‌کند.",
      code: 'labels = ["Read", "Write", "Test"]\nfor index in range(len(labels)):\n    print(f"{index + 1}. {labels[index]}")\nfor row in range(3):\n    print("*" * (row + 1))',
      output: "1. Read\n2. Write\n3. Test\n*\n**\n***"
    }
  ],
  4: [
    {
      title: "نوشتن ماژول خودت",
      text: "تعریف minutes_to_seconds را در conversions.py قرار بده و دو خط انتهایی را در app.py جداگانه بنویس. پایتون می‌تواند تابع را از فایل هم‌پوشه وارد کند. اگر فایل را به‌عنوان ماژول وارد می‌کنی، کدهای تعاملی را زیر شرط __name__ بگذار.",
      code: '# conversions.py\ndef minutes_to_seconds(minutes):\n    return minutes * 60\n\n# app.py\nfrom conversions import minutes_to_seconds\nprint(minutes_to_seconds(3))',
      output: "180"
    }
  ],
  6: [
    {
      title: "مرتب‌سازی ردیف‌ها بر اساس یک ستون",
      text: "sorted فهرست مرتب‌شدهٔ تازه‌ای می‌سازد. با key تعیین می‌کنی که از هر ردیف کدام مقدار برای مقایسه استفاده شود. lambda یک تابع کوتاه است. مقادیر عددی خوانده‌شده از CSV را تبدیل کن تا مرتب‌سازی عددی انجام شود.",
      code: 'rows = [{"item": "Tea", "amount": "10"}, {"item": "Bread", "amount": "2"}]\nfor row in sorted(rows, key=lambda row: int(row["amount"])):\n    print(row["item"])',
      output: "Bread\nTea"
    }
  ],
  7: [
    {
      title: "گروه نام‌دار و پرچم‌های تطبیق",
      text: "با (?P<name>...) یک گروه نام‌دار تعریف می‌کنی و با group نام گروه را می‌خوانی. پرچم re.IGNORECASE اجازه می‌دهد حروف بزرگ و کوچک بدون تفاوت تطبیق پیدا کنند. از | برای انتخاب میان دو الگو استفاده کن.",
      code: 'import re\n\npattern = r"(?:task|job) (?P<id>[0-9]+)"\nmatch = re.fullmatch(pattern, "JOB 42", flags=re.IGNORECASE)\nif match:\n    print(match.group("id"))',
      output: "42"
    }
  ],
  8: [
    {
      title: "متد ایستا و رفتار عملگرها",
      text: "متد ایستا آرگومان self یا cls دریافت نمی‌کند و برای کمکی که به وضعیت کلاس یا نمونه احتیاج ندارد قابل‌استفاده است. با __add__ می‌توانی جمع دو نمونه از نوع خودت را تعریف کنی. برای نوعی که تابع بلد نیست جمع کند، NotImplemented برگردان.",
      code: 'class Duration:\n    def __init__(self, minutes):\n        self.minutes = minutes\n\n    @staticmethod\n    def hours_to_minutes(hours):\n        return hours * 60\n\n    def __add__(self, other):\n        if not isinstance(other, Duration):\n            return NotImplemented\n        return Duration(self.minutes + other.minutes)\n\nfirst = Duration(Duration.hours_to_minutes(1))\nprint((first + Duration(15)).minutes)',
      output: "75"
    }
  ],
  9: [
    {
      title: "آرگومان‌های متغیر و پردازش مجموعه‌ها",
      text: "پارامتر *args آرگومان‌های موقعیتی اضافه را در یک تاپل می‌گیرد و **kwargs آرگومان‌های نام‌دار اضافه را در یک دیکشنری می‌گیرد. map یک تابع را برای عناصر به کار می‌برد و filter عنصرهای عبوری از یک شرط را نگه می‌دارد. یک درک دیکشنری می‌تواند کلید و مقدار را از هر عضو محاسبه کند.",
      code: 'def show_scores(*scores, **options):\n    numbers = map(int, scores)\n    passing = filter(lambda score: score >= options["minimum"], numbers)\n    return {position: score for position, score in enumerate(passing, start=1)}\n\nprint(show_scores("90", "50", "80", minimum=75))',
      output: "{1: 90, 2: 80}"
    },
    {
      title: "بازگشت و شرط توقف",
      text: "تابع بازگشتی خودش را با مسئله‌ای کوچک‌تر صدا می‌زند. برای متوقف شدن، یک حالت پایه تعریف کن که بدون فراخوانی دوباره جواب بدهد. این مثال فقط برای عدد صحیح نامنفی تعریف شده است. برای ورودی بزرگ، حلقه از محدودیت عمق فراخوانی دور می‌ماند.",
      code: 'def factorial(n):\n    if n < 0:\n        raise ValueError("n must be non-negative")\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))',
      output: "24"
    }
  ]
}
