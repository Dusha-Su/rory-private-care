import { Link } from "react-router-dom";
import { credentials, registryUrl, rory } from "../content";
import { Reveal } from "./Reveal";

export function Proof() {
  return (
    <section className="proof" aria-labelledby="proof-title">
      <div className="proof-grid wrap">
        <Reveal>
          <figure className="portrait">
            {rory.photo ? (
              <img src={rory.photo} alt="Rory, Texas CNA" />
            ) : (
              <div className="portrait-plate" role="img" aria-label="Portrait of Rory coming">
                <span className="portrait-mark" aria-hidden="true">
                  R
                </span>
                <span className="portrait-kicker">Portrait coming</span>
                <strong>Rory</strong>
                <span>Texas CNA</span>
              </div>
            )}
          </figure>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">Proof</p>
            <h2 id="proof-title">You can check the certification.</h2>
          </Reveal>
          <ul className="cred-list">
            {credentials.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.04}>
                <li>
                  <span>{item.label}</span>
                  <p>{item.detail}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="proof-links">
            <a href={registryUrl} target="_blank" rel="noreferrer">
              Texas HHSC Nurse Aide Registry
            </a>
            <Link to="/how-care-works">How care works</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
