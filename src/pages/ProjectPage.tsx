import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useParams } from "react-router-dom";
import { LoopVideo } from "@/components/LoopVideo";
import { PageLink } from "@/components/PageLink";
import { live } from "@/components/live";
import { getNextProject, getProject, graphic, type Picture, type Project } from "@/lib/data";
import { NotFoundPage } from "@/pages/NotFoundPage";

const colours = (p: Project) =>
  ({ "--field": p.field, "--on-field": p.ink, "--spark": p.accent }) as CSSProperties;

function Figure({ picture }: { picture: Picture }) {
  return (
    <figure className="rise">
      <img
        src={picture.src}
        alt={picture.alt}
        width={picture.w}
        height={picture.h}
        loading="lazy"
      />
      {picture.caption && <figcaption>{picture.caption}</figcaption>}
    </figure>
  );
}

export function ProjectPage() {
  const project = getProject(useParams().slug);
  if (!project) return <NotFoundPage />;

  const following = getNextProject(project.slug);
  const next = following
    ? { ...following, to: `/projects/${following.slug}/`, picture: following.hero }
    : { ...graphic.overthinking, title: graphic.title, to: graphic.to };
  const Live = live[project.slug];

  return (
    <main
      id="main"
      tabIndex={-1}
      key={project.slug}
      className={`case case--${project.slug}`}
      style={colours(project)}
    >
      <header className="case-top" data-field>
        <h1>{project.title}</h1>
        <div className="case-intro">
          <p className="case-line">{project.line}</p>
          {project.prototype && (
            <a className="button" href={project.prototype} target="_blank" rel="noopener noreferrer">
              Open the prototype
              <ArrowUpRight className="icon" aria-hidden />
            </a>
          )}
          <dl className="case-facts">
            {[
              ["Role", project.role],
              ["Year", project.year],
              ["Research", project.research],
              ["Made", project.made],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="case-picture">
          <img
            src={project.hero.src}
            alt={project.hero.alt}
            width={project.hero.w}
            height={project.hero.h}
            fetchPriority="high"
          />
        </div>
      </header>

      {project.story.map((s, i) => {
        const count = s.pictures?.length ?? 0;
        const tall = count === 1 && s.pictures![0].h > s.pictures![0].w;
        return (
          <div key={s.heading} className="contents">
            <section
              className={`story story--${count}${tall ? " story--tall" : ""}`}
              data-field
            >
              <div className="story-text">
                <h2 className="rise">{s.heading}</h2>
                {s.text.map((t) => (
                  <p key={t} className="rise">
                    {t}
                  </p>
                ))}
              </div>
              {s.pairs && (
                <ul className="pairs">
                  {s.pairs.map((p) => (
                    <li key={p.from} className="rise">
                      <h3>{p.from}</h3>
                      <p>{p.to}</p>
                    </li>
                  ))}
                </ul>
              )}
              {s.video && (
                <figure className="story-video">
                  <LoopVideo src={s.video.src} poster={s.video.poster} label={s.video.label} control />
                  <figcaption>{s.video.caption}</figcaption>
                </figure>
              )}
              {count > 0 && (
                <div className="story-pictures">
                  {s.pictures!.map((p) => (
                    <Figure key={p.src} picture={p} />
                  ))}
                </div>
              )}
            </section>
            {i === project.liveAfter && (
              <section className="live" data-field>
                <div className="live-text">
                  <h2 className="rise">{project.live.heading}</h2>
                  <p className="rise">{project.live.text}</p>
                </div>
                <Live />
              </section>
            )}
          </div>
        );
      })}

      <PageLink
        to={next.to}
        className="next"
        style={{ "--field": next.field, "--on-field": next.ink } as CSSProperties}
        data-field
      >
        <span className="next-text">
          <span>Next</span>
          <span className="next-title">
            {next.title}
            <ArrowRight aria-hidden />
          </span>
        </span>
        <img
          data-travels
          src={next.picture.src}
          alt=""
          width={next.picture.w}
          height={next.picture.h}
          loading="lazy"
        />
      </PageLink>
    </main>
  );
}
