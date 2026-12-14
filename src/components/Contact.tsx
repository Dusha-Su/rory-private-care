import { photos, rory } from "../content";

export function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <img
        src={photos.night.src}
        alt={photos.night.alt}
        style={{ objectPosition: photos.night.position }}
      />
      <div className="contact-shade" aria-hidden="true" />
      <div className="contact-copy">
        <p className="eyebrow">Free consultation</p>
        <h2 id="contact-title">Call him.</h2>
        <a className="contact-phone" href={rory.phoneHref}>
          {rory.phoneDisplay}
        </a>
        <a className="contact-email" href={rory.emailHref}>
          {rory.email}
        </a>
        <p>{rory.area}.</p>
      </div>
    </section>
  );
}
