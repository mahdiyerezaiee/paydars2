import React, { useState } from "react"
import { Icon } from "../icons.jsx"
import { fa } from "../format.js"
import { InlineText } from "./code.jsx"

export function Quiz({ quiz, completed, onComplete }) {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const score = quiz.filter(([, , answer], index) => answers[index] === answer).length
  const passed = checked && score === quiz.length
  return <form className="content-card quiz" onSubmit={(event) => { event.preventDefault(); setChecked(true) }}>
    <h2>آزمون پایان هفته</h2>
    {quiz.map(([question, choices, answer, explanation], index) => <fieldset key={question}>
      <legend>{fa(index + 1)}. <InlineText text={question}/></legend>
      {choices.map((choice, choiceIndex) => <label className={"choice" + (checked && answer === choiceIndex ? " correct" : checked && answers[index] === choiceIndex ? " incorrect" : "")} key={choice}>
        <input type="radio" name={"question-" + index} required checked={answers[index] === choiceIndex} onChange={() => { setAnswers({ ...answers, [index]: choiceIndex }); setChecked(false) }}/><InlineText text={choice}/>
      </label>)}
      {checked && <p className="explanation"><InlineText text={explanation}/></p>}
    </fieldset>)}
    <div className="quiz-actions"><button type="submit" className="button primary">بررسی جواب‌ها</button>
      {passed && !completed && <button type="button" className="button secondary" onClick={onComplete}><Icon name="check" size={18}/> ثبت تکمیل هفته</button>}
      {completed && <span className="success-note"><Icon name="check" size={18}/> هفته تکمیل شده است</span>}
    </div>
    <p className="muted" aria-live="polite">{checked ? fa(score) + " پاسخ درست از " + fa(quiz.length) + (passed ? "." : " · می‌توانی پاسخ‌هایت را دوباره بررسی کنی.") : "برای ثبت تکمیل هفته، به همهٔ سؤال‌ها درست پاسخ بده."}</p>
  </form>
}
