import { defaultCourse, findCourse } from "./courses/index.js"

export const catalogHref = "/"
export const roadmapHref = "/roadmap"

export function courseHref(course, page = "home", weekId) {
  const base = "/courses/" + course.id
  if (page === "week") return base + "/weeks/" + weekId
  return page === "home" ? base : base + "/" + page
}

function courseRoute(course, page = "home", weekId) {
  if (page === "week") {
    const week = course.weeks.find((week) => String(week.id) === weekId)
    if (week) return { course, page, week }
  }
  if (page === "project" && course.project) return { course, page }
  if (page === "playground" && course.playground) return { course, page }
  if (page === "home") return { course, page }
  return { page: "not-found" }
}

export function readRoute(pathname) {
  const path = pathname.replace(/\/$/, "") || "/"
  if (path === catalogHref) return { page: "catalog" }
  if (path === roadmapHref) return { page: "roadmap" }

  const match = /^\/courses\/([a-z0-9-]+)(?:\/(project|playground|weeks\/([a-z0-9-]+)))?$/.exec(path)
  if (match) {
    const [, id, section, weekId] = match
    const course = findCourse(id)
    if (course) return courseRoute(course, weekId ? "week" : section, weekId)
  }

  return { page: "not-found" }
}

export function legacyHref(hash) {
  if (hash === "#/courses") return catalogHref
  if (hash.startsWith("#/courses/") && readRoute(hash.slice(1)).course) return hash.slice(1).replace(/\/$/, "")
  if (!defaultCourse) return null
  if (hash === "#home") return courseHref(defaultCourse)
  if (hash === "#project" && defaultCourse.project) return courseHref(defaultCourse, "project")
  if (hash === "#playground" && defaultCourse.playground) return courseHref(defaultCourse, "playground")
  const legacyWeek = /^#week-(\d+)$/.exec(hash)
  if (legacyWeek && defaultCourse.weeks.some((week) => String(week.id) === legacyWeek[1])) {
    return courseHref(defaultCourse, "week", legacyWeek[1])
  }
  return null
}
