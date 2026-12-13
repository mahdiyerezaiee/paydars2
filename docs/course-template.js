const example = `export default function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>
}`

export default {
  id: "react",
  title: "آموزش React",
  shortTitle: "React",
  description: "ساخت رابط کاربری با کامپوننت‌ها و داده‌های ورودی.",
  icon: "layers",
  color: "lavender",
  language: { name: "جاوااسکریپت", label: "JSX" },
  weeks: [
    {
      id: "components",
      number: 1,
      title: "کامپوننت‌ها",
      en: "Components",
      icon: "layers",
      color: "lavender",
      minutes: 25,
      description: "اولین کامپوننت خودت را بنویس و برایش داده بفرست.",
      lessons: [
        {
          id: "greeting",
          title: "کامپوننت Greeting",
          text: "در این مثال، کامپوننت Greeting نام را از props می‌گیرد و آن را در یک عنوان نمایش می‌دهد.",
          code: example,
          file: { filename: "Greeting.jsx", starter: example },
        },
      ],
      exercise: {
        title: "کامپوننت خوش‌آمدگویی",
        task: "کامپوننتی بنویس که نام کاربر را در یک پاراگراف نمایش دهد.",
        hint: "نام را از props بخوان.",
        file: { filename: "Welcome.jsx", starter: "export default function Welcome({ name }) {\n  return null\n}" },
        solution: "export default function Welcome({ name }) {\n  return <p>Welcome, {name}!</p>\n}",
      },
      quiz: [
        ["کامپوننت نام کاربر را از کجا می‌گیرد؟", ["props", "CSS"], 0, "props ورودی کامپوننت است."],
      ],
    },
  ],
}
