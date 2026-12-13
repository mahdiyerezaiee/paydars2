import { foundations } from "./foundations.js"
import { collaboration } from "./collaboration.js"
import { advanced } from "./advanced.js"

const sourceUrl = "https://www.w3schools.com/git/"

function source(page, label) {
  return { url: sourceUrl + page, label }
}

const weeks = [...foundations, ...collaboration, ...advanced].map((week, index) => ({
  ...week,
  number: index + 1,
  lessons: week.lessons.map(({ source: page, ...lesson }) => ({
    ...lesson,
    reference: source(page, "مطالعه در W3Schools"),
  })),
}))

weeks[0].help = {
  title: "دستورهای گیت را کجا تمرین کنم؟",
  text: "Git را نصب کن و تمرین‌ها را در ترمینال، داخل یک پوشهٔ مخصوص یادگیری انجام بده. در ویندوز می‌توانی از Git Bash استفاده کنی. در مثال‌های هفتهٔ اول، مخزن git-lab و فایل README.md را برای استفاده در هفته‌های بعد بساز. برای امتحان کردن دستورهای پایه بدون نصب هم می‌توانی ترمینال آموزشی W3Schools را باز کنی. مثال‌های GitHub به یک مخزن آزمایشی و دسترسی به حساب خودت نیاز دارند.",
  reference: source("git_compiler.asp", "ترمینال آموزشی Git در W3Schools"),
}

export default {
  id: "git",
  title: "آموزش گیت و GitHub",
  seoTitle: "آموزش گیت و گیت‌هاب (Git و GitHub) به فارسی",
  shortTitle: "Git",
  icon: "branch",
  color: "peach",
  description: "از اولین کامیت تا همکاری روی GitHub، حل تعارض و بازیابی تغییرات. بر پایهٔ سرفصل‌های Git در W3Schools.",
  language: { name: "خط فرمان", label: "Shell" },
  hero: { lead: "گیت را با یک", emphasis: "مخزن واقعی", tail: "یاد بگیر." },
  reference: {
    ...source("", "آموزش Git در W3Schools"),
    credit: "بر پایهٔ سرفصل‌های Git در W3Schools",
  },
  weeks,
  project: {
    title: "دفترچهٔ فرمان‌های گیت",
    description: "یک مخزن برای یادداشت‌های خودت بساز و مسیر یک تغییر را از شاخهٔ محلی تا درخواست ادغام و انتشار دنبال کن.",
    summary: "با یک مخزن تمرینی، شاخه بساز، درخواست ادغام باز کن و نسخهٔ اول را برچسب بزن.",
    milestones: [
      ["مخزن محلی را آماده کن", "در یک پوشهٔ جدید مخزن بساز. در README.md هدف دفترچه را بنویس، .gitignore را اضافه کن و اولین کامیت را بساز."],
      ["یک تغییر مستقل بساز", "روی شاخهٔ docs/first-guide راهنمای git status و git diff را اضافه کن. قبل از کامیت، تغییرات مرحله‌بندی‌شده را بررسی کن."],
      ["مسیر بازبینی را تمرین کن", "مخزن آزمایشی خودت را در GitHub وصل کن، شاخه را بفرست و یک Pull Request به main باز کن. در توضیح آن خلاصهٔ تغییر و روش بررسی را بنویس."],
      ["یک تعارض کنترل‌شده را حل کن", "در دو شاخهٔ محلی یک خط یکسان را متفاوت ویرایش کن. تعارض را با ترکیب تغییرهای لازم حل کن و با git status نتیجه را بررسی کن."],
      ["نسخهٔ اول را منتشر کن", "پس از ادغام تغییر نهایی، main را به‌روز کن، برچسب توضیح‌دار v1.0.0 بساز و فقط همان برچسب را به مخزن آزمایشی بفرست."],
    ],
    file: {
      filename: "git-project-plan.md",
      starter: "# Git Field Notes\n\n## Repository\n\n## First change and pull request\n\n## Merge conflict and resolution\n\n## Version 1.0.0\n",
    },
    reference: source("git_github_flow.asp", "گردش کار GitHub در W3Schools"),
  },
}
