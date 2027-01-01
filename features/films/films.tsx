import { Character } from "@/components/character"
import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/tracked-link"
import { Host, SectionHeading } from "@/components/section-heading"
import { FILMS } from "@/lib/content/films"
import { FilmButton } from "./film-button"
import "./films.css"

export function Films() {
  return (
    <section id="work" className="wrap work">
      <div className="head">
        <Host job="shot">Done for you</Host>
        <SectionHeading lead="Rather not edit?" rest="We’ll do it." />
        <p>Motive9 also edits videos for brands. These are ours, with sound.</p>
      </div>
      <div className="films">
        {FILMS.map((film, i) => (
          <Reveal
            as="article"
            key={film.id}
            className="film"
            index={i}
            tilt={16}
          >
            <Character id={film.host} />
            <FilmButton film={film} />
            <h3>{film.name}</h3>
            <p>{film.text}</p>
            <p className="made">{film.style}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-10 flex justify-center">
        <ButtonLink href="#contact" trackAs="cta_service">
          Send us your clip
        </ButtonLink>
      </p>
    </section>
  )
}
