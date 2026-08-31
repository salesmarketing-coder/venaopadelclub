"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const images: GalleryImage[] = [
  {
    src: "/images/women-group.jpg",
    alt: "A group of women players celebrating on the court at Venao Padel Club at dusk",
    width: 2304,
    height: 1536,
  },
  {
    src: "/images/action-smash.jpg",
    alt: "A player leaping to smash the ball mid-match at Venao Padel Club",
    width: 1536,
    height: 2304,
  },
  {
    src: "/images/men-group.jpg",
    alt: "A group of men holding their padel rackets and smiling after a match",
    width: 2304,
    height: 1536,
  },
  {
    src: "/images/club-exterior.png",
    alt: "Aerial view of the Venao Padel Club courts and clubhouse surrounded by forest",
    width: 1675,
    height: 939,
  },
  {
    src: "/images/lessons-agustin-flyer.jpg",
    alt: "Agustin, padel instructor, moving to return the ball on court",
    width: 1024,
    height: 1280,
  },
  {
    src: "/images/venao-bay.png",
    alt: "Aerial view of the Playa Venao coastline and bay",
    width: 1672,
    height: 941,
  },
  {
    src: "/images/padel-kids-flyer.jpg",
    alt: "Two kids from Padel Kids Academy holding a racket together on court",
    width: 1024,
    height: 1280,
  },
];

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, close, prev, next]);

  return (
    <section id="gallery" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="reveal max-w-2xl">
          <p className="font-display font-bold text-venao-blue text-sm tracking-wide uppercase mb-3">
            Gallery
          </p>
          <h2 className="font-display font-black text-venao-blue-ink leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            The club, in motion
          </h2>
        </div>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl group focus-visible:outline-3 focus-visible:outline-venao-lime"
              aria-label={`Open photo: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-venao-blue-ink/95 px-4 py-10"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className="absolute top-5 right-5 text-white text-3xl leading-none w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 text-white text-3xl w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ‹
          </button>
          <div
            className="relative max-h-[85vh] max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[openIndex].src}
              alt={images[openIndex].alt}
              width={images[openIndex].width}
              height={images[openIndex].height}
              sizes="100vw"
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 text-white text-3xl w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
