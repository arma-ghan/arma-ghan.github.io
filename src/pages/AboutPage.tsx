import { PageLink } from "@/components/PageLink";
import { Portrait } from "@/components/Portrait";
import { about } from "@/lib/data";

export function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="about" data-field>
      <section className="about-top">
        <div className="about-words">
          <h1 className="rise">Hi, I’m Armaghan</h1>
          <div className="prose">
            {about.bio.map((p) => (
              <p key={p} className="rise">
                {p}
              </p>
            ))}
          </div>
        </div>
        <Portrait eager />
      </section>

      <section className="history">
        <h2 className="rise">So far</h2>
        <ul>
          {about.history.map((h) => (
            <li key={h.what} className="rise">
              <h3>{h.what}</h3>
              <p className="history-where">
                {h.where}
                <br />
                {h.when}
              </p>
              <p>{h.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tools">
        <h2 className="rise">What I work with</h2>
        <p className="tools-list rise">{about.tools.join(", ")}</p>
        <PageLink to="/resume/" className="button rise">
          Read my résumé
        </PageLink>
      </section>
    </main>
  );
}
