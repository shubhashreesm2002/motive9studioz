"use client"

import {
  createContext,
  use,
  useCallback,
  useState,
  type ReactNode,
} from "react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/kgcraft-button"
import { track } from "@/lib/analytics"
import { getFilm, stillSrc, type Film, type FilmId } from "@/lib/content/films"

const OpenFilmContext = createContext<((id: FilmId) => void) | null>(null)

/** Returns a function that plays a film, with sound, in the pop-up player. */
export function useOpenFilm() {
  const openFilm = use(OpenFilmContext)
  if (!openFilm)
    throw new Error("useOpenFilm needs a FilmPlayerProvider above it")
  return openFilm
}

export function FilmPlayerProvider({ children }: { children: ReactNode }) {
  const [film, setFilm] = useState<Film | null>(null)

  const openFilm = useCallback((id: FilmId) => {
    setFilm(getFilm(id))
    track("film_open", id)
  }, [])

  return (
    <OpenFilmContext value={openFilm}>
      {children}
      <Dialog
        open={film !== null}
        onOpenChange={(open) => !open && setFilm(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="w-auto max-w-none bg-transparent p-0 sm:max-w-none"
        >
          <DialogTitle className="sr-only">
            {film?.name ?? "Film player"}
          </DialogTitle>
          {film && (
            <video
              autoPlay
              controls
              playsInline
              src={film.src}
              poster={stillSrc(film.clip)}
              className="aspect-9/16 h-[min(86dvh,calc(92vw*16/9))] max-w-none rounded-3xl bg-black"
            />
          )}
          <DialogClose
            render={
              <Button
                variant="outline"
                size="lg"
                className="absolute top-3 right-3 px-4"
              />
            }
          >
            Close
          </DialogClose>
        </DialogContent>
      </Dialog>
    </OpenFilmContext>
  )
}
