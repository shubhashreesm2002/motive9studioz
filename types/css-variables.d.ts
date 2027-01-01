import "react"

declare module "react" {
  /** Allows CSS variables in style props. */
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined
  }
}
