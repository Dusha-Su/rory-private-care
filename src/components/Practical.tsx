import { photos, rory } from "../content";
import { Reveal } from "./Reveal";

const stats = [
  { figure: "$35", label: "an hour to start" },
  { figure: "3 hr", label: "minimum visit" },
  { figure: "3 days", label: "usual start after you talk" },
  { figure: "Any hour", label: "days, nights, weekends" },
];

export function Practical() {
  return (
    <section className="practical" aria-labelledby="practical-title">
      <h2 id="practical-title" className="visually-hidden">
        Rate, hours, and area
      </h2>
      <div className="stats">
        {stats.map((stat) => (
          <Reveal key={stat.figure} className="stat">
            <b>{stat.figure}</b>
            <span>{stat.label}</span>
          </Reveal>
        ))}
      </div>
      <div className="practical-copy wrap">
        <Reveal>
          <p>
            The consultation and the quote are free. He takes cash, Zelle, debit, or check.
          </p>
          <p>
            He can buy supplies and food inside a cap you agree, billed apart from the hourly
            rate. He will say if he thinks a different product is better, and he will follow a
            preference you already have.
          </p>
        </Reveal>
      </div>
      <article className="area">
        <img
          src={photos.area.src}
          alt={photos.area.alt}
          style={{ objectPosition: photos.area.position }}
        />
        <div className="area-shade" aria-hidden="true" />
        <div className="area-copy">
          <p className="eyebrow">The area</p>
          <h2>Close enough for a late call.</h2>
          <p>
            {rory.area}. If you are farther out, call. He wants to be near enough to come when
            the night goes wrong.
          </p>
        </div>
      </article>
    </section>
  );
}
