"use client"

import { useState, type ReactNode, type SubmitEvent } from "react"

import {
  UNDECIDED,
  useEnquiry,
  WANTS,
  type Want,
} from "@/components/enquiry/enquiry-provider"
import { Host } from "@/components/section-heading"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/kgcraft-button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { track } from "@/lib/analytics"
import { DIVISIONS } from "@/lib/content/styles"
import { findProblems, readBrief, writeBrief, type BriefField } from "./brief"

const ALL_STYLES = DIVISIONS.flatMap(({ styles }) => styles)

export function BriefForm() {
  const {
    division,
    setDivision,
    style,
    setStyle,
    want,
    setWant,
    brief,
    setBrief,
  } = useEnquiry()
  /** The styles of the chosen division, or all of them while it is open. */
  const styles =
    DIVISIONS.find(({ name }) => name === division)?.styles ?? ALL_STYLES
  const [problems, setProblems] = useState<ReturnType<typeof findProblems>>([])

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = readBrief(form)
    const found = findProblems(values)
    setProblems(found)
    if (found.length > 0) {
      form.querySelector<HTMLElement>(`[name="${found[0].field}"]`)!.focus()
      return
    }
    setBrief(writeBrief(values))
    track("form_submit", `${values.want} / ${values.division}`)
  }

  /** What a control needs to be tied to its label and its error. */
  const control = (name: BriefField) => {
    const isInvalid = problems.some(({ field }) => field === name)
    return {
      id: `brief-${name}`,
      name,
      "aria-invalid": isInvalid,
      "aria-describedby": isInvalid ? `brief-${name}-error` : undefined,
    }
  }

  const row = (
    name: BriefField,
    label: string,
    input: ReactNode,
    wide = false
  ) => {
    const problem = problems.find(({ field }) => field === name)
    return (
      <Field
        data-invalid={problem !== undefined}
        className={wide ? "sm:col-span-2" : undefined}
      >
        <FieldLabel htmlFor={`brief-${name}`}>{label}</FieldLabel>
        {input}
        {problem && (
          <FieldError id={`brief-${name}-error`}>
            Please add {problem.needs}.
          </FieldError>
        )}
      </Field>
    )
  }

  return (
    <form noValidate hidden={brief !== null} onSubmit={submit}>
      <FieldGroup className="grid items-start gap-x-4 gap-y-5 sm:grid-cols-2">
        {row(
          "name",
          "Name",
          <Input {...control("name")} autoComplete="name" required />
        )}
        {row(
          "business",
          "Business",
          <Input {...control("business")} autoComplete="organization" />
        )}
        {row(
          "phone",
          "WhatsApp number",
          <Input
            {...control("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
          />
        )}
        {row(
          "email",
          "Email (optional)",
          <Input
            {...control("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
          />
        )}
        {row(
          "want",
          "I want",
          <NativeSelect
            {...control("want")}
            value={want}
            onChange={(event) => setWant(event.target.value as Want)}
          >
            {WANTS.map((option) => (
              <NativeSelectOption key={option}>{option}</NativeSelectOption>
            ))}
          </NativeSelect>
        )}
        {row(
          "division",
          "Kind of video",
          <NativeSelect
            {...control("division")}
            value={division}
            onChange={(event) => {
              setDivision(event.target.value)
              setStyle("")
            }}
          >
            <NativeSelectOption>{UNDECIDED}</NativeSelectOption>
            {DIVISIONS.map(({ name }) => (
              <NativeSelectOption key={name}>{name}</NativeSelectOption>
            ))}
          </NativeSelect>
        )}
        {row(
          "style",
          "Style, if you know it",
          <>
            <Input
              {...control("style")}
              list="style-names"
              autoComplete="off"
              value={style}
              onChange={(event) => setStyle(event.target.value)}
            />
            <datalist id="style-names">
              {styles.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </>,
          true
        )}
        {row(
          "topic",
          "What are you selling or teaching?",
          <Textarea {...control("topic")} required />,
          true
        )}
        {row(
          "ref",
          "Link to footage, product or reference (optional)",
          <Input {...control("ref")} type="url" inputMode="url" />,
          true
        )}
        {row(
          "deadline",
          "Deadline (optional)",
          <Input {...control("deadline")} />
        )}
        {row(
          "language",
          "Language",
          <NativeSelect {...control("language")}>
            <NativeSelectOption>English</NativeSelectOption>
            <NativeSelectOption>Kannada</NativeSelectOption>
          </NativeSelect>
        )}
        <Button size="xl" type="submit" className="sm:col-span-2">
          Create my WhatsApp message
        </Button>
        <div className="text-muted-foreground sm:col-span-2">
          <Host job="check">Checked before it reaches you.</Host>
        </div>
      </FieldGroup>
    </form>
  )
}
