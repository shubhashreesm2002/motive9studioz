"use client"

import { LoopClip } from "@/components/loop-clip"
import { useOpenFilm } from "@/components/film-player"
import type { Film } from "@/lib/content/films"

/** The film's silent loop. Opens the film with sound. */
export function FilmButton({ film }: { film: Film }) {
  const openFilm = useOpenFilm()
  return (
    <button
      aria-label={`Play ${film.name} with sound`}
      onClick={() => openFilm(film.id)}
    >
      <LoopClip clip={film.clip} />
      <span className="pl">
        Play<em> with sound</em>
      </span>
    </button>
  )
}
