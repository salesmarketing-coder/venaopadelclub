import Image from "next/image";
import { agustinPricing, whatsappLink, whatsappMessages } from "@/lib/config";

export function Lessons() {
  return (
    <section id="lessons" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 reveal order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl">
            <Image
              src="/images/lessons-agustin-flyer.jpg"
              alt="Agustin, padel instructor at Venao Padel Club, running on court during a lesson"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 reveal order-1 lg:order-2">
          <p className="font-display font-bold text-venao-blue text-sm tracking-wide uppercase mb-3">
            Lessons
          </p>
          <h2 className="font-display font-black text-venao-blue-ink leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            Level up your game
            <br />
            <span className="text-venao-blue">with Agustin</span>
          </h2>
          <p className="mt-6 max-w-lg text-ink/80 text-base sm:text-lg leading-relaxed">
            Whether you&apos;re picking up a racket for the first time or
            sharpening your technique, Agustin&apos;s lessons build real,
            court-ready confidence — one session at a time.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg">
            {agustinPricing.map((tier) => (
              <div
                key={tier.players}
                className="rounded-xl border border-venao-blue/15 bg-white px-4 py-4 text-center"
              >
                <p className="font-display font-black text-2xl text-venao-blue">
                  {tier.price}
                </p>
                <p className="mt-1 text-xs text-ink/60 leading-tight">
                  {tier.players}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink/50">
            Racket and padel balls included.
          </p>

          <a
            href={whatsappLink(whatsappMessages.agustinLessons)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-venao-blue px-7 py-4 text-base font-semibold text-white hover:bg-venao-blue-deep transition-colors"
          >
            Book a lesson
          </a>
        </div>
      </div>
    </section>
  );
}
