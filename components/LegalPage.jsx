import Hero from "@/components/Hero";
import EmailText from "@/components/ui/EmailText";
import { site, tel, tel2 } from "@/lib/data";

// Shared layout of the Privacy Policy and Terms & Conditions pages
export default function LegalPage({ title, intro, sections }) {
  return (
    <>
      <Hero title={title} sub="Last updated: 28 December 2026" />

      <div className="wrap sec">
        <div className="max-w-4xl space-y-10 leading-relaxed">
          <p>{intro}</p>

          {sections.map(({ heading, text, points }) => (
            <section key={heading}>
              <h2 className="mb-3 text-2xl md:text-3xl">{heading}</h2>
              <p>{text}</p>
              {points && (
                <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-gold">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className="mb-3 text-2xl md:text-3xl">Contact us</h2>
            <p>
              TS Security, {site.address}
              <br />
              Phone:{" "}
              <a href={tel} className="text-gold hover:underline">
                {site.phone}
              </a>
              {", "}
              <a href={tel2} className="text-gold hover:underline">
                {site.phone2}
              </a>
              <br />
              Email:{" "}
              <a href={`mailto:${site.email}`} className="text-gold hover:underline">
                {site.email}
              </a>
              {", "}
              <a href={`mailto:${site.email2}`} className="text-gold hover:underline">
                <EmailText email={site.email2} />
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
