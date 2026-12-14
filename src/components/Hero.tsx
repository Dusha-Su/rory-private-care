import { motion, useReducedMotion } from "framer-motion";
import { photos, rory } from "../content";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero">
      <motion.img
        className="hero-img"
        src={photos.hero.src}
        alt={photos.hero.alt}
        style={{ objectPosition: photos.hero.position }}
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduce ? 0 : 1.8, ease }}
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          Rory
        </motion.p>
        <h1>
          <motion.span
            className="hero-line"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: reduce ? 0 : 0.08 }}
          >
            He looks after your parent at home.
          </motion.span>
        </h1>
        <motion.p
          className="lede"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.18 }}
        >
          North side of San Antonio and the Hill Country.
        </motion.p>
        <motion.p
          className="role"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.26 }}
        >
          Texas CNA. Five years in nursing homes, rehabilitation, and memory care.
        </motion.p>
        <div className="hero-actions">
          <a className="btn btn-fill" href={rory.phoneHref}>
            Call {rory.phoneDisplay}
          </a>
          <a className="btn btn-ghost" href={rory.emailHref}>
            Email him
          </a>
        </div>
        <p className="facts">From $35 an hour. Three-hour minimum. Day or night. Usually within 3 days.</p>
      </div>
    </section>
  );
}
