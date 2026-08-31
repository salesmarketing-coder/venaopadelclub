import Image from "next/image";

export function About() {
  return (
    <section id="about" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6 reveal">
          <p className="font-display font-bold text-venao-blue text-sm tracking-wide uppercase mb-3">
            About the club
          </p>
          <h2 className="font-display font-black text-venao-blue-ink leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            Padel in
            <br />
            Playa Venao
          </h2>
          <div className="mt-6 space-y-4 max-w-lg text-ink/80 text-base sm:text-lg leading-relaxed">
            <p>
              Venao Padel Club is where the beach town's energy meets the
              sport. Come to play a match, take a lesson, or just meet people
              who love padel as much as you do.
            </p>
            <p>
              Whether you&apos;re a local, a visitor passing through, a
              lifelong player or picking up a racket for the first time, this
              is a court built for the whole community — families included.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 reveal">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/club-exterior.png"
              alt="Aerial view of the Venao Padel Club building, surrounded by tropical forest near Playa Venao"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
