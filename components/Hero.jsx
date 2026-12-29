import Link from "next/link";

// Banner at the top of the inner pages (the home page uses HomeHero).
// crumb: page name for the "Home / ..." links above the title (optional)
export default function Hero({ title, sub, crumb }) {
  return (
    <section
      className="bg-navy bg-cover bg-center pt-24 pb-16 text-white"
      style={{
        backgroundImage: "linear-gradient(90deg,#03213df2,#03213d99),url(/images/page-banner.webp)",
      }}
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
