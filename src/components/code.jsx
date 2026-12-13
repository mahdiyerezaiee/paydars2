import React, { Fragment, useEffect, useState } from "react"
import { Icon } from "../icons.jsx"

export function InlineText({ text }) {
  const snippets = /((?:[A-Za-z_][A-Za-z_0-9]*|[0-9]+)(?:\s*(?:==|!=|<=|>=|<|>)\s*(?:[A-Za-z_][A-Za-z_0-9]*|[0-9]+))+|(?:==|!=|<=|>=|=>|->|\/\/|[+=%])|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|(?:[A-Za-z_][A-Za-z_0-9]*(?:[.][A-Za-z_][A-Za-z_0-9]*)*)|[0-9]+(?:[.][0-9]+)?)/g
  return text.split(snippets).map((part, index) => index % 2
    ? <bdi className="inline-code" dir="ltr" key={index}>{part}</bdi>
    : <Fragment key={index}>{part}</Fragment>)
}

function CopyButton({ code }) {
  const [status, setStatus] = useState("")
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(""), 1600)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus("کپی شد")
    } catch {
      const field = document.createElement("textarea")
      field.value = code
      field.style.position = "fixed"
      field.style.opacity = "0"
      document.body.append(field)
      field.select()
      const copied = document.execCommand("copy")
      field.remove()
      setStatus(copied ? "کپی شد" : "کپی انجام نشد")
    }
  }
  return <button className="small-button" onClick={copy}><Icon name="copy" size={15}/><span aria-live="polite">{status || "کپی کد"}</span></button>
}


export function CodeBlock({ course, code, output }) {
  const Highlight = course.runtime?.Highlight
  return <div className="code-block">
    <div className="code-head"><CopyButton code={code}/><span dir="ltr">{course.language.label}</span></div>
    <pre dir="ltr"><code>{Highlight ? <Highlight code={code}/> : code}</code></pre>
    {output && <div className="code-output"><span>نمونهٔ خروجی یا خطا</span><pre dir="ltr">{output}</pre></div>}
  </div>
}

function downloadFile(code, filename) {
  const url = URL.createObjectURL(new Blob([code], { type: "text/plain;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function Editor({ course, file, draftKey, progress, saveDraft }) {
  const { Runner, Checker } = course.runtime ?? {}
  const { filename, starter, runOptions, checks } = file
  const draft = progress.drafts[draftKey]
  const code = typeof draft === "string" ? draft : starter
  const title = "ویرایشگر " + course.language.name
  return <div className="editor">
    <div className="editor-head"><bdi dir="ltr">{filename}</bdi><span>{title}</span></div>
    <textarea dir="ltr" spellCheck="false" aria-label={"ویرایش کد " + course.language.name} value={code} onChange={(event) => saveDraft(draftKey, event.target.value)}/>
    {Runner && <Runner source={code} filename={filename} {...runOptions}/>}
    {Checker && checks?.length > 0 && <Checker source={code} filename={filename} tests={checks}/>}
    <div className="editor-actions">
      <CopyButton code={code}/>
      <button type="button" className="small-button" onClick={() => downloadFile(code, filename)}><Icon name="download" size={15}/> ذخیرهٔ فایل {course.language.name}</button>
    </div>
  </div>
}
