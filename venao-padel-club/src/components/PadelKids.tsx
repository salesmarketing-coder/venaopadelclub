import Image from "next/image";
import { kidsSchedule, whatsappLink, whatsappMessages } from "@/lib/config";

export function PadelKids() {
  return (
    <section id="padel-kids" className="relative overflow-hidden bg-venao-blue-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7 reveal">
          <p className="font-display font-bold text-venao-lime text-sm tracking-wide uppercase mb-3">
            Padel Kids
          </p>
          <h2 className="font-display font-black text-white leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            Learn, play
            <br />
            and have fun
          </h2>
          <p className="mt-6 max-w-lg text-white/80 text-base sm:text-lg leading-relaxed">
            Padel Kids introduces the next generation to the sport through
            play — building coordination, confidence and a love for an
            active lifestyle, right here in Playa Venao.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-4">
              <p className="font-display font-black text-2xl text-venao-lime">
                {kidsSchedule.day}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {kidsSchedule.sessions.join(" & ")}
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-4">
              <p className="font-display font-black text-2xl text-venao-lime">
                {kidsSchedule.price}
              </p>
              <p className="mt-1 text-sm text-white/60">per class</p>
            </div>
          </div>

          <a
            href={whatsappLink(whatsappMessages.kidsLessons)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-venao-lime px-7 py-4 text-base font-semibold text-venao-blue-ink hover:bg-white transition-colors"
          >
            Ask about kids lessons
          </a>
        </div>

        <div className="lg:col-span-5 reveal">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl">
            <Image
              src="/images/padel-kids-flyer.jpg"
              alt="Two kids at Venao Padel Club's Padel Kids Academy holding a racket and smiling on court"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
