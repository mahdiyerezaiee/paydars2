import React, { useEffect, useRef, useState } from "react"
import { describeInput, describeExpected } from "./test-format.js"
import { graderProgram } from "./grader.js"
import { createPythonWorker } from "./worker.js"
import { Icon } from "../../icons.jsx"

const numberFormat = new Intl.NumberFormat("fa-IR")
const fa = (number) => numberFormat.format(number)
const detailLabels = {
  retry: "پیش از چاپ پاسخ نهایی، برای ورودی نامعتبر پیام خطا چاپ کن.",
  choice: "خروجی هر اجرا باید یکی از گزینه‌های ورودی باشد. با چند اجرای مستقل تغییر انتخاب را هم بررسی می‌کنیم.",
  usage: "اگر گزینه‌ای نرسید، راهنمای استفاده را چاپ کن.",
  "test-names": "دست‌کم دو تابع جدا با نامی که با test_ شروع شود بنویس.",
  "correct-tests": "نام تست‌هایی که اجرا شدند یا خطا دادند در نتیجه آمده است.",
  mutation: "اگر هیچ تستی خطا نداد، کد تست‌ها این پیاده‌سازی نادرست را تشخیص نداده است.",
  "no-error": "در این ورودی هیچ استثنایی ایجاد نشد.",
  timeout: "زمان اجرای این تست تمام شد. حلقه‌ها و شرط توقف را بررسی کن.",
}

function runTest({ source, filename, test, signal }) {
  return new Promise((resolve) => {
    let worker
    let timer
    let finished = false
    function finish(result) {
      if (finished) return
      finished = true
      clearTimeout(timer)
      signal.removeEventListener("abort", abort)
      worker?.stop()
      resolve(result)
    }
    function abort() { finish({ aborted: true }) }
    if (signal.aborted) return abort()
    signal.addEventListener("abort", abort, { once: true })
    try {
      worker = createPythonWorker()
      timer = setTimeout(() => finish({ unavailable: true }), 40_000)
      worker.worker.onerror = (event) => finish({ unavailable: true, error: event.message })
      worker.worker.onmessage = ({ data }) => {
        if (data.type === "running") {
          clearTimeout(timer)
          timer = setTimeout(() => finish({ passed: false, actual: "", detail: "timeout" }), 6_000)
        }
        if (data.type === "grade") finish(data.outcome)
        if (data.type === "failure") finish({ unavailable: true, error: data.message })
      }
      worker.start({ source, filename, grading: { test, program: graderProgram } })
    } catch (error) {
      finish({ unavailable: true, error: error.message })
    }
  })
}

function TestResult({ test, outcome, index, filename }) {
  const state = outcome ? (outcome.passed ? "passed" : "failed") : "pending"
  const labels = { passed: "قبول شد", failed: "قبول نشد", pending: "بررسی نشده" }
  return <li className={"check-test check-" + state}>
    <details open={state === "failed" ? true : undefined}>
      <summary>
        <span className="check-test-title">{fa(index + 1)}. {test.label}</span>
        <span className="check-test-state">{state !== "pending" && <Icon name={state === "passed" ? "check" : "close"} size={14}/>} {labels[state]}</span>
      </summary>
      <dl className="check-values">
        <div><dt>ورودی</dt><dd><pre dir="auto">{describeInput(test, filename)}</pre></dd></div>
        <div><dt>انتظار</dt><dd><pre dir="auto">{describeExpected(test)}</pre></dd></div>
        {outcome && <div><dt>{outcome.error ? "خطای پایتون" : "نتیجهٔ کد تو"}</dt><dd className={outcome.error ? "check-traceback" : ""}>
          <pre dir={outcome.error ? "ltr" : "auto"}>{outcome.error || outcome.actual || "«بدون خروجی»"}</pre>
        </dd></div>}
      </dl>
      {!outcome?.passed && detailLabels[outcome?.detail] && <p className="check-hint">{detailLabels[outcome.detail]}</p>}
    </details>
  </li>
}

export function ExerciseChecker({ tests, filename, source }) {
  const [snapshot, setSnapshot] = useState(null)
  const [results, setResults] = useState([])
  const [status, setStatus] = useState("ready")
  const [error, setError] = useState("")
  const active = useRef(null)
  useEffect(() => () => active.current?.abort(), [])

  async function check() {
    if (active.current) return
    setError("")
    if (!source.trim()) {
      setError("اول چند خط کد در ویرایشگر بنویس.")
      return
    }
    const controller = new AbortController()
    active.current = controller
    setSnapshot(source)
    setResults([])
    setStatus("running")
    for (const test of tests) {
      const outcome = await runTest({ source, filename, test, signal: controller.signal })
      if (outcome.aborted || active.current !== controller) return
      if (outcome.unavailable) {
        active.current = null
        setError(["اجرای تست در مرورگر آماده نشد. دوباره امتحان کن.", outcome.error].filter(Boolean).join("\n"))
        setStatus("interrupted")
        return
      }
      setResults((previous) => [...previous, outcome])
    }
    active.current = null
    setStatus("complete")
  }

  function stop() {
    active.current?.abort()
    active.current = null
    setStatus("interrupted")
  }

  const passed = results.filter((outcome) => outcome.passed).length
  const reviewed = snapshot !== null
  const count = fa(passed) + " از " + fa(tests.length) + " تست قبول شد."
  const statusText = status === "running"
    ? "در حال بررسی تست " + fa(results.length + 1) + " از " + fa(tests.length) + "…"
    : status === "complete" ? count
      : status === "interrupted" ? "بررسی کامل نشد. " + count : ""

  return <section className="exercise-checker" aria-label="بررسی خودکار تمرین">
    <div className="check-heading">
      <div>
        <h3>بررسی خودکار تمرین</h3>
        <p className="muted">{fa(tests.length)} تست با ورودی‌ها و حالت‌های مختلف</p>
      </div>
      <div className="check-actions">
        <button type="button" className="button primary" onClick={check} disabled={status === "running"}><Icon name="check" size={18}/> بررسی جواب</button>
        {status === "running" && <button type="button" className="button secondary" onClick={stop}>توقف بررسی</button>}
      </div>
    </div>
    <div role="status" className="check-status">{statusText}</div>
    {error && <div role="alert" className="check-error" dir="auto">{error}</div>}
    {reviewed && source !== snapshot && <p className="check-hint">کد تغییر کرده است. برای بررسی نسخهٔ جدید دوباره دکمه را بزن.</p>}
    {reviewed && <ol className="m-0 mt-[10px] grid list-none gap-[7px] p-0">{tests.map((test, index) => <TestResult key={test.label} test={test} index={index} outcome={results[index]} filename={filename}/>)}</ol>}
  </section>
}
