import Link from "next/link";

// Banner at the top of the inner pages (the home page uses HomeHero).
// photo: every page has its own, public/images/real/hero-<photo>.webp
// crumb: page name for the "Home / ..." links above the title (optional)
export default function Hero({ photo, title, sub, crumb }) {
  return (
    <section
      className="page-hero"
      style={{ "--photo": `url("/images/real/hero-${photo}.webp")` }}
    >
      <div className="wrap rise">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-sm">
            <Link href="/" className="font-semibold hover:text-amber">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white/75">
              {crumb}
            </span>
          </nav>
        )}
        <h1 className="max-w-4xl text-4xl md:text-[3.5rem] md:leading-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg">{sub}</p>
      </div>
    </section>
  );
}
