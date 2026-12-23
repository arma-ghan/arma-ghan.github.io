import { Flower } from "@/components/Face";
import { siteConfig } from "@/lib/data";

/** The photograph, wearing the same red flower as the drawing. */
export function Portrait({ eager = false }: { eager?: boolean }) {
  return (
    <figure className="portrait rise">
      <img
        src="/about-photo.webp"
        alt={`${siteConfig.name} sitting in a café, eyes closed, smiling`}
        width={1024}
        height={1024}
        loading={eager ? "eager" : "lazy"}
      />
      <Flower className="portrait-flower" />
    </figure>
  );
}
