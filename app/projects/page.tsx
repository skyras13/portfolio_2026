import { PageHeader } from "@/components/PageHeader";
import { FeaturedVisual } from "@/components/FeaturedVisual";
import { CASE_STUDIES, FEATURED, GAMES, OTHER, type Other } from "@/lib/content";

export const metadata = { title: "Projects — Skyler Rasmussen" };

function OtherList({ items }: { items: Other[] }) {
  return (
    <div className="other-list">
      {items.map((p) => {
        const content = (
          <>
            <div className="other-cat">{p.category}</div>
            <div className="other-body">
              <div className="other-title">{p.title}</div>
              <div className="other-desc">{p.desc}</div>
            </div>
            <div className="other-stack">
              {p.stack.slice(0, 3).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="other-role">{p.role}</div>
            <div className="other-arrow">{p.href ? "↗" : "•"}</div>
          </>
        );
        return p.href ? (
          <a
            key={p.title}
            className="other-item"
            href={p.href}
            target="_blank"
            rel="noreferrer"
          >
            {content}
          </a>
        ) : (
          <div key={p.title} className="other-item">
            {content}
          </div>
        );
      })}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="page-body projects-page">
      <div className="container">
        <PageHeader
          kicker="projects"
          title={
            <>
              Products &amp; <em>platforms</em>.
            </>
          }
          sub="An AI-native networking platform I lead at Dorado. Three live products I co-own at Skdaddle LLC, each with iPhone and Android apps, plus a fourth on the way. Contract work in ag-tech, ed-tech, and tourism, and three games in development."
        />

        <section className="case-studies" aria-label="Case studies">
          <div className="other-head">
            <div className="other-head-line"></div>
            <div className="other-head-title">Case studies</div>
            <div className="other-head-line"></div>
          </div>
          <div className="case-grid">
            {CASE_STUDIES.map((c) => (
              <article key={c.title} className="case-card">
                <div className="other-cat">{c.category}</div>
                <h2 className="case-title">{c.title}</h2>
                <p className="case-desc">{c.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="featured-stack">
          {FEATURED.map((p, i) => (
            <article key={p.title} className={`featured ${p.kind}`}>
              <div className="featured-meta">
                <div className="featured-idx">0{i + 1}</div>
                <div className="featured-cat">{p.category}</div>
              </div>
              <div className="featured-body">
                <h2 className="featured-title">{p.title}</h2>
                <div className="featured-tagline">{p.tagline}</div>
                <p className="featured-desc">{p.desc}</p>
                <div className="featured-stack-row">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
                {(p.ios || p.android) && (
                  <div className="featured-apps">
                    {p.ios && (
                      <a
                        href={p.ios}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} for iPhone on the App Store`}
                      >
                        iPhone app ↗
                      </a>
                    )}
                    {p.android && (
                      <a
                        href={p.android}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} for Android on Google Play`}
                      >
                        Android app ↗
                      </a>
                    )}
                  </div>
                )}
                <div className="featured-foot">
                  <div className="featured-role">{p.role}</div>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="featured-link">
                      {p.link} <span>↗</span>
                    </a>
                  ) : (
                    <div className="featured-link static">{p.link}</div>
                  )}
                </div>
              </div>
              <div className="featured-visual">
                <FeaturedVisual kind={p.kind} />
              </div>
            </article>
          ))}
        </div>

        <div className="other-head">
          <div className="other-head-line"></div>
          <div className="other-head-title">Selected additional work</div>
          <div className="other-head-line"></div>
        </div>

        <OtherList items={OTHER} />

        <div className="other-head">
          <div className="other-head-line"></div>
          <div className="other-head-title">Games in development</div>
          <div className="other-head-line"></div>
        </div>

        <OtherList items={GAMES} />
      </div>
    </div>
  );
}
