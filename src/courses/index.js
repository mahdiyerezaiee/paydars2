const registered = import.meta.glob("./*/index.js", { eager: true, import: "default" })

export const courses = Object.values(registered)
export const defaultCourse = courses.find((course) => course.id === "python") ?? courses[0]

export function findCourse(id) {
  return courses.find((course) => course.id === id)
}
