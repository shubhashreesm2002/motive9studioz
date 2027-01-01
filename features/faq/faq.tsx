import { Host, SectionHeading } from "@/components/section-heading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { QUESTION_GROUPS } from "./questions"

const FIRST = QUESTION_GROUPS[0].questions[0].question

export function Faq() {
  return (
    <section
      id="faq"
      className="wrap grid gap-x-10 min-[900px]:grid-cols-[5fr_7fr]"
    >
      <div className="head left">
        <Host job="shot">Questions</Host>
        <SectionHeading lead="Good to know" rest="before you start." />
      </div>
      <div className="flex flex-col gap-10">
        {QUESTION_GROUPS.map(({ title, questions }) => (
          <div key={title} className="flex flex-col gap-3">
            <h3 className="text-lg text-muted-foreground">{title}</h3>
            {/* Closed answers stay in the page, so search engines and Find can read them. */}
            <Accordion multiple hiddenUntilFound defaultValue={[FIRST]}>
              {questions.map(({ question, answer }) => (
                <AccordionItem key={question} value={question}>
                  <AccordionTrigger className="min-h-15 items-center px-5 text-lg font-bold">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="px-1 text-base text-muted-foreground">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  )
}
