import Link from "next/link";

// Group photos for the banners, public/images/real/hero-<name>.webp
// width: on large screens, in vw
// height: in % of the photo's width
// team: from the highest head to the bottom of the photo on large screens, in vw
// position: for a tall photo, keeps the faces between the header and the text on large screens (optional)
const photos = {
  wedding: { width: 100, height: 42.8, team: 31.6 },
  stadium: { width: 100, height: 39.8, team: 29.6 },
  "stadium-arms-crossed": { width: 100, height: 38.7, team: 28.7 },
  women: { width: 79, height: 52.7, team: 31.2 },
  guards: { width: 100, height: 79.7, team: 31.6, position: "right top calc(96px - 12.2vw)" },
};

// Banner at the top of the inner pages (the home page uses HomeHero).
// photo: a name from the list above
// crumb: page name for the "Home / ..." links above the title (optional)
export default function Hero({ photo, title, sub, crumb }) {
  const { width, height, team, position } = photos[photo];

  return (
    <section
      className="page-hero"
      style={{
        "--photo": `url("/images/real/hero-${photo}.webp")`,
        "--width": `${width}vw`,
        "--height": `${height}vw`,
        "--team": `${team}vw`,
        ...(position && { "--position": position, "--text": "end" }),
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
