import React, { Fragment } from "react"

export function Highlight({ code }) {
  const token = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#[^\n]*|\b(?:def|return|for|in|if|elif|else|while|import|from|class|with|as|try|except|raise|pass|match|case|yield|break|continue|not|is|True|False|None)\b|\b[0-9]+(?:\.[0-9]+)?\b)/g
  return code.split(token).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>
    const kind = part.startsWith("#") ? "comment" : /^['"]/.test(part) ? "string" : /^\d/.test(part) ? "number" : "keyword"
    return <span key={index} className={kind}>{part}</span>
  })
}
