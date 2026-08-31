import { coordinates, googlePlaces } from "@/lib/config";

export function Location() {
  const embedSrc = `https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=16&output=embed`;

  return (
    <section id="location" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 reveal">
          <p className="font-display font-bold text-venao-blue text-sm tracking-wide uppercase mb-3">
            Location
          </p>
          <h2 className="font-display font-black text-venao-blue-ink leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            Find us in
            <br />
            Playa Venao
          </h2>
          <p className="mt-6 text-ink/80 text-base sm:text-lg leading-relaxed">
            Playa Venao, Panamá
          </p>
          <p className="mt-1 text-sm text-ink/50 tabular-nums">
            {coordinates.lat}, {coordinates.lng}
          </p>

          <a
            href={googlePlaces.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-venao-blue px-7 py-4 text-base font-semibold text-white hover:bg-venao-blue-deep transition-colors"
          >
            Get directions
          </a>
        </div>

        <div className="lg:col-span-7 reveal">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-venao-blue/15 shadow-[0_20px_50px_rgba(7,67,134,0.12)]">
            <iframe
              title="Venao Padel Club location on Google Maps"
              src={embedSrc}
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
