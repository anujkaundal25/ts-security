// Full-width text blocks, white and navy in turn (About and Why TS Security pages)
export default function InfoSections({ items }) {
  return items.map(({ title, text }, index) => (
    <section key={title} className={index % 2 ? "py-12 bg-navy text-white" : "py-12"}>
      <div className="wrap open-card">
        <h2>{title}</h2>
        <p className="max-w-2xl">{text}</p>
      </div>
    </section>
  ));
}
