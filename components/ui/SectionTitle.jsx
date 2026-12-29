// Gold badge, heading and short gold line above the sections of the inner pages
export default function SectionTitle({ badge, children, centered, dark }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className={`about-badge ${dark ? "bg-amber" : "bg-amber/25"}`}>{badge}</p>
      <h2 className="mt-4 mb-4 text-balance">{children}</h2>
      <span className={`block h-1 w-18 rounded-full bg-amber ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
