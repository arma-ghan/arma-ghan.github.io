import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/lib/data";
import { PageEnter } from "@/components/motion/PageEnter";

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="project-detail-meta">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-base text-foreground">{value}</p>
    </div>
  );
}

function InsightField({ label, value }: { label: string; value: string }) {
  return (
    <div className="project-detail-insight">
      <p className="project-detail-insight-label">{label}</p>
      <p className="project-detail-insight-value">{value}</p>
    </div>
  );
}

function ProjectNav({
  prevSlug,
  nextSlug,
}: {
  prevSlug?: string;
  nextSlug?: string;
}) {
  const prevProject = prevSlug ? getProjectBySlug(prevSlug) : undefined;
  const nextProject = nextSlug ? getProjectBySlug(nextSlug) : undefined;

  if (!prevProject && !nextProject) {
    return null;
  }

  return (
    <nav className="project-detail-nav" aria-label="Project navigation">
      {prevProject ? (
        <Link
          to={`/projects/${prevProject.slug}`}
          className="project-detail-nav-link project-detail-nav-link--prev group"
        >
          <ArrowLeft className="project-detail-nav-icon shrink-0 transition-transform group-hover:-translate-x-0.5" />
          <span className="min-w-0">
            <span className="project-detail-nav-label">Previous</span>
            <span className="project-detail-nav-title">{prevProject.title}</span>
          </span>
        </Link>
      ) : (
        <span aria-hidden className="project-detail-nav-spacer" />
      )}

      {nextProject ? (
        <Link
          to={`/projects/${nextProject.slug}`}
          className="project-detail-nav-link project-detail-nav-link--next group"
        >
          <span className="min-w-0">
            <span className="project-detail-nav-label">Next</span>
            <span className="project-detail-nav-title">{nextProject.title}</span>
          </span>
          <ArrowRight className="project-detail-nav-icon shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <span aria-hidden className="project-detail-nav-spacer" />
      )}
    </nav>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const sidebarRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    sidebarRef.current?.scrollTo(0, 0);
    galleryRef.current?.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="page-main page-content flex min-h-[50vh] flex-col items-start justify-center">
        <p className="page-title font-display font-semibold tracking-tight">404</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-opacity hover:opacity-70"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>
      </main>
    );
  }

  const [heroImage, ...galleryRest] = project.images;
  const galleryEndSplit =
    galleryRest.length >= 2 && galleryRest.at(-1) === galleryRest.at(-2)
      ? galleryRest.at(-1)
      : undefined;
  const galleryItems = galleryEndSplit
    ? galleryRest.slice(0, -2)
    : galleryRest;
  const galleryDuo =
    galleryItems.length >= 2 ? galleryItems.slice(0, 2) : [];
  const gallerySingles =
    galleryItems.length > 3 ? galleryItems.slice(2, -1) : [];
  const galleryTrailing =
    galleryItems.length >= 3 ? galleryItems.at(-1) : undefined;
  const gallerySingle =
    galleryItems.length === 1 ? galleryItems[0] : undefined;

  return (
    <PageEnter>
      <main className="project-detail">
        <aside ref={sidebarRef} className="project-detail-sidebar" data-lenis-prevent>
          <div className="project-detail-sidebar-inner">
            <Link
              to="/"
              className="project-detail-back inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-opacity hover:opacity-70"
            >
              <ArrowLeft className="h-4 w-4" />
              Projects
            </Link>

            <h1 className="project-detail-title mt-6 font-display font-semibold tracking-tight">
              {project.title}
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">{project.category}</p>

            <p className="mt-6 text-[0.9375rem] leading-7 text-foreground sm:text-base sm:leading-8 md:text-[1.05rem] md:leading-[1.85]">
              {project.description}
            </p>

            <div className="project-detail-meta-group">
              <MetaField label="Role" value={project.role} />
              <MetaField label="Year" value={project.year} />
            </div>

            <div className="project-detail-insights">
              <InsightField label="Challenge" value={project.challenge} />
              <InsightField label="Objective" value={project.objective} />
              <InsightField label="Results" value={project.results} />
              {project.additionalInsights?.map((insight) => (
                <InsightField
                  key={insight.label}
                  label={insight.label}
                  value={insight.value}
                />
              ))}
            </div>

            {project.prototype && (
              <div className="project-detail-prototype">
                <p className="text-sm text-muted-foreground">Prototype</p>
                <Button
                  asChild
                  className="project-detail-prototype-btn group mt-2 h-10 w-full justify-between px-4 text-sm font-medium sm:w-auto"
                >
                  <a
                    href={project.prototype.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{project.prototype.label}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Button>
              </div>
            )}
          </div>
        </aside>

        <div ref={galleryRef} className="project-detail-gallery" data-lenis-prevent>
          <div className="project-detail-gallery-inner">
            {heroImage && (
              <figure className="project-detail-gallery-frame project-detail-gallery-hero">
                <img
                  src={heroImage}
                  alt={`${project.title} hero`}
                  className="project-detail-gallery-image"
                  loading="eager"
                  decoding="async"
                />
              </figure>
            )}

            {galleryDuo.length > 0 && (
              <div className="project-detail-gallery-duo">
                {galleryDuo.map((image, index) => (
                  <figure
                    key={`${image}-duo-${index}`}
                    className="project-detail-gallery-frame"
                  >
                    <img
                      src={image}
                      alt={`${project.title} ${index + 2}`}
                      className="project-detail-gallery-image"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            )}

            {gallerySingles.map((image, index) => (
              <figure
                key={`${image}-${index}`}
                className="project-detail-gallery-frame"
              >
                <img
                  src={image}
                  alt={`${project.title} ${index + (galleryDuo.length > 0 ? 4 : 2)}`}
                  className="project-detail-gallery-image"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}

            {gallerySingle && (
              <figure className="project-detail-gallery-frame">
                <img
                  src={gallerySingle}
                  alt={`${project.title} 2`}
                  className="project-detail-gallery-image"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            )}

            {galleryTrailing && (
              <figure className="project-detail-gallery-frame project-detail-gallery-feature">
                <img
                  src={galleryTrailing}
                  alt={`${project.title} feature`}
                  className="project-detail-gallery-image"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            )}

            {galleryEndSplit && (
              <div className="project-detail-gallery-duo">
                <figure className="project-detail-gallery-frame project-detail-gallery-split">
                  <img
                    src={galleryEndSplit}
                    alt={`${project.title} environment`}
                    className="project-detail-gallery-image project-detail-gallery-image--split-left"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure className="project-detail-gallery-frame project-detail-gallery-split">
                  <img
                    src={galleryEndSplit}
                    alt=""
                    aria-hidden
                    className="project-detail-gallery-image project-detail-gallery-image--split-right"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            )}

            {project.video && (
              <figure className="project-detail-gallery-frame project-detail-gallery-video">
                <video
                  src={project.video.src}
                  poster={project.video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="project-detail-gallery-video-player"
                >
                  <track kind="captions" />
                </video>
              </figure>
            )}
          </div>
        </div>

        <ProjectNav prevSlug={project.prev} nextSlug={project.next} />
      </main>
    </PageEnter>
  );
}
