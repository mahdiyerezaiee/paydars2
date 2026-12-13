import landingArt from "./landing-hero.webp"
import { fa } from "./format.js"
import { catalogHref, courseHref } from "./navigation.js"

export function pageMetadata({ page, course, week }) {
  if (!course) {
    if (page === "not-found") return { title: "صفحه پیدا نشد | پای‌درس", noindex: true }
    return {
      title: "پای‌درس | آموزش برنامه‌نویسی،  پایتون، گیت و Docker",
      name: "پای‌درس",
      description: "دوره‌های فارسی پایتون، گیت و GitHub و Docker در پای‌درس. یادگیری قدم‌به‌قدم با مثال، تمرین، آزمون و پروژهٔ عملی.",
      image: landingArt,
    }
  }
  const image = course.hero?.image ?? landingArt
  if (week) return {
    title: week.title + " | " + course.title + " | پای‌درس",
    name: week.title,
    description: "هفتهٔ " + fa(week.number) + " از دورهٔ «" + course.title + "». " + week.description,
    image,
  }
  if (page === "project") return {
    title: course.project.title + " | پروژهٔ " + course.title + " | پای‌درس",
    name: course.project.title,
    description: course.project.description,
    image,
  }
  if (page === "playground") return {
    title: course.playground.title + " | پای‌درس",
    name: course.playground.title,
    description: course.playground.description,
    image,
    noindex: true,
  }
  return {
    title: (course.seoTitle ?? course.title + " به فارسی با تمرین و پروژه") + " | پای‌درس",
    name: course.title,
    description: course.description,
    image,
  }
}

export function structuredData(route, metadata, origin, pathname) {
  const site = origin + catalogHref
  if (route.page === "catalog") return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "پای‌درس",
    alternateName: "PayDars",
    url: site,
    inLanguage: "fa",
  }

  const url = origin + pathname
  const { course } = route
  const trail = [["پای‌درس", site], [course.title, origin + courseHref(course)]]
  if (route.page !== "home") trail.push([metadata.name, url])
  const graph = [{
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })),
  }]
  if (route.page === "home") graph.push({
    "@type": "Course",
    name: course.title,
    description: metadata.description,
    url,
    inLanguage: "fa",
    provider: { "@type": "Organization", name: "پای‌درس", url: site },
  })
  return { "@context": "https://schema.org", "@graph": graph }
}
