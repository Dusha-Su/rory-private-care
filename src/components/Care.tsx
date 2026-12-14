import { chapters } from "../content";
import { Reveal, Unmask } from "./Reveal";

export function Care() {
  return (
    <section className="care" aria-labelledby="care-title">
      <div className="care-intro wrap">
        <Reveal>
          <p className="eyebrow">The work</p>
          <h2 id="care-title">What he actually does.</h2>
        </Reveal>
      </div>
      {chapters.map((chapter, index) => (
        <article className={index % 2 ? "chapter is-flip" : "chapter"} key={chapter.title}>
          <Unmask className="chapter-media">
            <img
              src={chapter.photo.src}
              alt={chapter.photo.alt}
              style={{ objectPosition: chapter.photo.position }}
            />
          </Unmask>
          <Reveal className="chapter-copy" delay={0.05}>
            <p className="chapter-index">0{index + 1}</p>
            <h3>{chapter.title}</h3>
            <p>{chapter.body}</p>
          </Reveal>
        </article>
      ))}
    </section>
  );
}
