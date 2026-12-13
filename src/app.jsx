import React, { useEffect, useState } from "react"
import { Icon } from "./icons.jsx"
import { catalogHref } from "./navigation.js"
import { useCourseProgress } from "./course-progress.js"
import { CourseHome } from "./components/course-home.jsx"
import { Progress, ReferenceLink, Sidebar } from "./components/course-nav.jsx"
import { CourseWeek } from "./components/course-week.jsx"
import { CoursePlayground, CourseProject } from "./components/course-work.jsx"
import { Landing } from "./components/landing.jsx"
import { RoadmapPage } from "./components/roadmap.jsx"

function CourseApp({ course, page, week }) {
  const [menu, setMenu] = useState(false)
  const { progress, saveDraft, complete, toggleMilestone } = useCourseProgress(course, week?.id)
  const completed = course.weeks.filter(({ id }) => progress.completed.includes(id)).length
  const title = week?.title ?? (page === "project" ? "پروژهٔ پایانی" : page === "playground" ? course.playground.title : "نمای دوره")

  useEffect(() => { setMenu(false) }, [page, week])

  useEffect(() => {
    if (!menu) return
    function onEscape(event) {
      if (event.key === "Escape") {
        setMenu(false)
        document.querySelector(".menu-button")?.focus()
      }
    }
    window.addEventListener("keydown", onEscape)
    return () => window.removeEventListener("keydown", onEscape)
  }, [menu])

  const editorProps = { course, progress, saveDraft }
  let content
  switch (page) {
    case "week":
      content = <CourseWeek {...editorProps} week={week} complete={complete}/>
      break
    case "project":
      content = <CourseProject {...editorProps} toggleMilestone={toggleMilestone}/>
      break
    case "playground":
      content = <CoursePlayground {...editorProps}/>
      break
    default:
      content = <CourseHome course={course} progress={progress}/>
  }

  return <>
    <Sidebar course={course} page={page} weekId={week?.id} progress={progress} open={menu} onClose={() => setMenu(false)}/>
    {menu && <button className="backdrop" aria-label="بستن فهرست" onClick={() => setMenu(false)}/>}
    <div className="shell">
      <header className="topbar"><div className="topbar-inner">
        <button className="menu-button" aria-label={menu ? "بستن فهرست" : "باز کردن فهرست"} aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? "close" : "menu"}/></button>
        <span className="breadcrumb"><bdi dir="ltr">{course.shortTitle}</bdi><span>/</span> {title}</span>
        <Progress completed={completed} total={course.weeks.length}/>
      </div></header>
      <main id="main" tabIndex="-1" key={week ? "week-" + week.id : page}>
        {content}
        <footer className="page-footer"><span>پای‌درس</span><ReferenceLink reference={course.reference} label={course.reference?.credit}/></footer>
      </main>
    </div>
  </>
}

export function App({ route }) {
  const content = route.course
    ? <CourseApp key={route.course.id} {...route}/>
    : route.page === "catalog" ? <Landing/> : route.page === "roadmap" ? <RoadmapPage/> : <main id="main" tabIndex="-1">
      <section className="content-card">
        <h1>صفحه پیدا نشد</h1>
        <p>برای دیدن دوره‌ها به صفحهٔ اصلی پای‌درس برگرد.</p>
        <a className="button primary" href={catalogHref}>صفحهٔ اصلی</a>
      </section>
    </main>

  return <>
    <a className="skip-link" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById("main").focus() }}>رفتن به محتوا</a>
    {content}
  </>
}
