import React, { useEffect, useRef, useState } from "react"
import { Icon } from "../../icons.jsx"
import { createPythonWorker } from "./worker.js"

const statusLabels = {
  idle: "برای دیدن نتیجه، کد را اجرا کن.",
  loading: "در حال آماده‌سازی پایتون…",
  running: "در حال اجرای کد…",
  success: "اجرا تمام شد.",
  error: "اجرا با خطا تمام شد.",
  stopped: "اجرا متوقف شد.",
  timeout: "اجرا به محدودیت زمانی رسید و متوقف شد.",
  unavailable: "آماده‌سازی پایتون کامل نشد. دوباره امتحان کن.",
}
const emptyFiles = []

export function PythonRunner({ source, filename, initialInput = "", initialArgs = "", initialFiles = emptyFiles, initialPytest = false }) {
  const [input, setInput] = useState(initialInput)
  const [args, setArgs] = useState(initialArgs)
  const [files, setFiles] = useState(() => initialFiles.map((file, index) => ({ ...file, id: index })))
  const [pytest, setPytest] = useState(initialPytest)
  const [status, setStatus] = useState("idle")
  const [output, setOutput] = useState([])
  const [formError, setFormError] = useState("")
  const active = useRef(null)
  const nextFileId = useRef(initialFiles.length)
  const busy = status === "loading" || status === "running"

  function release() {
    if (!active.current) return
    clearTimeout(active.current.timer)
    active.current.stop()
    active.current = null
  }

  useEffect(() => () => release(), [])

  function finish(status) {
    release()
    setStatus(status)
  }

  function run() {
    if (active.current) return
    setFormError("")
    if (!source.trim()) {
      setFormError("اول چند خط کد در ویرایشگر بنویس.")
      return
    }
    const names = new Set([filename])
    const auxiliary = []
    for (const { name, content } of files) {
      const cleaned = name.trim()
      if (!/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,79}$/.test(cleaned) || names.has(cleaned)) {
        setFormError("برای هر فایل جانبی یک نام انگلیسی یکتا بنویس، مثل data.csv.")
        return
      }
      names.add(cleaned)
      auxiliary.push({ name: cleaned, content })
    }

    setOutput([])
    setStatus("loading")
    try {
      const execution = createPythonWorker()
      active.current = execution
      execution.timer = setTimeout(() => finish("unavailable"), 60_000)
      execution.worker.onmessage = ({ data }) => {
        if (active.current !== execution) return
        switch (data.type) {
          case "running":
            setStatus("running")
            clearTimeout(execution.timer)
            execution.timer = setTimeout(() => finish("timeout"), 25_000)
            break
          case "output":
            setOutput((current) => [...current, ...data.chunks])
            break
          case "done":
            finish(data.success ? "success" : "error")
            break
          case "failure":
            setOutput((current) => [...current, { stream: "stderr", text: data.message }])
            finish(data.started ? "error" : "unavailable")
            break
        }
      }
      execution.worker.onerror = (event) => {
        if (active.current !== execution) return
        if (event.message) setOutput([{ stream: "stderr", text: event.message }])
        finish("unavailable")
      }
      execution.start({ source, filename, input, argv: args.split(/\r?\n/).filter((item) => item.length), files: auxiliary, pytest })
    } catch (error) {
      setOutput([{ stream: "stderr", text: error.message }])
      finish("unavailable")
    }
  }

  function editFile(id, field, value) {
    setFiles((current) => current.map((file) => file.id === id ? { ...file, [field]: value } : file))
  }

  return <section className="python-runner" aria-label="اجرای پایتون">
    <label className="runner-label">
      <strong>ورودی برنامه</strong>
      <small>اگر کد <bdi dir="ltr">input()</bdi> دارد، هر پاسخ را در یک خط بنویس.</small>
      <textarea className="runner-input" dir="auto" rows={2} placeholder="اختیاری" value={input} onChange={(event) => setInput(event.target.value)}/>
    </label>
    <details className="runner-settings">
      <summary>آرگومان‌ها، فایل‌های جانبی و pytest</summary>
      <label className="runner-label">
        <strong>آرگومان‌های خط فرمان</strong><small>هر آرگومان را در یک خط جدا بنویس.</small>
        <textarea className="runner-input" dir="ltr" rows={2} value={args} onChange={(event) => setArgs(event.target.value)}/>
      </label>
      <label className="runner-check"><input type="checkbox" checked={pytest} onChange={(event) => setPytest(event.target.checked)}/> این فایل را با pytest اجرا کن</label>
      {files.map((file, index) => <div className="runner-file" key={file.id}>
        <label className="runner-label">
          <strong>نام فایل جانبی {index + 1}</strong>
          <input className="runner-input" dir="ltr" placeholder="data.csv" value={file.name} onChange={(event) => editFile(file.id, "name", event.target.value)}/>
        </label>
        <label className="runner-label">
          <strong>محتوای فایل</strong>
          <textarea className="runner-input" dir="ltr" spellCheck={false} rows={3} value={file.content} onChange={(event) => editFile(file.id, "content", event.target.value)}/>
        </label>
        <button type="button" className="small-button" onClick={() => setFiles((current) => current.filter(({ id }) => id !== file.id))}>برداشتن این فایل از اجرا</button>
      </div>)}
      <button type="button" className="small-button mt-2" onClick={() => {
        const id = nextFileId.current++
        setFiles((current) => [...current, { id, name: "", content: "" }])
      }}>افزودن فایل متنی</button>
      <p className="muted">فایل‌های جانبی فقط در همین اجرا در دسترس برنامه‌اند. بسته‌هایی مثل pytest هنگام نیاز از اینترنت دریافت می‌شوند.</p>
    </details>
    <div className="runner-actions">
      <button type="button" className="button primary" onClick={run} disabled={busy}><Icon name="play" size={16}/> اجرای کد</button>
      {busy && <button type="button" className="button secondary" onClick={() => finish("stopped")}><Icon name="stop" size={16}/> توقف اجرا</button>}
    </div>
    {formError && <p className="runner-error" role="alert">{formError}</p>}
    <div className="runner-console">
      <div className="runner-console-head"><strong>خروجی و خطاها</strong><span role="status">{statusLabels[status]}</span></div>
      {output.length > 0
        ? <pre dir="ltr" tabIndex={0} aria-label="خروجی برنامه">{output.map(({ stream, text }, index) => <span className={"runner-" + stream} key={index}>{text}</span>)}</pre>
        : status === "success" && <p className="runner-no-output">برنامه چیزی چاپ نکرد.</p>}
    </div>
  </section>
}
