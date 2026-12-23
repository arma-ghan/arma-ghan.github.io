import { Download } from "lucide-react";
import { resume, siteConfig } from "@/lib/data";

type Entry = { what: string; where: string; when: string; did: string[] };

export function ResumePage() {
  return (
    <main id="main" tabIndex={-1} className="resume" data-field>
      <header className="resume-top">
        <h1 className="rise">Résumé</h1>
        <div className="resume-who rise">
          <p>
            {siteConfig.fullName}, New Delhi
            <br />
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <br />
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
          </p>
          <a className="button" href={siteConfig.resumePdf} download="Armaghan-Hasan-Resume.pdf">
            <Download className="icon" aria-hidden />
            Download as PDF
          </a>
        </div>
      </header>
      <Part title="Experience" entries={resume.experience} />
      <Part title="Education" entries={resume.education} />
      <Part title="Leadership" entries={resume.leadership} />
      <section className="resume-part">
        <h2 className="rise">Skills and interests</h2>
        <dl className="resume-skills">
          {resume.skills.map((s) => (
            <div key={s.name} className="rise">
              <dt>{s.name}</dt>
              <dd>{s.list}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

function Part({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="resume-part">
      <h2 className="rise">{title}</h2>
      <ul>
        {entries.map((e) => (
          <li key={e.where} className="resume-entry rise">
            <div>
              <h3>{e.what}</h3>
              <p>{e.where}</p>
            </div>
            <p className="resume-when">{e.when}</p>
            {e.did.length > 0 && (
              <ul className="resume-did">
                {e.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
