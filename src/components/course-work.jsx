import React from "react"
import { Icon } from "../icons.jsx"
import { fa } from "../format.js"
import { Editor, InlineText } from "./code.jsx"
import { BackToCourse, ReferenceLink } from "./course-nav.jsx"

export function CourseProject({ course, progress, toggleMilestone, saveDraft }) {
  const { project } = course
  return <>
    <BackToCourse course={course}/>
    <section className="lesson-banner"><span className="topic-icon yellow"><Icon name="project" size={27}/></span><div>
      <span className="lesson-kicker">پروژهٔ پایانی <span>·</span> <bdi dir="ltr">Final Project</bdi></span>
      <h1>{project.title}</h1><p>{project.description}</p>
    </div></section>
    {project.milestones?.length > 0 && <section className="content-card mt-4">
      <div className="section-heading"><h2>مراحل ساخت پروژه</h2><span className="week-badge">{fa(progress.project.length)} از {fa(project.milestones.length)} مرحله</span></div>
      {project.milestones.map(([title, text], index) => <label className="milestone" key={title}><input type="checkbox" checked={progress.project.includes(index)} onChange={() => toggleMilestone(index)}/><span><strong>{title}</strong><span><InlineText text={text}/></span></span></label>)}
    </section>}
    {project.file && <section className="content-card mt-4"><h2>قالب شروع</h2><Editor course={course} file={project.file} draftKey="project" progress={progress} saveDraft={saveDraft}/></section>}
    {project.reference && <div className="lesson-footer"><ReferenceLink reference={project.reference}/></div>}
  </>
}

export function CoursePlayground({ course, progress, saveDraft }) {
  const { playground } = course
  return <>
    <BackToCourse course={course}/>
    <section className="lesson-banner"><span className="topic-icon mint"><Icon name="play" size={27}/></span><div><h1>{playground.title}</h1><p>{playground.description}</p></div></section>
    <section className="content-card playground-editor"><Editor course={course} file={playground.file} draftKey="playground" progress={progress} saveDraft={saveDraft}/></section>
  </>
}
