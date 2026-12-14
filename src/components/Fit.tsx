import { Reveal } from "./Reveal";

export function Fit() {
  return (
    <section className="fit" aria-labelledby="fit-title">
      <div className="wrap fit-grid">
        <Reveal>
          <p className="eyebrow">Fit</p>
          <h2 id="fit-title">He is the person in the room.</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="fit-lead">
            Bathing, toileting, and transfers are him. The same man each visit, not a rota.
          </p>
          <ul>
            <li>In-home care, including when someone is bed bound</li>
            <li>Memory loss, from more than a year on a memory-care unit</li>
            <li>Getting out: appointments, errands, and outings</li>
          </ul>
          <p>
            He will say so when he is the wrong person. He works alone. He does not send someone
            else. He is not a home health agency, a hospice, or a personal assistance agency.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
