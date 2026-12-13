import React from "react"
import { Icon } from "../icons.jsx"
import { fa } from "../format.js"
import { catalogHref, courseHref } from "../navigation.js"

export function Sidebar({ course, page, weekId, progress, open, onClose }) {
  const { weeks, playground, project, reference } = course
  return <aside className={"sidebar" + (open ? " sidebar-open" : "")} aria-label="فهرست دوره">
    <a className="brand" href={courseHref(course)} onClick={onClose}><span className="brand-icon"><Icon name="code" size={21}/></span><span><strong>پای‌درس</strong><small>{course.title}</small></span></a>
    <nav aria-label="بخش‌های دوره">
      <a className="side-item" href={catalogHref} onClick={onClose}><Icon name="layers" size={19}/> همهٔ دوره‌ها</a>
      <a href={courseHref(course)} onClick={onClose} className={"side-item dashboard-link" + (page === "home" ? " current" : "")} aria-current={page === "home" ? "page" : undefined}><Icon name="home" size={19}/> نمای دوره</a>
      {playground && <a href={courseHref(course, "playground")} onClick={onClose} aria-current={page === "playground" ? "page" : undefined} className={"side-item" + (page === "playground" ? " current" : "")}><Icon name="play" size={19}/> {playground.title}</a>}
      <div className="side-heading"><span>سرفصل‌ها</span><span>{fa(weeks.length)} هفته</span></div>
      {weeks.map((week) => <a key={week.id} href={courseHref(course, "week", week.id)} onClick={onClose} aria-current={weekId === week.id ? "page" : undefined} className={"side-item" + (weekId === week.id ? " current" : "")}>
        <span className="side-number">{fa(week.number)}</span><span>{week.title}</span>{progress.completed.includes(week.id) && <span className="side-check"><Icon name="check" size={15}/></span>}
      </a>)}
      {project && <a href={courseHref(course, "project")} onClick={onClose} aria-current={page === "project" ? "page" : undefined} className={"side-item project-link" + (page === "project" ? " current" : "")}><Icon name="project" size={19}/> پروژهٔ پایانی</a>}
    </nav>
    {reference && <a className="source-link" href={reference.url} target="_blank" rel="noreferrer"><Icon name="external" size={15}/> {reference.label}</a>}
  </aside>
}

export function Progress({ completed, total }) {
  const percentage = total ? Math.round(completed / total * 100) : 0
  return <div className="header-progress">
    <div>پیشرفت دوره <strong>{fa(percentage)}٪</strong></div>
    <progress max={total || 1} value={completed} aria-label="پیشرفت دوره"/>
  </div>
}

export function BackToCourse({ course }) {
  return <a className="back-link" href={courseHref(course)}><Icon name="right" size={17}/> مسیر یادگیری</a>
}

export function ReferenceLink({ reference, label }) {
  if (!reference) return null
  return <a href={reference.url} target="_blank" rel="noreferrer">{label ?? reference.label} <Icon name="external" size={16}/></a>
}
