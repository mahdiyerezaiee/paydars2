import React, { useState } from "react"
import { Icon } from "../icons.jsx"
import { fa } from "../format.js"
import { courseHref } from "../navigation.js"

function Hero({ course, resume, hasProgress }) {
  const { hero, playground } = course
  return <section className={"hero" + (hero?.image ? "" : " hero-plain")}>
    <div className="hero-content">
      <div className="hero-tag"><bdi dir="ltr">{course.shortTitle}</bdi><span>آموزش فارسی</span></div>
      <h1>{hero?.lead ? <>{hero.lead}<br/><span>{hero.emphasis}</span> {hero.tail}</> : course.title}</h1>
      <p>{course.description}</p>
      <div className="flex flex-wrap gap-2">
        {resume && <a className="button hero-button" href={courseHref(course, "week", resume.id)}>{hasProgress ? "ادامهٔ یادگیری" : hero?.startLabel ?? "شروع دوره"}<Icon name="left" size={18}/></a>}
        {!resume && course.project && <a className="button hero-button" href={courseHref(course, "project")}>رفتن به پروژهٔ پایانی <Icon name="left" size={18}/></a>}
        {playground && <a className="button hero-run" href={courseHref(course, "playground")}><Icon name="play" size={16}/> {playground.actionLabel ?? playground.title}</a>}
      </div>
    </div>
    {hero?.image && <div className="hero-art">
      <img src={hero.image} alt="" fetchPriority="high"/>
    </div>}
  </section>
}

export function CourseHome({ course, progress }) {
  const { weeks, project } = course
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const pending = weeks.find((week) => !progress.completed.includes(week.id))
  const last = weeks.find((week) => week.id === progress.last && !progress.completed.includes(week.id))
  const resume = last ?? pending
  const hasProgress = progress.completed.length > 0 || progress.last !== weeks[0]?.id
  const normalized = query.trim().toLocaleLowerCase("fa").replaceAll("ي", "ی").replaceAll("ك", "ک")
  const visible = weeks.filter((week) => {
    const haystack = [week.title, week.en, week.description, "هفتهٔ " + fa(week.number), String(week.number)].join(" ").toLocaleLowerCase("fa")
    const completed = progress.completed.includes(week.id)
    return haystack.includes(normalized) && (filter === "all" || (filter === "done" ? completed : !completed))
  })

  return <>
    <Hero course={course} resume={resume} hasProgress={hasProgress}/>
    <section className="curriculum" aria-labelledby="syllabus">
      <div className="section-heading">
        <div><h2 id="syllabus">مسیر یادگیری</h2><p>{fa(weeks.length)} هفته آموزش{project && " و یک پروژهٔ پایانی"}</p></div>
        <label className="search"><Icon name="search" size={18}/><input type="search" aria-label="جست‌وجوی درس‌ها" placeholder="جست‌وجوی درس‌ها" value={query} onChange={(event) => setQuery(event.target.value)}/></label>
      </div>
      <div className="filters" aria-label="فیلتر درس‌ها">
        {[["all", "همهٔ هفته‌ها"], ["pending", "باقی‌مانده"], ["done", "تکمیل‌شده"]].map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}
        <span className="filter-count" role="status">{fa(visible.length)} هفته</span>
      </div>
      {visible.length ? <div className="week-grid">
        {visible.map((week) => <a className="week-card" href={courseHref(course, "week", week.id)} key={week.id}>
          <div className="flex items-start justify-between gap-[7px]"><span className={"topic-icon " + week.color}><Icon name={week.icon} size={23}/></span>
            <span className={"week-badge" + (progress.completed.includes(week.id) ? " complete-badge" : "")}>{progress.completed.includes(week.id) ? <><Icon name="check" size={15}/> تکمیل‌شده</> : "هفتهٔ " + fa(week.number)}</span></div>
          <h3>{week.title}</h3><small dir="ltr">{week.en}</small><p>{week.description}</p>
          <div className="card-footer"><span><Icon name="book" size={16}/>{fa(week.lessons.length)} درس</span><span><Icon name="clock" size={16}/>{fa(week.minutes)} دقیقه</span><span className="card-arrow"><Icon name="left" size={17}/></span></div>
        </a>)}
      </div> : <div className="empty-state"><Icon name="search" size={24}/><p>هفته‌ای با این جست‌وجو و فیلتر پیدا نشد.</p></div>}
      {project && <a className="project-card" href={courseHref(course, "project")}><span className="topic-icon yellow"><Icon name="project" size={24}/></span><span><strong>پروژهٔ پایانی</strong><small>{project.summary ?? project.description}</small></span><Icon name="left" size={20}/></a>}
    </section>
  </>
}
