import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import Gallery from "@/components/home/Gallery";

const description = "TS Security photo gallery.";

export const metadata = {
  title: "Gallery",
  description,
  openGraph: { title: "Gallery | TS Security", description },
};

export default function GalleryPage() {
  return (
    <>
      <Hero title="Gallery" sub="Our teams and assignments." />
      <div className="wrap sec">
        <Gallery />
      </div>
      <CTA />
    </>
  );
}
