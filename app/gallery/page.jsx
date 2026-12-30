import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import Gallery from "@/components/home/Gallery";
import SectionTitle from "@/components/ui/SectionTitle";

const description = "TS Security photo gallery.";

export const metadata = {
  title: "Gallery",
  description,
  openGraph: { title: "Gallery | TS Security", description },
};

export default function GalleryPage() {
  return (
    <>
      <Hero photo="gallery" title="Gallery" sub="Our teams and assignments." />
      <section className="wrap sec">
        <SectionTitle badge="Photo Gallery" centered>
          Security in Every Setting
        </SectionTitle>
        <div className="mt-10">
          <Gallery />
        </div>
      </section>
      <CTA light />
    </>
  );
}
