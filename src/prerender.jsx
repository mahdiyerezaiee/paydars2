import React from "react"
import { renderToString } from "react-dom/server"
import { App } from "./app.jsx"
import { courses } from "./courses/index.js"
import { catalogHref, courseHref, readRoute, roadmapHref } from "./navigation.js"
import { pageMetadata, structuredData } from "./seo.js"

export const pagePaths = [
  catalogHref,
  roadmapHref,
  ...courses.flatMap((course) => [
    courseHref(course),
    ...course.weeks.map((week) => courseHref(course, "week", week.id)),
    ...(course.project ? [courseHref(course, "project")] : []),
    ...(course.playground ? [courseHref(course, "playground")] : []),
  ]),
  "/404",
]

export function renderPage(pathname, origin) {
  const route = readRoute(pathname)
  const metadata = pageMetadata(route)
  return {
    metadata,
    markup: renderToString(<App route={route}/>),
    data: origin && !metadata.noindex ? structuredData(route, metadata, origin, pathname) : null,
  }
}
