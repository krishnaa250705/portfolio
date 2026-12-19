import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'
import { films } from '../data/company'
import { SectionHeading } from './SectionHeading'

function FilmCard({ film }: { film: typeof films[number] }) {
  const [playing, setPlaying] = useState(false)
  const [thumbnail, setThumbnail] = useState(true)
  return <article className="film-card">
    <div className="film-media">
      {playing
        ? <iframe src={'https://www.youtube-nocookie.com/embed/' + film.id + '?autoplay=1'} title={film.englishTitle} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
        : <button className="film-play" onClick={() => setPlaying(true)} aria-label={'Play ' + film.englishTitle}>
          {thumbnail && <img src={'https://i.ytimg.com/vi/' + film.id + '/hqdefault.jpg'} alt="" loading="lazy" onError={() => setThumbnail(false)}/>}
          <span className="play-circle"><Play fill="currentColor" size={21}/></span>
        </button>}
    </div>
    <div className="film-info"><div><span className="small-label">A SHORT FILM BY TRIVEDA ADDS</span><h3 lang="ml">{film.title}</h3><p>{film.englishTitle}</p></div>
      <a className="text-link" href={'https://www.youtube.com/watch?v=' + film.id} target="_blank" rel="noreferrer">Watch on YouTube <ExternalLink size={15}/></a>
    </div>
  </article>
}

export function ShortFilms() {
  return <section id="films" className="section films-section"><div className="container">
    <SectionHeading label="ORIGINAL SHORT FILMS" title="Stories Created by Triveda Adds" description="Beyond advertising, we believe in the power of storytelling. Explore our short films, creative concepts and visual storytelling projects produced by Triveda Adds."/>
    <div className="film-grid">{films.map(film => <FilmCard key={film.id} film={film}/>)}</div>
  </div></section>
}
