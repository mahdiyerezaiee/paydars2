import React, { useState } from "react"
import { Icon } from "../icons.jsx"
import { fa } from "../format.js"
import { courseHref } from "../navigation.js"
import { CodeBlock, Editor, InlineText } from "./code.jsx"
import { BackToCourse, ReferenceLink } from "./course-nav.jsx"
import { Quiz } from "./quiz.jsx"

function Exercise({ course, week, progress, saveDraft }) {
  const { exercise } = week
  const draftKey = course.storage?.exerciseKey?.(week.id) ?? "exercise:" + week.id
  return <div className="content-card">
    <h2>{exercise.title}</h2><p><InlineText text={exercise.task}/></p>
    {exercise.file && <Editor course={course} file={exercise.file} draftKey={draftKey} progress={progress} saveDraft={saveDraft}/>}
    {exercise.hint && <details><summary>راهنمای حل</summary><p><InlineText text={exercise.hint}/></p></details>}
    {exercise.solution !== undefined && <details><summary>دیدن پاسخ نمونه</summary><CodeBlock course={course} code={exercise.solution}/></details>}
  </div>
}

function LessonExample({ course, lesson, draftKey, progress, saveDraft }) {
  const [opened, setOpened] = useState(false)
  return <details onToggle={(event) => { if (event.currentTarget.open) setOpened(true) }}>
    <summary>{course.runtime?.Runner ? "ویرایش و اجرای این مثال" : "ویرایش این مثال"}</summary>
    {opened && <Editor course={course} file={lesson.file} draftKey={draftKey} progress={progress} saveDraft={saveDraft}/>}
  </details>
}

export function CourseWeek({ course, week, progress, saveDraft, complete }) {
  const [tab, setTab] = useState("learn")
  const hasQuiz = week.quiz?.length > 0
  const tabs = [["learn", "درس‌ها", "book"]]
  if (week.exercise) tabs.push(["practice", "تمرین", "code"])
  if (hasQuiz) tabs.push(["quiz", "آزمون", "check"])
  const next = course.weeks[course.weeks.indexOf(week) + 1]
  const completed = progress.completed.includes(week.id)

  function openPractice() {
    setTab("practice")
    window.scrollTo(0, 0)
  }

  return <>
    <BackToCourse course={course}/>
    <section className="lesson-banner"><span className={"topic-icon " + week.color}><Icon name={week.icon} size={26}/></span><div>
      <span className="lesson-kicker">هفتهٔ {fa(week.number)} {week.en && <><span>·</span> <bdi dir="ltr">{week.en}</bdi></>}</span>
      <h1>{week.title}</h1><p>{week.description}</p>
    </div></section>
    {tabs.length > 1 && <nav className="lesson-nav" aria-label="بخش‌های هفته">
      {tabs.map(([value, label, icon]) =>
        <button type="button" key={value} aria-pressed={tab === value} onClick={() => setTab(value)}><Icon name={icon} size={18}/>{label}</button>)}
    </nav>}
    {tab === "learn" && <div className={"grid gap-[13px]" + (tabs.length === 1 ? " mt-4" : "")}>
      {week.help && <details className="setup-help"><summary>{week.help.title}</summary>
        <p><InlineText text={week.help.text}/></p>
        <ReferenceLink reference={week.help.reference}/>
      </details>}
      {week.lessons.map((lesson, index) => {
        const id = lesson.id ?? index
        const draftKey = course.storage?.exampleKey?.(week.id, id) ?? ["example", week.id, id].join(":")
        return <article className="content-card" key={id}>
          <div className="lesson-title"><span>{fa(index + 1)}</span><h2>{lesson.title}</h2></div>
          <p><InlineText text={lesson.text}/></p>
          {lesson.code !== undefined && <CodeBlock course={course} code={lesson.code} output={lesson.output}/>}
          {lesson.file && <LessonExample course={course} lesson={lesson} draftKey={draftKey} progress={progress} saveDraft={saveDraft}/>}
          {lesson.reference && <div className="lesson-footer"><ReferenceLink reference={lesson.reference}/></div>}
        </article>
      })}
      {week.exercise && <button type="button" className="button primary justify-self-start" onClick={openPractice}>رفتن به تمرین <Icon name="left" size={18}/></button>}
      {!hasQuiz && (completed
        ? <span className="success-note"><Icon name="check" size={18}/> هفته تکمیل شده است</span>
        : <button type="button" className="button secondary justify-self-start" onClick={() => complete(week.id)}>ثبت تکمیل هفته <Icon name="check" size={18}/></button>)}
    </div>}
    {tab === "practice" && <Exercise course={course} week={week} progress={progress} saveDraft={saveDraft}/>}
    {tab === "quiz" && <Quiz quiz={week.quiz} completed={completed} onComplete={() => complete(week.id)}/>}
    <div className="lesson-footer">
      <ReferenceLink reference={week.reference}/>
      {next && <a href={courseHref(course, "week", next.id)}>هفتهٔ بعد <Icon name="left" size={16}/></a>}
      {!next && course.project && <a href={courseHref(course, "project")}>پروژهٔ پایانی <Icon name="left" size={16}/></a>}
    </div>
  </>
}
