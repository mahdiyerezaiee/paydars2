import { firstWeeks } from "./weeks-a.js"
import { lastWeeks } from "./weeks-b.js"
import { extraLessons } from "./extra-lessons.js"
import hero from "./hero.webp"
import { exerciseTests } from "./exercise-tests.js"
import { PythonRunner } from "../../runtime/python/runner.jsx"
import { ExerciseChecker } from "../../runtime/python/checker.jsx"
import { Highlight } from "../../runtime/python/highlight.jsx"


const courseUrl = "https://cs50.harvard.edu/python/"
const projectUrl = courseUrl + "project/"

const milestones = [
  ["دامنهٔ پروژه را مشخص کن", "یک دفتر مطالعه بساز که زمان هر جلسه را ثبت کند و مجموع دقیقه‌های هر موضوع را گزارش دهد. سه فرمان برای ثبت، فهرست و گزارش تعریف کن."],
  ["منطق را به تابع‌های مستقل تقسیم کن", "در project.py تابع main و دست‌کم سه تابع دیگر در سطح فایل بنویس. برای نمونه parse_minutes، load_sessions و summarize فرمت ورودی، ذخیره‌سازی و گزارش را مدیریت می‌کنند."],
  ["ذخیره‌سازی و رابط خط فرمان را اضافه کن", "فهرست را در CSV ذخیره کن. اگر فایل هنوز وجود ندارد، فهرست خالی بده. تعداد دقیقه‌ها باید عدد صحیح مثبت باشد. ابتدا مسیر ثبت و گزارش را با فایل آزمایشی بررسی کن."],
  ["برای سه تابع تست بنویس", "تست‌ها را در test_project.py بگذار و نام هر تست را با test_ و نام تابع آغاز کن. حالت نامعتبر، دادهٔ خالی و چند جلسه با موضوع یکسان را پوشش بده. از پوشهٔ پروژه python -m pytest را اجرا کن."],
  ["پروژه را مستند و معرفی کن", "در README.md هدف، فایل‌ها، نحوهٔ اجرا و نمونهٔ استفاده را بنویس. بسته‌های موردنیاز را در requirements.txt ثبت کن. برای تحویل رسمی، مراحل معرفی و ارسال را از صفحهٔ پروژهٔ هاروارد دنبال کن."]
]

const projectStarter = 'def main():\n    # Read a command and call a helper.\n    pass\n\n\ndef parse_minutes(text):\n    """Return a positive number of minutes."""\n    pass\n\n\ndef load_sessions(path):\n    """Read sessions from a CSV file."""\n    pass\n\n\ndef summarize(sessions):\n    """Return total minutes per subject."""\n    pass\n\n\nif __name__ == "__main__":\n    main()'


const exerciseRunOptions = {
  0: { initialInput: "2\n15" },
  1: { initialInput: "499" },
  2: { initialInput: "cat Dog cat" },
  3: { initialInput: "10\n2" },
  4: { initialArgs: "tea\ncoffee" },
  5: { initialPytest: true, initialFiles: [{ name: "time_converter.py", content: "def total_minutes(hours, minutes):\n    return hours * 60 + minutes\n" }] },
  6: { initialFiles: [{ name: "expenses.csv", content: "item,amount\nTea,30\nBread,20\n" }] },
  7: { initialInput: "AB-123" },
}

const exampleRunOptions = {
  "0-0": { initialInput: "Sara" },
  "2-1": { initialInput: "no\nyes" },
  "3-1": { initialInput: "abc" },
  "3-2": { initialInput: "-1\n8" },
  "4-1": { initialArgs: "Sara" },
  "4-3": { initialFiles: [{ name: "conversions.py", content: "def minutes_to_seconds(minutes):\n    return minutes * 60\n" }] },
  "5-1": { initialPytest: true, initialFiles: [{ name: "prices.py", content: "def discount(price, percent):\n    return price * (100 - percent) / 100\n" }] },
  "5-2": { initialPytest: true },
  "9-1": { initialArgs: "5" },
}

const weeks = [...firstWeeks, ...lastWeeks].map((week, number) => ({
  ...week,
  id: number,
  number,
  lessons: [...week.lessons, ...(extraLessons[number] ?? [])].map((lesson, index) => {
    const runOptions = exampleRunOptions[number + "-" + index]
    return {
      ...lesson,
      file: { filename: runOptions?.initialPytest ? "test_example.py" : "example.py", starter: lesson.code, runOptions },
    }
  }),
  exercise: {
    ...week.exercise,
    file: {
      filename: number === 5 ? "test_time_converter.py" : number === 4 ? "pick.py" : "week_" + number + ".py",
      starter: week.exercise.starter,
      runOptions: exerciseRunOptions[number],
      checks: exerciseTests[number],
    },
  },
  reference: { url: courseUrl + "weeks/" + number + "/", label: "درس و تمرین رسمی هاروارد" },
}))

weeks[0].help = {
  title: "چطور اولین برنامه را اجرا کنم؟",
  text: "زیر مثال اول «ویرایش و اجرای این مثال» را باز کن. در بخش ورودی برنامه نامت را بنویس و «اجرای کد» را بزن. نتیجه را زیر دکمه می‌بینی. بعد متن داخل print() را تغییر بده و دوباره امتحان کن.",
  reference: { url: courseUrl + "weeks/0/", label: "راهنمای محیط برنامه‌نویسی در درس هاروارد" },
}

export default {
  id: "python",
  title: "آموزش پایتون",
  seoTitle: "آموزش پایتون مقدماتی به فارسی با تمرین و پروژه",
  shortTitle: "CS50P",
  icon: "code",
  color: "mint",
  description: "از اولین خط کد تا پروژهٔ پایانی، قدم‌به‌قدم با سرفصل‌های دورهٔ CS50P هاروارد.",
  language: { name: "پایتون", label: "Python" },
  hero: { lead: "پایتون را با", emphasis: "نوشتن کد", tail: "یاد بگیر.", image: hero, startLabel: "شروع از هفتهٔ صفر" },
  reference: { url: courseUrl, label: "دورهٔ اصلی در هاروارد", credit: "بر اساس سرفصل‌های CS50P هاروارد" },
  storage: {
    key: "pylearn.cs50p.v1",
    exerciseKey: (weekId) => String(weekId),
    exampleKey: (weekId, lessonId) => "example-" + weekId + "-" + lessonId,
  },
  runtime: { Runner: PythonRunner, Checker: ExerciseChecker, Highlight },
  weeks,
  playground: {
    title: "محیط اجرای پایتون",
    actionLabel: "اجرای پایتون",
    description: "کدت را بنویس و خروجی یا پیام خطا را همین‌جا ببین.",
    file: { filename: "playground.py", starter: 'print("سلام، پایتون!")' },
  },
  project: {
    title: "دفتر ثبت مطالعه",
    description: "یک برنامهٔ خط فرمان برای ثبت و گزارش زمان مطالعه بساز.",
    summary: "یک برنامهٔ پایتون از ایده تا تست و مستندسازی بساز.",
    milestones,
    file: { filename: "project.py", starter: projectStarter },
    reference: { url: projectUrl, label: "شرایط و مراحل تحویل در هاروارد" },
  },
}
