import { Link } from "react-router-dom";
import { credits, rory } from "../content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="nav-name">Rory</p>
          <p>Texas CNA. Private care, hired directly.</p>
        </div>
        <div>
          <a href={rory.phoneHref}>{rory.phoneDisplay}</a>
          <a href={rory.emailHref}>{rory.email}</a>
          <Link to="/how-care-works">How care works</Link>
        </div>
        <p className="credits">
          Photographs by {credits.join(", ")} on Pexels. The people shown are not Rory’s clients.
          Last updated {rory.updated}.
        </p>
      </div>
    </footer>
  );
}
