import type { Ref } from "react"
import { clipSrc, stillSrc, type ClipName } from "@/lib/content/films"

/** Still frame of a clip. The stylesheet sizes it to its frame, so it carries no width or height. */
export function Still({
  clip,
  className = "",
}: {
  clip: ClipName
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`sh ${className}`.trim()}
      src={stillSrc(clip)}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  )
}

/** Silent loop that shows its still and downloads nothing more until playClip is called. */
export function Clip({
  clip,
  ref,
}: {
  clip: ClipName
  ref?: Ref<HTMLVideoElement>
}) {
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={stillSrc(clip)}
      data-clip={clipSrc(clip)}
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}

export function playClip(video: HTMLVideoElement) {
  if (!video.src) video.src = video.dataset.clip!
  video.play().catch(() => {})
}
