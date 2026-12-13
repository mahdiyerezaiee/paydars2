function call(label, target, args, expected, options = {}) {
  return { kind: "call", label, target, args, input: args.map(String), expected, ...options }
}

function program(label, input, expected, options = {}) {
  return { kind: "program", label, input, expected, ...options }
}

export const exerciseTests = [
  [
    call("ساعت و دقیقه با هم", "total_minutes", [2, 15], 135),
    call("بدون ساعت", "total_minutes", [0, 45], 45),
    call("چند ساعت کامل", "total_minutes", [5, 0], 300),
    program("چاپ پاسخ برای کاربر", ["1", "7"], 67, { mode: "number" }),
  ],
  [
    call("زیر مرز ارسال رایگان", "shipping", [499], 50),
    call("دقیقاً روی مرز", "shipping", [500], 0),
    call("بالاتر از مرز", "shipping", [1200], 0),
    call("مبلغ منفی", "shipping", [-1], "Invalid"),
  ],
  [
    call("تکرار و حروف بزرگ", "count_words", ["cat Dog cat"], { cat: 2, dog: 1 }),
    call("فاصله‌های اضافه", "count_words", ["  SUN  sun  Moon  "], { sun: 2, moon: 1 }),
    call("جملهٔ خالی", "count_words", [""], {}),
    call("خط جدید و تب به‌عنوان فاصله", "count_words", ["tea\ncoffee\ttea"], { tea: 2, coffee: 1 }, { input: ["tea coffee tea"] }),
  ],
  [
    program("تقسیم عادی", ["10", "2"], 5, { mode: "number" }),
    program("پاسخ اعشاری منفی", ["-9", "2"], -4.5, { mode: "number" }),
    program("صفر و درخواست دوباره", ["10", "0", "15", "3"], 5, { mode: "number", retry: true }),
    program("ورودی غیرعددی و درخواست دوباره", ["10", "abc", "7", "2"], 3.5, { mode: "number", retry: true }),
  ],
  [
    program("فقط یک گزینه", [], "tea", { argv: ["tea"] }),
    program("چند گزینه برای انتخاب", [], ["tea", "coffee", "water"], { argv: ["tea", "coffee", "water"], mode: "choice" }),
    program("خط فرمان بدون گزینه", [], "پیام راهنمای استفاده", { argv: [], mode: "usage" }),
  ],
  [
    { kind: "test-functions", label: "تابع تبدیل درست", variant: "correct", inputLabel: "اجرای دست‌کم دو تابع تست روی تبدیل درست", expectedLabel: "همهٔ تست‌ها قبول شوند" },
    { kind: "test-functions", label: "تشخیص اشتباه در محاسبهٔ ساعت", variant: "ignore-hours", inputLabel: "برای ساعت مثبت، تابع فقط دقیقه را برمی‌گرداند", expectedLabel: "دست‌کم یک تست این خطا را بگیرد" },
    { kind: "test-functions", label: "تشخیص اشتباه برای صفر ساعت", variant: "zero-hours", inputLabel: "با صفر ساعت، تابع همیشه صفر برمی‌گرداند", expectedLabel: "دست‌کم یک تست این خطا را بگیرد" },
  ],
  [
    call("جمع دو هزینه", "total_expenses", ["expenses.csv"], 50, { fixture: "item,amount\nTea,30\nBread,20\n", inputLabel: "item,amount\nTea,30\nBread,20" }),
    call("جمع چند ردیف و ستون نقل‌قول‌دار", "total_expenses", ["expenses.csv"], 110, { fixture: 'item,amount\n"Tea, large",25\nBread,40\nMilk,45\n', inputLabel: 'item,amount\n"Tea, large",25\nBread,40\nMilk,45' }),
    call("فایل با سرستون و بدون هزینه", "total_expenses", ["expenses.csv"], 0, { fixture: "item,amount\n", inputLabel: "item,amount" }),
  ],
  [
    call("شناسهٔ معتبر", "valid_id", ["AB-123"], true),
    call("حروف کوچک", "valid_id", ["ab-123"], false),
    call("رقم کمتر از حد لازم", "valid_id", ["AB-12"], false),
    call("متن اضافه پیش از شناسه", "valid_id", ["x AB-123"], false),
    call("رقم غیرلاتین", "valid_id", ["AB-۱۲۳"], false),
  ],
  [
    { kind: "cart", label: "سبد خالی", variant: "empty", inputLabel: "Cart().total()", expected: 0 },
    { kind: "cart", label: "جمع چند قیمت", variant: "sum", inputLabel: "add(20), add(15.5), add(0), total()", expected: 35.5 },
    { kind: "cart", label: "خطای قیمت منفی", variant: "negative", inputLabel: "Cart().add(-1)", expectedLabel: "ValueError" },
    { kind: "cart", label: "استقلال دو سبد", variant: "separate", inputLabel: "first.add(30), second.total()", expected: 0 },
  ],
  [
    call("پاک‌سازی و حذف تکرار", "unique_tags", [[" Python ", "react", "", "python"]], ["python", "react"]),
    call("ترتیب الفبایی", "unique_tags", [["Zebra", " alpha ", "Beta"]], ["alpha", "beta", "zebra"]),
    call("همهٔ برچسب‌ها خالی‌اند", "unique_tags", [["  ", "", "\t"]], []),
    call("فهرست خالی", "unique_tags", [[]], []),
  ],
]
