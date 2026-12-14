import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { faq } from "../content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-title">Before you call.</h2>
        <div className="faq-list">
          {faq.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            const external = item.href?.startsWith("http");
            return (
              <div className={isOpen ? "faq-item is-open" : "faq-item"} key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.q}</span>
                  <span className="faq-mark" aria-hidden="true">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      style={{ overflow: "hidden" }}
                      initial={{ height: 0, opacity: reduce ? 1 : 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: reduce ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="faq-panel">
                        <p>{item.a}</p>
                        {item.href && item.hrefLabel ? (
                          external ? (
                            <a href={item.href} target="_blank" rel="noreferrer">
                              {item.hrefLabel}
                            </a>
                          ) : (
                            <Link to={item.href}>{item.hrefLabel}</Link>
                          )
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
