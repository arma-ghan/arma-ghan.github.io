import { Face } from "@/components/Face";
import { PageLink } from "@/components/PageLink";

export function NotFoundPage() {
  return (
    <main id="main" tabIndex={-1} className="lost" data-field>
      <Face id="lost" draw className="lost-face" />
      <div>
        <h1>Can’t see that page</h1>
        <p>Even with the glasses on. The link may be old, or mistyped.</p>
        <PageLink to="/" className="button">
          See the work
        </PageLink>
      </div>
    </main>
  );
}
