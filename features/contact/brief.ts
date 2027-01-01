import { WANTS_PACK } from "@/components/enquiry/enquiry-provider"

const LINES = [
  ["Name", "name"],
  ["Business", "business"],
  ["WhatsApp", "phone"],
  ["Email", "email"],
  ["I want", "want"],
  ["Kind of video", "division"],
  ["Style", "style"],
  ["What I sell or teach", "topic"],
  ["Link", "ref"],
  ["Deadline", "deadline"],
  ["Language", "language"],
] as const

export type BriefField = (typeof LINES)[number][1]
export type BriefValues = Record<BriefField, string>

export function readBrief(form: HTMLFormElement) {
  const data = new FormData(form)
  return Object.fromEntries(
    LINES.map(([, field]) => [field, String(data.get(field)).trim()])
  ) as BriefValues
}

/** What is still missing, in the order the form asks for it. */
export function findProblems({ name, phone, email, topic, ref }: BriefValues) {
  const problems: { field: BriefField; needs: string }[] = []
  if (!name) problems.push({ field: "name", needs: "your name" })
  if (phone.replace(/\D/g, "").length < 8) {
    problems.push({
      field: "phone",
      needs: "a WhatsApp number with at least 8 digits",
    })
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    problems.push({ field: "email", needs: "a full email address" })
  }
  if (!topic) problems.push({ field: "topic", needs: "what you sell or teach" })
  if (ref && !/^https?:\/\/\S+\.\S+/.test(ref)) {
    problems.push({ field: "ref", needs: "a full link starting with https://" })
  }
  return problems
}

export function writeBrief(values: BriefValues) {
  const lines = LINES.filter(([, field]) => values[field]).map(
    ([label, field]) => `${label}: ${values[field]}`
  )
  const greeting =
    values.want === WANTS_PACK
      ? "Hi Motive9, I have a question about a Studio Master skill pack."
      : "Hi Motive9, I want to start a video with Studio Master."
  return [greeting, "", ...lines].join("\n")
}
