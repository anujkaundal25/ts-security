// Banner at the top of the inner pages (the home page uses HomeHero)
export default function Hero({ title, sub }) {
  return (
    <section
      className="bg-navy bg-cover bg-center pt-24 pb-16 text-white"
      style={{
        backgroundImage: "linear-gradient(90deg,#03213df2,#03213d99),url(/images/page-banner.webp)",
      }}
    >
      <div className="wrap rise">
        <h1 className="max-w-4xl text-4xl md:text-[3.5rem] md:leading-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg">{sub}</p>
      </div>
    </section>
  );
}
