import Image from "next/image"
import { LiveEyes } from "@/components/live-eyes/live-eyes"
import type { JobId } from "@/lib/content/jobs"

type Props = {
  id: JobId
  className?: string
  /** Loads the picture at once instead of when it comes near the screen. */
  eager?: boolean
}

/** The character that stands for one of the six jobs. Decorative, so it is hidden from screen readers. */
export function Character({ id, className = "", eager = false }: Props) {
  return (
    <span className={`puff ${className}`.trim()}>
      <Image
        src={`/assets/team/body/${id}.webp`}
        alt=""
        width={640}
        height={640}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
      />
      <LiveEyes job={id} />
    </span>
  )
}
