import { useRef, useState, type CSSProperties } from "react";
import { PageLink } from "@/components/PageLink";
import { graphic, type Picture } from "@/lib/data";

const field = (g: { field: string; ink: string }) =>
  ({ "--field": g.field, "--on-field": g.ink }) as CSSProperties;
const small = (p: Picture) => p.src.replace(".webp", "-800.webp");

export function GraphicPage() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Picture | null>(null);
  const [turns, setTurns] = useState(0);
  const { axar, rahul, overthinking, rayRiley, zara, rasa } = graphic;

  const show = (p: Picture) => {
    setOpen(p);
    viewer.current?.showModal();
  };

  return (
    <main id="main" tabIndex={-1}>
      <header className="graphic-top" data-field>
        <h1 className="rise">{graphic.title}</h1>
        <p className="rise">{graphic.line}</p>
      </header>

      <section className="piece piece--overthinking" style={field(overthinking)} data-field>
        <Words title={overthinking.title} text={overthinking.text} />
        <Print picture={overthinking.picture} sizes="66vw" onOpen={show} eager />
      </section>

      <section className="piece piece--riley" style={field(rayRiley)} data-field>
        <div className="disc">
          <Print picture={rayRiley.picture} sizes="58vw" onOpen={show} />
          {/* The same picture cut to the disc. It always stops the right way up. */}
          <img
            className="disc-turn"
            src={rayRiley.picture.src}
            alt=""
            width={rayRiley.picture.w}
            height={rayRiley.picture.h}
            loading="lazy"
            style={{ transform: `rotate(${turns * 1080}deg)` }}
          />
        </div>
        <Words title={rayRiley.title} text={rayRiley.text}>
          <button type="button" className="button" onClick={() => setTurns(turns + 1)}>
            Spin the disc
          </button>
        </Words>
      </section>

      <section className="piece piece--rasa" style={field(rasa)} data-field>
        <div className="rasa-top">
          <Print picture={rasa.picture} sizes="45vw" onOpen={show} />
          <Words title={rasa.title} text={rasa.text} />
        </div>
        <div className="rasa-more">
          {rasa.pictures.map((p) => (
            <figure key={p.src} className="rise">
              <Print picture={p} sizes="36vw" onOpen={show} />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="pair">
        <section className="piece" style={field(axar)} data-field>
          <Print picture={axar.picture} sizes="45vw" onOpen={show} />
          <Words title={axar.title} text={axar.text} />
        </section>
        <section className="piece" style={field(rahul)} data-field>
          <Print picture={rahul.picture} sizes="45vw" onOpen={show} />
          <Words title={rahul.title} text={rahul.text} />
        </section>
      </div>

      <section className="piece piece--zara" style={field(zara)} data-field>
        <Words title={zara.title} text={zara.text} />
        <Print picture={zara.picture} sizes="58vw" onOpen={show} />
      </section>

      <section className="graphic-top" data-field>
        <h2 className="rise">There are apps and objects too</h2>
        <p className="rise">
          <PageLink to="/" className="button">
            See the projects
          </PageLink>
        </p>
      </section>

      {/* Escape closes a dialog by itself, and focus returns to the picture. */}
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Full picture"
        onClick={() => viewer.current?.close()}
        onClose={() => setOpen(null)}
      >
        {open && <img src={open.src} alt={open.alt} width={open.w} height={open.h} />}
        <button type="button" className="button">
          Close
        </button>
      </dialog>
    </main>
  );
}

function Words({
  title,
  text,
  children,
}: {
  title: string;
  text: string | string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="piece-text">
      <h2 className="rise">{title}</h2>
      {[text].flat().map((t) => (
        <p key={t} className="rise">
          {t}
        </p>
      ))}
      {children}
    </div>
  );
}

function Print({
  picture,
  sizes,
  onOpen,
  eager = false,
}: {
  picture: Picture;
  sizes: string;
  onOpen: (p: Picture) => void;
  eager?: boolean;
}) {
  return (
    <button type="button" className="print" onClick={() => onOpen(picture)}>
      <img
        src={picture.src}
        srcSet={`${small(picture)} 800w, ${picture.src} ${picture.w}w`}
        sizes={`(max-width: 760px) 100vw, ${sizes}`}
        alt={picture.alt}
        width={picture.w}
        height={picture.h}
        loading={eager ? "eager" : "lazy"}
      />
    </button>
  );
}
