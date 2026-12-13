export function describeInput(test, filename) {
  if (Object.hasOwn(test, "inputLabel")) return test.inputLabel
  if (test.argv) return ["python", filename, ...test.argv].join(" ")
  if (test.kind === "call") return test.target + "(" + test.args.map((part) => JSON.stringify(part)).join(", ") + ")"
  return test.input.join("\n")
}

export function describeExpected(test) {
  if (test.expectedLabel) return test.expectedLabel
  if (test.mode === "choice") return "در هر اجرا یکی از " + test.expected.join("، ") + " و در مجموع دست‌کم دو انتخاب متفاوت"
  if (test.retry) return "پیام خطا، سپس " + test.expected
  if (test.mode) return String(test.expected)
  if (typeof test.expected === "boolean") return test.expected ? "True" : "False"
  return JSON.stringify(test.expected)
}
