import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Gallery from "@/components/home/Gallery";

export default function GallerySection() {
  return (
    <section className="bg-[#fbfbfd] pt-6 pb-9">
      <div className="wrap">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="mb-0 text-4xl md:text-4xl">Gallery</h2>
          <Link
            href="/gallery"
            className="flex items-center gap-2 font-semibold text-gold hover:underline"
          >
            View Full Gallery
            <ArrowRight size={18} />
          </Link>
        </div>
        <Gallery preview />
      </div>
    </section>
  );
}
