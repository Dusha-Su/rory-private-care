import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { rory } from "../content";

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "nav is-solid" : "nav"}>
      <Link to="/" className="nav-name">
        Rory
      </Link>
      <nav className="nav-links" aria-label="Contact">
        <a href={rory.phoneHref}>Call</a>
        <a href={rory.emailHref}>Email</a>
      </nav>
    </header>
  );
}
