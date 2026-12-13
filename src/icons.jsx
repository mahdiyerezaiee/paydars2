import React from "react"

const paths = {
  code: "M8 6l-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
  branch: "M7 6v12m0-2c0-6 10-2 10-9 M7 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Zm0 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3ZM17 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Z",
  repeat: "M4 9V7a3 3 0 0 1 3-3h12m-3-3 3 3-3 3m4 8v2a3 3 0 0 1-3 3H5m3-3-3 3 3 3",
  alert: "M10.3 4.4a2 2 0 0 1 3.4 0l7.7 13A2 2 0 0 1 19.7 20H4.3a2 2 0 0 1-1.7-2.6zM12 9v4m0 3h.01",
  package: "m12 3 9 5v9l-9 5-9-5V8zm0 9 9-4m-9 4L3 8m9 4v10m-4.5-16.5 9 5",
  check: "M5 12l4 4L19 6",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  regex: "M5 17h.01M15 4v12m-5-9 10 6M20 7l-10 6",
  layers: "m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  sparkle: "M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",
  home: "m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z",
  project: "M7 10h10v4c0 3-2 5-5 5s-5-2-5-5zm2 11h6m-3-2v2M7 11H4V6h5m8 5h3V6h-5M7 3h10v7",
  left: "M19 12H5m6 6-6-6 6-6",
  right: "M5 12h14m-6-6 6 6-6 6",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  book: "M12 7c-3-3-6-3-9-2v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 2Zm0 0v14",
  search: "M17 17l4 4m-2-10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  external: "M13 4h7v7m0-7-9 9m7 0v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5",
  copy: "M8 8h12v12H8zM16 4H4v12",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  play: "M8 5v14l12-7z",
  stop: "M6 6h12v12H6z",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m5 5 14 14M19 5 5 19"
}

export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
