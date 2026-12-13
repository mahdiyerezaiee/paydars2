
export const firstWeeks = [
{
  title: "توابع و متغیرها", en: "Functions & Variables", icon: "code", color: "mint",
  minutes: 35, description: "اولین برنامه‌ات را بنویس. ورودی بگیر، با عدد و متن کار کن و تابع خودت را بساز.",
  lessons: [
    {
      title: "ورودی، متغیر و متن",
      text: "پایتون دستورات را به‌ترتیب اجرا می‌کند. تابع input برنامه را تا ورود کاربر متوقف می‌کند و یک رشته (str) برمی‌گرداند. علامت = مقدار سمت راست را به نام سمت چپ نسبت می‌دهد. strip فاصله‌های ابتدا و انتهای رشته را حذف می‌کند. در یک f-string، مقدار داخل آکولادها در متن قرار می‌گیرد.",
      code: 'name = input("Name: ").strip()\nprint(f"Hello, {name}!")',
      output: "Name: Sara\nHello, Sara!"
    },
    {
      title: "عدد صحیح، اعشاری و عملگرها",
      text: "int برای عدد صحیح و float برای عدد اعشاری است. پیش از جمع کردن ورودی‌ها، متن آن‌ها را تبدیل کن. / تقسیم معمولی است، // خارج‌قسمت را به پایین گرد می‌کند و % باقی‌مانده را می‌دهد. قالب .2f عدد را با دو رقم اعشار نمایش می‌دهد.",
      code: 'price = float("125.5")\nquantity = int("3")\nprint(f"{price * quantity:.2f}")\nprint(125 // 60, 125 % 60)',
      output: "376.50\n2 5"
    },
    {
      title: "تعریف تابع و مقدار برگشتی",
      text: "با def تابع تعریف می‌کنی و بدنه را چهار فاصله جلوتر می‌نویسی. پارامتر نامی است که در بدنه به آن دسترسی داری. آرگومان مقداری است که هنگام فراخوانی می‌فرستی. return نتیجه را به محل فراخوانی برمی‌گرداند تا بتوانی از آن در محاسبهٔ دیگری استفاده کنی. توضیح‌هایی که با # شروع می‌شوند اجرا نمی‌شوند.",
      code: 'def total_minutes(hours, minutes=0):\n    return hours * 60 + minutes\n\ntrip = total_minutes(2, 15)\nprint(trip + 10)',
      output: "145"
    }
  ],
  exercise: {
    title: "تبدیل ساعت و دقیقه",
    task: "از کاربر ساعت و دقیقه را جداگانه بگیر. تابع total_minutes را بنویس و مجموع دقیقه‌ها را چاپ کن. ورودی‌های ۲ و ۱۵ باید ۱۳۵ و ورودی‌های ۰ و ۴۵ باید ۴۵ بدهند.",
    hint: "ابتدا هر ورودی را با int تبدیل کن. هر ساعت برابر ۶۰ دقیقه است.",
    starter: 'def total_minutes(hours, minutes):\n    # Write your calculation here\n    pass\n\nhours = int(input("Hours: "))\nminutes = int(input("Minutes: "))\nprint(total_minutes(hours, minutes))',
    solution: 'def total_minutes(hours, minutes):\n    return hours * 60 + minutes\n\nhours = int(input("Hours: "))\nminutes = int(input("Minutes: "))\nprint(total_minutes(hours, minutes))'
  },
  quiz: [
    ["خروجی print(\"2\" + \"3\") چیست؟", ["5", "23", "خطا"], 1, "عملگر + دو رشته را به هم می‌چسباند."],
    ["برای استفاده از نتیجهٔ یک تابع در محاسبه‌ای دیگر، داخل تابع از چه چیزی استفاده می‌کنی؟", ["input", "print", "return"], 2, "return مقدار را به فراخواننده می‌دهد."]
  ]
},
{
  title: "شرط‌ها", en: "Conditionals", icon: "branch", color: "lavender",
  minutes: 35, description: "با مقایسه، منطق بولی و دستور if به برنامه‌ات تصمیم‌گیری یاد بده.",
  lessons: [
    {
      title: "مقایسه و انتخاب شاخه",
      text: "عبارت‌هایی مانند score >= 90 به True یا False ارزیابی می‌شوند. == برای مقایسهٔ برابری و = برای مقداردهی است. در زنجیرهٔ if و elif، اولین شاخهٔ درست اجرا می‌شود. else وقتی اجرا می‌شود که شرط‌های پیش از آن برقرار نباشند.",
      code: 'score = 82\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
      output: "B"
    },
    {
      title: "شرط‌های ترکیبی و مقدار بولی",
      text: "and نیاز دارد هر دو شرط درست باشند. or با درست بودن دست‌کم یکی برقرار می‌شود. not مقدار بولی را وارونه می‌کند. یک تابع می‌تواند خودِ نتیجهٔ مقایسه را برگرداند. در پایتون، 0 <= x <= 100 معادل ترکیب دو مقایسهٔ مربوط با and است.",
      code: 'def is_valid_score(score):\n    return 0 <= score <= 100\n\nprint(is_valid_score(100))\nprint(is_valid_score(-1))\nprint(8 % 2 == 0)',
      output: "True\nFalse\nTrue"
    },
    {
      title: "انتخاب بر اساس مقدار با match",
      text: "برای دسته‌بندی مقدارهای ثابت، match در Python 3.10 به بعد قابل‌استفاده است. | چند الگو را در یک شاخه جا می‌دهد و case _ شاخهٔ پیش‌فرض است. برای مقایسهٔ بازه‌ها، if خواناتر است.",
      code: 'day = "sat"\nmatch day:\n    case "sat" | "sun":\n        print("Weekend")\n    case _:\n        print("Weekday")',
      output: "Weekend"
    }
  ],
  exercise: {
    title: "هزینهٔ ارسال",
    task: "تابع shipping را بنویس. مبلغ منفی باید پیام Invalid بدهد. سفارش ۵۰۰ و بالاتر ارسال رایگان دارد و بقیه ۵۰ واحد هزینهٔ ارسال دارند. با ۴۹۹، ۵۰۰ و منفی ۱ آزمایش کن.",
    hint: "ابتدا ورودی نامعتبر را بررسی کن و حواست به >= در مرز ۵۰۰ باشد.",
    starter: 'def shipping(total):\n    pass\n\nprint(shipping(int(input("Order total: "))))',
    solution: 'def shipping(total):\n    if total < 0:\n        return "Invalid"\n    if total >= 500:\n        return 0\n    return 50\n\nprint(shipping(int(input("Order total: "))))'
  },
  quiz: [
    ["عبارت 10 <= 10 چه مقداری دارد؟", ["False", "True", "10"], 1, "عملگر <= برابری را هم می‌پذیرد."],
    ["در زنجیرهٔ if و elif، اگر هر دو شرط True باشند کدام شاخه اجرا می‌شود؟", ["اولی", "دومی", "هر دو"], 0, "فقط اولین شاخه‌ای که شرطش برقرار است اجرا می‌شود."]
  ]
},
{
  title: "حلقه‌ها", en: "Loops", icon: "repeat", color: "peach",
  minutes: 45, description: "تکرار را به برنامه بسپار و داده‌ها را با لیست و دیکشنری سامان بده.",
  lessons: [
    {
      title: "حلقهٔ for و range",
      text: "for روی اعضای یک مجموعه یا بازه حرکت می‌کند. range(1, 4) اعداد ۱ تا ۳ را تولید می‌کند. می‌توانی یک متغیر جمع‌شونده پیش از حلقه بسازی و در هر دور آن را تغییر بدهی.",
      code: 'total = 0\nfor number in range(1, 4):\n    total += number\nprint(total)',
      output: "6"
    },
    {
      title: "while، توقف و رد کردن یک دور",
      text: "while تا وقتی شرط درست است اجرا می‌شود. در حلقهٔ اعتبارسنجی ورودی، break می‌تواند بعد از ورودی قابل‌قبول از حلقه خارج شود. continue بقیهٔ دور جاری را رد می‌کند و به دور بعدی می‌رود.",
      code: 'while True:\n    answer = input("Type yes: ").strip().lower()\n    if answer != "yes":\n        continue\n    break\nprint("Ready")',
      output: "Type yes: no\nType yes: YES\nReady"
    },
    {
      title: "لیست، دیکشنری و حلقهٔ تودرتو",
      text: "لیست دنباله‌ای مرتب است و شماره‌گذاری اعضایش از صفر شروع می‌شود. دیکشنری مقدار را با کلید پیدا می‌کند. items جفت‌های کلید و مقدار را می‌دهد. اگر مقدار خودش فهرست باشد، حلقهٔ دوم می‌تواند اعضای آن را بخواند.",
      code: 'groups = {"A": ["Sara", "Nima"], "B": ["Mina"]}\nfor group, names in groups.items():\n    for name in names:\n        print(group, name)',
      output: "A Sara\nA Nima\nB Mina"
    }
  ],
  exercise: {
    title: "شمارش کلمات",
    task: "تابع count_words را بساز. جمله را به حروف کوچک تبدیل کن و با split کلماتش را جدا کن. دیکشنری تعداد تکرار هر کلمه را برگردان. برای cat Dog cat باید cat دو بار و dog یک بار ثبت شود. می‌توانی علائم نگارشی را در این تمرین جزئی از کلمه در نظر بگیری.",
    hint: "dict.get(word, 0) برای کلیدی که هنوز نداری صفر برمی‌گرداند.",
    starter: 'def count_words(sentence):\n    counts = {}\n    # Count each word\n    return counts\n\nprint(count_words(input("Sentence: ")))',
    solution: 'def count_words(sentence):\n    counts = {}\n    for word in sentence.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\nprint(count_words(input("Sentence: ")))'
  },
  quiz: [
    ["range(4) چند مقدار می‌دهد؟", ["۳", "۵", "۴"], 2, "از صفر شروع می‌شود و پیش از چهار می‌ایستد."],
    ["کدام دستور کل حلقه را تمام می‌کند؟", ["break", "continue", "range"], 0, "break از نزدیک‌ترین حلقه خارج می‌شود."]
  ]
},
{
  title: "مدیریت خطاها", en: "Exceptions", icon: "alert", color: "yellow",
  minutes: 35, description: "خطاهای زمان اجرا را بخوان و با try و except ورودی نامعتبر را مدیریت کن.",
  lessons: [
    {
      title: "خواندن پیام خطا",
      text: "SyntaxError هنگام خواندن کدی با ساختار نامعتبر رخ می‌دهد. در مقابل، ValueError می‌تواند هنگام اجرای کدِ از نظر نحو معتبر رخ دهد. در traceback ابتدا آخرین خط و نوع استثنا را بخوان و سپس خطی را پیدا کن که خطا از آن آمده است.",
      code: 'print(int("abc"))',
      output: "ValueError: invalid literal for int() with base 10: 'abc'"
    },
    {
      title: "گرفتن استثنای مشخص",
      text: "کدی که ممکن است خطای مورد انتظار بدهد را در try بگذار. except نوع مشخصی از خطا را می‌گیرد. else فقط در صورت موفقیت try اجرا می‌شود و finally برای کارهایی است که هنگام خروج باید انجام شوند. کوچک نگه‌داشتن try پیدا کردن محل خطا را ساده می‌کند.",
      code: 'try:\n    age = int(input("Age: "))\nexcept ValueError:\n    print("Enter a whole number.")\nelse:\n    print(age + 1)',
      output: "Age: abc\nEnter a whole number."
    },
    {
      title: "درخواست دوباره و raise",
      text: "حلقه می‌تواند پس از خطا دوباره ورودی بگیرد. اگر ورودی عدد باشد ولی قانون برنامه را نقض کند، می‌توانی با raise خطایی روشن گزارش کنی. مثلاً در برنامهٔ ثبت امتیاز، امتیاز منفی یک عدد معتبر است ولی برای این تابع قابل‌قبول نیست.",
      code: 'def parse_score(text):\n    score = int(text)\n    if score < 0:\n        raise ValueError("Score must be non-negative")\n    return score\n\nwhile True:\n    try:\n        score = parse_score(input("Score: "))\n    except ValueError as error:\n        print(error)\n    else:\n        break\nprint(score)',
      output: "Score: -1\nScore must be non-negative\nScore: 8\n8"
    }
  ],
  exercise: {
    title: "تقسیم با ورودی مطمئن",
    task: "دو عدد صحیح بگیر و تقسیمشان کن. اگر ورودی عدد صحیح نبود یا مخرج صفر بود، پیام مناسب بده و هر دو عدد را دوباره درخواست کن.",
    hint: "int می‌تواند ValueError و تقسیم بر صفر می‌تواند ZeroDivisionError ایجاد کند.",
    starter: 'while True:\n    # Read two integers and handle both errors\n    break',
    solution: 'while True:\n    try:\n        numerator = int(input("Numerator: "))\n        denominator = int(input("Denominator: "))\n        result = numerator / denominator\n    except ValueError:\n        print("Enter whole numbers.")\n    except ZeroDivisionError:\n        print("Denominator cannot be zero.")\n    else:\n        print(result)\n        break'
  },
  quiz: [
    ["کدام خطا معمولاً از int(\"abc\") می‌آید؟", ["ValueError", "SyntaxError", "ZeroDivisionError"], 0, "رشته مقدار مناسبی برای ساخت عدد صحیح ندارد."],
    ["در try/except/else چه زمانی else اجرا می‌شود؟", ["وقتی خطا مدیریت شد", "وقتی try بدون خطا تمام شد", "همیشه"], 1, "else مسیر اجرای موفق try است."]
  ]
},
{
  title: "کتابخانه‌ها", en: "Libraries", icon: "package", color: "mint",
  minutes: 40, description: "از ماژول‌های استاندارد و بسته‌های بیرونی برای ساخت برنامه‌های کاربردی‌تر استفاده کن.",
  lessons: [
    {
      title: "ماژول‌های استاندارد و import",
      text: "ماژول فایلی حاوی کد پایتون است. با import به نام‌های تعریف‌شده در ماژول دسترسی پیدا می‌کنی. statistics همراه پایتون نصب می‌شود. random برای انتخاب یا به‌هم‌زدن ترتیب عناصر مفید است و خروجی آن می‌تواند بین اجراها فرق کند.",
      code: 'from statistics import mean\nimport random\n\nprint(mean([12, 15, 18]))\nprint(random.choice(["heads", "tails"]))',
      output: "15\nheads"
    },
    {
      title: "آرگومان خط فرمان و نقطهٔ شروع",
      text: "sys.argv فهرستی از آرگومان‌های خط فرمان است. خانهٔ صفر نام فایل است. پیش از استفاده از خانهٔ یک طول فهرست را بررسی کن. شرط __name__ باعث می‌شود main هنگام اجرای مستقیم فایل صدا زده شود و وقتی فایل را از برنامهٔ دیگری وارد می‌کنی اجرا نشود.",
      code: 'import sys\n\ndef main():\n    if len(sys.argv) != 2:\n        sys.exit("Usage: python greet.py NAME")\n    print(f"Hello, {sys.argv[1]}!")\n\nif __name__ == "__main__":\n    main()',
      output: "> python greet.py Sara\nHello, Sara!"
    },
    {
      title: "بستهٔ بیرونی، API و JSON",
      text: "requests را با python -m pip install requests نصب می‌کنی. API داده را با قالبی مانند JSON برمی‌گرداند. پس از بررسی وضعیت پاسخ، response.json آن را به ساختارهای پایتون تبدیل می‌کند. این مثال برای اجرا به اینترنت نیاز دارد و دادهٔ آزمایشی ثابت را می‌خواند.",
      code: 'import requests\n\nurl = "https://jsonplaceholder.typicode.com/todos/1"\nresponse = requests.get(url, timeout=10)\nresponse.raise_for_status()\ntodo = response.json()\nprint(todo["id"], todo["completed"])',
      output: "1 False"
    }
  ],
  exercise: {
    title: "انتخاب یک گزینه از ترمینال",
    task: "برنامهٔ pick.py چیزی مثل python pick.py tea coffee را بپذیرد و یکی از گزینه‌ها را تصادفی چاپ کند. وقتی گزینه‌ای داده نشده، راهنمای استفاده را چاپ کند.",
    hint: "با sys.argv[1:] فهرست بدون نام فایل را بگیر و از random.choice استفاده کن.",
    starter: 'import random\nimport sys\n\ndef main():\n    pass\n\nif __name__ == "__main__":\n    main()',
    solution: 'import random\nimport sys\n\ndef main():\n    options = sys.argv[1:]\n    if not options:\n        sys.exit("Usage: python pick.py OPTION [OPTION ...]")\n    print(random.choice(options))\n\nif __name__ == "__main__":\n    main()'
  },
  quiz: [
    ["خانهٔ صفر sys.argv معمولاً چیست؟", ["تعداد آرگومان‌ها", "نام یا مسیر فایل برنامه", "اولین گزینهٔ کاربر"], 1, "اولین گزینهٔ کاربر از اندیس یک شروع می‌شود."],
    ["کدام ماژول همراه پایتون می‌آید؟", ["requests", "pytest", "statistics"], 2, "statistics بخشی از کتابخانهٔ استاندارد است."]
  ]
}
];
