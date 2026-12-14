import { photos, story } from "../content";
import { Reveal, Unmask } from "./Reveal";

export function Story() {
  return (
    <section className="story" aria-labelledby="story-title">
      <Unmask className="story-media">
        <img
          src={photos.afternoon.src}
          alt={photos.afternoon.alt}
          style={{ objectPosition: photos.afternoon.position }}
        />
      </Unmask>
      <Reveal className="story-card">
        <p className="eyebrow">His grandmother</p>
        <h2 id="story-title">Barbara, called Gigi.</h2>
        {story.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        <p className="sign">Rory</p>
      </Reveal>
    </section>
  );
}
