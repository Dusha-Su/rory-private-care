import { photos, rory, scopeSections, sources } from "../content";

export function Scope() {
  return (
    <article className="scope">
      <header className="scope-hero">
        <img src={photos.area.src} alt="" style={{ objectPosition: photos.area.position }} />
        <div className="scope-shade" aria-hidden="true" />
        <div className="scope-hero-copy">
          <p className="eyebrow">Rory · Texas CNA</p>
          <h1>How care works.</h1>
          <p>He is one person. You hire him and you pay him. He is not an agency.</p>
        </div>
      </header>
      <div className="scope-body wrap">
        <nav className="scope-jump" aria-label="On this page">
          {scopeSections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
        {scopeSections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            {section.blocks.map((block, index) => {
              if (block.type === "p") return <p key={index}>{block.text}</p>;
              if (block.type === "ul") {
                return (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              const external = block.href.startsWith("http");
              return (
                <p key={index} className="scope-link">
                  <a
                    href={block.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    {block.label}
                  </a>
                </p>
              );
            })}
          </section>
        ))}
        <section id="notice" aria-labelledby="notice-title">
          <h2 id="notice-title">A plain notice</h2>
          <p>
            This page is general information. It is not legal advice, tax advice, or insurance
            advice. Laws change. For a specific situation, ask a qualified professional.
          </p>
          <p>Last updated {rory.updated}.</p>
          <ul>
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
