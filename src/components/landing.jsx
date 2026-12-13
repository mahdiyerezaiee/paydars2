import React from "react"
import { courses, defaultCourse, findCourse } from "../courses/index.js"
import { fa } from "../format.js"
import { Icon } from "../icons.jsx"
import landingHero from "../landing-hero.webp"
import { catalogHref, courseHref, roadmapHref } from "../navigation.js"
import { roadmapCourseIds, stages } from "../roadmap.js"

const features = [
  ["book", "lavender", "یادگیری قدم‌به‌قدم", "هر دوره به هفته‌های مشخص با درس و مثال تقسیم شده است."],
  ["code", "mint", "تمرین با کد", "مثال‌ها را ویرایش کن و دانسته‌هایت را با تمرین و آزمون بسنج."],
  ["clock", "peach", "ادامه با سرعت خودت", "پیشرفت و پیش‌نویس‌ها در همین مرورگر ذخیره می‌شوند."],
]

const catalogCourses = [
  ...roadmapCourseIds.map(findCourse).filter(Boolean),
  ...courses.filter(({ id }) => !roadmapCourseIds.includes(id)),
]

function Roadmap() {
  return <section className="landing-roadmap" aria-labelledby="roadmap">
    <div className="landing-section-heading">
      <h2 id="roadmap" tabIndex="-1">نقشهٔ راه مهندسی هوش مصنوعی</h2>
      <p>هر گام را باز کن تا موضوع‌ها، تمرین‌ها و منابعش را ببینی.</p>
    </div>
    <ol className="roadmap-stages" role="list">
      {stages.map(({ id, title, description, icon, optional }) => <li key={id}>
        <a className="roadmap-stage" href={roadmapHref + "#" + id}>
          <span className="roadmap-step"><Icon name={icon} size={17}/></span>
          <h3>{title}</h3>
          <p>{description}</p>
          <span className="roadmap-courses">{optional ? "شاخهٔ اختیاری" : "دیدن گام"} <Icon name="left" size={15}/></span>
        </a>
      </li>)}
    </ol>
  </section>
}

function CourseCard({ course }) {
  const lessonCount = course.weeks.reduce((total, week) => total + week.lessons.length, 0)
  const artwork = course.hero?.image

  return <a className="landing-course" href={courseHref(course)}>
    <div className="landing-course-body">
      <bdi className="landing-course-code" dir="ltr">{course.shortTitle}</bdi>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="landing-course-meta">
        <span><Icon name="book" size={17}/> {fa(course.weeks.length)} هفته</span>
        <span><Icon name="layers" size={17}/> {fa(lessonCount)} درس</span>
        {course.project && <span><Icon name="project" size={17}/> پروژهٔ پایانی</span>}
      </div>
      <span className="landing-course-action">مشاهدهٔ دوره <Icon name="left" size={18}/></span>
    </div>
    <div className={"landing-course-art " + (artwork ? "has-image" : course.color)} aria-hidden="true">
      {artwork ? <img src={artwork} alt="" loading="lazy"/> : <Icon name={course.icon} size={64}/>}
    </div>
  </a>
}

export function Landing() {
  const playground = defaultCourse?.playground

  return <div className="landing">
    <header className="landing-header">
      <div className="landing-frame">
        <a className="landing-brand" href={catalogHref}><span className="brand-icon"><Icon name="code" size={22}/></span> پای‌درس</a>
        <nav className="landing-nav" aria-label="ناوبری اصلی">
          <a className="landing-nav-text" href={roadmapHref}>نقشهٔ راه</a>
          <a className="landing-nav-text" href="#landing-courses">دوره‌ها</a>
          {playground && <a href={courseHref(defaultCourse, "playground")}><Icon name="play" size={17}/> اجرای پایتون</a>}
        </nav>
      </div>
    </header>

    <main id="main" tabIndex="-1" className="landing-frame">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-intro">
          <p className="landing-kicker">آموزش پروژه‌محور به فارسی</p>
          <h1 id="landing-title">مسیر یادگیری <span>مهندسی هوش مصنوعی</span></h1>
          <p className="landing-description">با پایتون شروع کن، اولین API خودت را بساز و مهارت‌های لازم برای ساخت و ارزیابی محصولات هوش مصنوعی را یاد بگیر.</p>
          <a className="button primary landing-start" href={roadmapHref}>دیدن نقشهٔ راه <Icon name="left" size={18}/></a>
        </div>
        <div className="landing-art">
          <img src={landingHero} alt="" width="1200" height="675" fetchPriority="high"/>
        </div>
      </section>

      <Roadmap/>

      <section className="landing-catalog" aria-labelledby="landing-courses">
        <div className="landing-section-heading">
          <h2 id="landing-courses" tabIndex="-1">دوره‌های پای‌درس</h2>
        </div>
        <div className={"landing-course-list" + (catalogCourses.length > 1 ? " has-multiple" : "")}>
          {catalogCourses.map((course) => <CourseCard key={course.id} course={course}/>)}
        </div>
      </section>

      <section className="landing-method" aria-labelledby="landing-method">
        <h2 id="landing-method">چطور یاد می‌گیری؟</h2>
        <div className="landing-features">
          {features.map(([icon, color, title, description]) => <div key={icon}>
            <span className={"topic-icon " + color}><Icon name={icon} size={22}/></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>)}
        </div>
      </section>
    </main>

    <footer className="landing-footer landing-frame"><span className="font-bold">پای‌درس</span></footer>
  </div>
}
