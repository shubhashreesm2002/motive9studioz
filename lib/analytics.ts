declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/** Pushes an event to the data layer, ready for whichever analytics tool is added. */
export function track(event: string, detail: string) {
  ;(window.dataLayer ??= []).push({ event, detail })
}
