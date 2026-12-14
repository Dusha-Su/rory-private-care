import { photos } from "../content";
import { Unmask } from "./Reveal";

const paths = [
  {
    photo: photos.home,
    kicker: "In the house",
    title: "Bedside, and the ordinary day.",
    body: "When someone is bed bound, he does the care in the bed. When they are not, he still shows up as the same person: washing, meals, the room they already know.",
  },
  {
    photo: photos.out,
    kicker: "Out of the house",
    title: "Appointments, errands, a reason to leave.",
    body: "He rides in your car or a ride service. He drives your car only when your Texas policy lists him as a driver. He does not bring a vehicle.",
  },
];

export function Paths() {
  return (
    <section className="paths" aria-label="Where he works">
      {paths.map((path) => (
        <article className="path" key={path.kicker}>
          <Unmask className="path-media">
            <img
              src={path.photo.src}
              alt={path.photo.alt}
              style={{ objectPosition: path.photo.position }}
            />
          </Unmask>
          <div className="path-shade" aria-hidden="true" />
          <div className="path-copy">
            <p className="eyebrow">{path.kicker}</p>
            <h2>{path.title}</h2>
            <p>{path.body}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
