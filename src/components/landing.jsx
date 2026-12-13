import React, { useRef } from "react"
import { courses, defaultCourse } from "../courses/index.js"
import { fa } from "../format.js"
import { Icon } from "../icons.jsx"
import landingHero from "../landing-hero.webp"
import { catalogHref, courseHref } from "../navigation.js"

const features = [
  ["book", "lavender", "یادگیری قدم‌به‌قدم", "هر دوره به هفته‌های مشخص با درس و مثال تقسیم شده است."],
  ["code", "mint", "تمرین با کد", "مثال‌ها را ویرایش کن و دانسته‌هایت را با تمرین و آزمون بسنج."],
  ["clock", "peach", "ادامه با سرعت خودت", "پیشرفت و پیش‌نویس‌ها در همین مرورگر ذخیره می‌شوند."],
]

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
  const courseHeading = useRef(null)
  const playground = defaultCourse?.playground

  function showCourses() {
    courseHeading.current?.focus()
  }

  return <div className="landing">
    <header className="landing-header">
      <div className="landing-frame">
        <a className="landing-brand" href={catalogHref}><span className="brand-icon"><Icon name="code" size={22}/></span> پای‌درس</a>
        <nav className="landing-nav" aria-label="ناوبری اصلی">
          <button type="button" onClick={showCourses}>دوره‌ها</button>
          {playground && <a href={courseHref(defaultCourse, "playground")}><Icon name="play" size={17}/> {playground.title}</a>}
        </nav>
      </div>
    </header>

    <main id="main" tabIndex="-1" className="landing-frame">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-intro">
          <p className="landing-kicker">آموزش برنامه‌نویسی به فارسی</p>
          <h1 id="landing-title">برنامه‌نویسی را<br/><span>با ساختن</span> یاد بگیر.</h1>
          <p className="landing-description">درس‌ها را قدم‌به‌قدم دنبال کن، مثال‌ها را تغییر بده و آنچه یاد می‌گیری در یک پروژه به کار ببر.</p>
          <button type="button" className="button primary landing-start" onClick={showCourses}>دیدن دوره‌ها <Icon name="left" size={18}/></button>
        </div>
        <div className="landing-art">
          <img src={landingHero} alt="" width="1200" height="675" fetchPriority="high"/>
        </div>
      </section>

      <section className="landing-catalog" aria-labelledby="landing-courses">
        <div className="landing-section-heading">
          <h2 id="landing-courses" ref={courseHeading} tabIndex="-1">دوره‌های پای‌درس</h2>
          <p>یک دوره انتخاب کن و مسیر یادگیری‌اش را ببین.</p>
        </div>
        <div className={"landing-course-list" + (courses.length > 1 ? " has-multiple" : "")}>
          {courses.map((course) => <CourseCard key={course.id} course={course}/>)}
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
