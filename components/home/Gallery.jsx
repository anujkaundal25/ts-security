"use client";

import { useEffect, useState } from "react";
import { gallery } from "@/lib/data";

const categories = ["All", "Bouncers", "Security Guards", "Events", "Corporate Security"];

// preview: hides the category buttons (home page)
export default function Gallery({ preview }) {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(null); // photo shown full screen

  const photos = gallery.filter((photo) => category === "All" || photo.category === category);
  const openPhoto = openIndex === null ? null : photos[openIndex];

  function close() {
    setOpenIndex(null);
  }

  function move(step) {
    setOpenIndex((index) => (index + step + photos.length) % photos.length);
  }

  // Keyboard controls while a photo is open
  useEffect(() => {
    if (openIndex === null) return;

    function handleKey(event) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openIndex, photos.length]);

  return (
    <>
      {!preview && (
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              className={`filter-btn rounded-md border border-gold px-4 py-2 ${category === name ? "bg-gold text-white" : ""}`}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className={preview ? "gallery-row" : "grid3"}>
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            onClick={() => setOpenIndex(index)}
            className={`open-image overflow-hidden ${preview ? "rounded-xl" : "rounded-2xl border border-navy/10 bg-white shadow-lg shadow-navy/10"}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full aspect-[4/3] object-cover transition duration-600 hover:scale-105"
            />
            {!preview && (
              <span className="relative block bg-white py-4 font-display text-lg font-bold">
                {photo.category}
              </span>
            )}
          </button>
        ))}
      </div>

      {openPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-navy/95 flex flex-col items-center justify-center gap-4 p-4"
        >
          <img
            src={openPhoto.src}
            alt={openPhoto.alt}
            className="max-h-[70vh] w-full object-contain"
          />
          <div className="flex gap-3">
            <button className="btn" onClick={() => move(-1)}>
              Previous
            </button>
            <button className="btn alt text-white" onClick={close}>
              Close
            </button>
            <button className="btn" onClick={() => move(1)}>
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
