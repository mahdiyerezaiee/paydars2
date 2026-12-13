import React from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { App } from "./app.jsx"
import { legacyHref, readRoute } from "./navigation.js"
import { pageMetadata } from "./seo.js"
import "@fontsource-variable/vazirmatn"
import "./styles.css"

const redirect = legacyHref(window.location.hash)
if (redirect && redirect !== window.location.pathname) {
  window.location.replace(redirect + window.location.search)
} else {
  const root = document.getElementById("root")
  const route = readRoute(window.location.pathname)
  const app = <App route={route}/>
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else {
    document.title = pageMetadata(route).title
    createRoot(root).render(app)
  }
}
