import React, { useEffect, useRef, useState } from "react"
import { findCourse } from "../courses/index.js"
import { fa } from "../format.js"
import { Icon } from "../icons.jsx"
import { catalogHref, courseHref } from "../navigation.js"
import { coreTopics, stages } from "../roadmap.js"

const storageKey = "paydars.roadmap.ai.v1"
const filters = [["all", "همه"], ["remaining", "باقی‌مانده"], ["done", "تکمیل‌شده"]]
const statuses = [["", "شروع نشده"], ["learning", "در حال یادگیری"], ["done", "تکمیل شد"]]
const allTopics = stages.flatMap(stage => stage.topics)

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey))
    return Object.fromEntries(allTopics.flatMap(({ id }) => {
      const value = stored?.[id]
      return value === "learning" || value === "done" ? [[id, value]] : []
    }))
  } catch {
    return {}
  }
}

function TopicDialog({ dialog, topic, progress, update }) {
  const course = topic?.course && findCourse(topic.course)
  const currentStatus = progress[topic?.id] ?? ""

  return <dialog ref={dialog} className="atlas-dialog" aria-labelledby="topic-title" onClick={(event) => {
    if (event.target === event.currentTarget) dialog.current.close()
  }}>
    <div className="atlas-dialog-body">
      <div className="atlas-dialog-top">
        <bdi dir="ltr">{topic?.label}</bdi>
        <button type="button" className="atlas-close" aria-label="بستن جزئیات" onClick={() => dialog.current.close()} autoFocus><Icon name="close" size={20}/></button>
      </div>
      {topic && <>
        <h2 id="topic-title">{topic.title}</h2>
        <p>{topic.learn}</p>
        <div className="atlas-practice"><h3><Icon name="project" size={18}/> تمرین پیشنهادی</h3><p>{topic.practice}</p></div>
        <div className="atlas-topic-links">
          {course && <a href={courseHref(course)}>رفتن به دورهٔ پای‌درس <Icon name="left" size={16}/></a>}
          {topic.source && <a href={topic.source[1]} target="_blank" rel="noreferrer"><bdi dir="ltr">{topic.source[0]}</bdi><Icon name="external" size={15}/></a>}
        </div>
        <fieldset className="atlas-status-controls">
          <legend>وضعیت یادگیری</legend>
          {statuses.map(([value, text]) => <button type="button" key={value} aria-pressed={currentStatus === value} onClick={() => update(topic.id, value)}>{text}</button>)}
        </fieldset>
      </>}
    </div>
  </dialog>
}

function TopicCard({ topic, status, openTopic }) {
  const hasCourse = topic.course && findCourse(topic.course)

  return <button className="atlas-topic" data-status={status ?? "todo"} type="button" aria-haspopup="dialog" onClick={() => openTopic(topic)}>
    <span className="atlas-topic-state" aria-label={statuses.find(([value]) => value === (status ?? ""))[1]}>
      {status === "done" && <Icon name="check" size={14}/>}
      {status === "learning" && <Icon name="clock" size={14}/>}
    </span>
    <span className="atlas-topic-info"><strong>{topic.title}</strong><bdi dir="ltr">{topic.label}</bdi></span>
    {hasCourse && <span className="atlas-course-tag">دوره دارد</span>}
    <Icon name="left" size={16}/>
  </button>
}

export function RoadmapPage() {
  const [saved, setSaved] = useState(null)
  const [filter, setFilter] = useState("all")
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const progress = saved ?? {}
  const completed = coreTopics.filter(({ id }) => progress[id] === "done").length
  const percent = Math.round(completed * 100 / coreTopics.length)
  const next = coreTopics.find(({ id }) => progress[id] === "learning") ?? coreTopics.find(({ id }) => progress[id] !== "done")
  const visibleStages = stages.map((stage, index) => ({
    ...stage,
    number: index + 1,
    visibleTopics: stage.topics.filter(({ id }) => filter === "all" || (filter === "done" ? progress[id] === "done" : progress[id] !== "done")),
  })).filter(stage => stage.visibleTopics.length > 0)

  useEffect(() => { setSaved(loadProgress()) }, [])
  useEffect(() => {
    if (saved === null) return
    try { localStorage.setItem(storageKey, JSON.stringify(saved)) } catch { /* Storage may be disabled. */ }
  }, [saved])

  function openTopic(topic) {
    setSelected(topic)
    dialog.current.showModal()
  }

  function updateStatus(id, status) {
    setSaved(previous => {
      const updated = { ...previous }
      if (status) updated[id] = status
      else delete updated[id]
      return updated
    })
  }

  return <div className="atlas">
    <header className="atlas-header"><div className="atlas-frame">
      <a className="landing-brand" href={catalogHref}><span className="brand-icon"><Icon name="code" size={22}/></span> پای‌درس</a>
      <nav aria-label="ناوبری اصلی">
        <a href="#roadmap-top" aria-current="page">نقشهٔ راه</a>
        <a href={catalogHref + "#landing-courses"}>دوره‌ها <Icon name="left" size={16}/></a>
      </nav>
    </div></header>

    <main id="main" tabIndex="-1" className="atlas-frame">
      <section id="roadmap-top" className="atlas-hero" aria-labelledby="atlas-title">
        <div className="atlas-intro">
          <bdi className="atlas-kicker" dir="ltr">AI ENGINEERING ROADMAP</bdi>
          <h1 id="atlas-title">مهندسی <span>هوش مصنوعی</span></h1>
          <p>از پایتون و ساخت API شروع کن. یک دستیار فارسی بساز که پاسخ مستند بدهد، کیفیتش قابل سنجش باشد و بتوانی آن را منتشر کنی.</p>
          <a className="button atlas-start" href="#roadmap-topics">دیدن مسیر <Icon name="left" size={18}/></a>
        </div>
        <div className="atlas-progress" aria-live="polite">
          <div className="atlas-progress-label"><span><Icon name="project" size={19}/> پیشرفت مسیر اصلی</span><bdi dir="ltr">{fa(percent)}٪</bdi></div>
          <progress max={coreTopics.length} value={completed} aria-label="پیشرفت مسیر اصلی"/>
          <p>{fa(completed)} از {fa(coreTopics.length)} موضوع تکمیل شده</p>
          <div className="atlas-progress-milestones" aria-hidden="true">
            {stages.filter(stage => !stage.optional).map(stage => <span key={stage.id} data-tone={stage.tone} data-complete={stage.topics.every(({ id }) => progress[id] === "done")}><Icon name={stage.icon} size={18}/></span>)}
          </div>
        </div>
      </section>

      <div className="atlas-body">
        <section className="atlas-main" aria-labelledby="roadmap-topics">
          <div className="atlas-toolbar">
            <h2 id="roadmap-topics" tabIndex="-1">مسیر یادگیری</h2>
            <div className="atlas-filters" role="group" aria-label="نمایش موضوع‌ها">
              {filters.map(([value, text]) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{text}</button>)}
            </div>
          </div>
          {visibleStages.length > 0 ? <ol className="atlas-track" role="list">
            {visibleStages.map(stage => <li key={stage.id} id={stage.id} className="atlas-stage" data-tone={stage.tone}>
              <span className="atlas-stage-icon"><Icon name={stage.icon} size={22}/></span>
              <div className="atlas-stage-content">
                <div className="atlas-stage-heading"><h3>{stage.title}</h3>{stage.optional && <span>اختیاری</span>}</div>
                <p>{stage.description}</p>
                <div className="atlas-topics">
                  {stage.visibleTopics.map(topic => <TopicCard key={topic.id} topic={topic} status={progress[topic.id]} openTopic={openTopic}/>)}
                </div>
              </div>
            </li>)}
          </ol> : <p className="atlas-empty" role="status">{filter === "done" ? "هنوز موضوعی را تکمیل نکرده‌ای." : "همهٔ موضوع‌ها را تکمیل کرده‌ای."}</p>}
        </section>

        <aside className="atlas-aside" aria-label="راهنمای مسیر">
          <div className="atlas-next">
            <span>{next ? "گام بعدی تو" : "مسیر اصلی تکمیل شد"}</span>
            <strong>{next?.title ?? "می‌توانی شاخه‌های تخصصی را ادامه بدهی."}</strong>
            {next && <button type="button" aria-haspopup="dialog" onClick={() => openTopic(next)}>باز کردن موضوع <Icon name="left" size={16}/></button>}
          </div>
          {visibleStages.length > 0 && <nav className="atlas-jump" aria-label="گام‌های نقشهٔ راه">
            <h2>گام‌های مسیر</h2>
            {visibleStages.map(stage => <a key={stage.id} href={"#" + stage.id}><span>{fa(stage.number)}</span>{stage.title}</a>)}
          </nav>}
          <p className="atlas-saving">پیشرفت موضوع‌ها در همین مرورگر ذخیره می‌شود.</p>
        </aside>
      </div>

      <section className="atlas-capstone" aria-labelledby="capstone-title">
        <span><Icon name="project" size={24}/></span>
        <div><h2 id="capstone-title">پروژهٔ نهایی · دستیار پشتیبانی فارسی</h2><p>ثبت تیکت، دسته‌بندی و پاسخ مستند را در یک سرویس کنار هم بگذار. پاسخ‌ها را روی مجموعه‌ای از پرسش‌های فارسی ارزیابی کن و نسخهٔ قابل اجرا تحویل بده.</p></div>
        <a href="/courses/fastapi/project">شروع ساخت API <Icon name="left" size={17}/></a>
      </section>
    </main>
    <footer className="atlas-footer atlas-frame"><a href={catalogHref}>پای‌درس</a><a href="https://roadmap.sh/ai-engineer" target="_blank" rel="noreferrer">مرجع مسیر <bdi dir="ltr">roadmap.sh</bdi> <Icon name="external" size={14}/></a></footer>
    <TopicDialog dialog={dialog} topic={selected} progress={progress} update={updateStatus}/>
  </div>
}
