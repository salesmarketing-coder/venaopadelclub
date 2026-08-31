import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/config";

export function Contact() {
  return (
    <section className="relative overflow-hidden bg-venao-blue-ink">
      <Image
        src="/images/men-group.jpg"
        alt="A group of Venao Padel Club players celebrating together on court"
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-venao-blue-ink via-venao-blue-ink/90 to-venao-blue-ink/70" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32 text-center">
        <h2 className="font-display font-black text-white leading-[0.95] text-balance text-4xl sm:text-6xl lg:text-7xl uppercase reveal">
          Ready to play?
        </h2>
        <p className="mt-5 max-w-lg mx-auto text-white/80 text-base sm:text-lg leading-relaxed reveal">
          Grab your racket and come play padel in Playa Venao.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center reveal">
          <a
            href={whatsappLink(whatsappMessages.bookCourt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-venao-lime px-8 py-4 text-base font-semibold text-venao-blue-ink hover:bg-white transition-colors"
          >
            Book a court
          </a>
          <a
            href={whatsappLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white hover:border-venao-lime hover:text-venao-lime transition-colors"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
