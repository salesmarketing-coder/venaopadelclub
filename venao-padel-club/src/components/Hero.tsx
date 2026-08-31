import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/config";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-venao-blue-ink"
    >
      <Image
        src="/images/action-smash.jpg"
        alt="A Venao Padel Club player leaping to smash the ball during a match on the club's blue court"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_20%]"
      />
      {/* Editorial gradient — keeps type legible without flattening the photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-venao-blue-ink via-venao-blue-ink/40 to-venao-blue-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-venao-blue-ink/70 via-transparent to-transparent" />

      {/* Signature wave motif, echoing the club mark */}
      <svg
        className="absolute top-8 left-5 sm:top-10 sm:left-10 w-28 h-16 sm:w-40 sm:h-24 text-white/50"
        viewBox="0 0 160 90"
        fill="none"
        aria-hidden="true"
      >
        {[0, 14, 28, 42, 56].map((y) => (
          <path
            key={y}
            d={`M0 ${20 + y} C 30 ${y}, 50 ${40 + y}, 80 ${20 + y} S 130 ${y}, 160 ${20 + y}`}
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24 pt-40">
        <p className="font-display text-venao-lime text-sm sm:text-base font-bold tracking-wide uppercase mb-4">
          Playa Venao, Panamá
        </p>
        <h1 className="font-display font-black text-white leading-[0.92] text-balance text-[15vw] sm:text-[9vw] lg:text-[6.4vw] uppercase">
          Play padel.
          <br />
          Live Venao.
        </h1>
        <p className="mt-6 max-w-md text-white/85 text-base sm:text-lg leading-relaxed">
          Padel, community and good times in the heart of Playa Venao.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <a
            href={whatsappLink(whatsappMessages.bookCourt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-venao-lime px-7 py-4 text-base font-semibold text-venao-blue-ink hover:bg-white transition-colors"
          >
            Book a court
          </a>
          <a
            href={whatsappLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 text-base font-semibold text-white hover:border-venao-lime hover:text-venao-lime transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
