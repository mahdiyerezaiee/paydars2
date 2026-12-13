import { useEffect, useState } from "react"

function readProgress(initial, key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (!saved) return initial
    return {
      completed: Array.isArray(saved.completed) ? saved.completed : initial.completed,
      project: Array.isArray(saved.project) ? saved.project : initial.project,
      drafts: saved.drafts && typeof saved.drafts === "object" ? saved.drafts : initial.drafts,
      last: saved.last ?? initial.last,
    }
  } catch {
    return initial
  }
}

export function useCourseProgress(course, weekId) {
  const key = course.storage?.key ?? "pylearn.course." + course.id + ".v1"
  const [initial] = useState(() => ({ completed: [], project: [], drafts: {}, last: course.weeks[0]?.id }))
  const [saved, setSaved] = useState(null)
  const progress = saved ?? initial

  useEffect(() => {
    const restored = readProgress(initial, key)
    setSaved(weekId === undefined ? restored : { ...restored, last: weekId })
  }, [initial, key, weekId])

  useEffect(() => {
    if (!saved) return
    try { localStorage.setItem(key, JSON.stringify(saved)) } catch { /* Storage may be disabled. */ }
  }, [key, saved])

  function setProgress(update) {
    setSaved((previous) => update(previous ?? initial))
  }

  function saveDraft(draftKey, code) {
    setProgress((state) => ({ ...state, drafts: { ...state.drafts, [draftKey]: code } }))
  }

  function complete(id) {
    setProgress((state) => ({ ...state, completed: [...new Set([...state.completed, id])] }))
  }

  function toggleMilestone(index) {
    setProgress((state) => ({
      ...state,
      project: state.project.includes(index) ? state.project.filter((step) => step !== index) : [...state.project, index],
    }))
  }

  return { progress, saveDraft, complete, toggleMilestone }
}
