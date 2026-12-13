import { defaultCourse, findCourse } from "./courses/index.js"

export const catalogHref = "#/courses"

export function courseHref(course, page = "home", weekId) {
  const base = catalogHref + "/" + course.id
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
  return { course, page: "home" }
}

export function readRoute(hash) {
  if (!hash || hash === catalogHref) return { page: "catalog" }

  const match = /^#\/courses\/([a-z0-9-]+)(?:\/(project|playground|weeks\/([a-z0-9-]+)))?$/.exec(hash)
  if (match) {
    const [, id, section, weekId] = match
    const course = findCourse(id)
    return course ? courseRoute(course, weekId ? "week" : section, weekId) : { page: "catalog" }
  }

  const legacyWeek = /^#week-(\d+)$/.exec(hash)
  if (legacyWeek) return courseRoute(defaultCourse, "week", legacyWeek[1])
  if (hash === "#project" || hash === "#playground") return courseRoute(defaultCourse, hash.slice(1))
  return courseRoute(defaultCourse)
}
