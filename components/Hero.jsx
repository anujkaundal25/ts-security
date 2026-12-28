// Banner at the top of the inner pages (the home page uses HomeHero)
export default function Hero({ title, sub }) {
  return (
    <section
      className="bg-navy bg-cover bg-center py-20 text-white"
      style={{
        backgroundImage: "linear-gradient(90deg,#03213df2,#03213d99),url(/images/page-banner.webp)",
      }}
    >
      <div className="wrap rise">
        <h1 className="max-w-3xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg">{sub}</p>
      </div>
    </section>
  );
}
