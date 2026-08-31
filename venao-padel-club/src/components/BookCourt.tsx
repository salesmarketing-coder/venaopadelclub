import { contact, whatsappLink, whatsappMessages } from "@/lib/config";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function BookCourt() {
  return (
    <section className="relative overflow-hidden bg-venao-blue">
      <svg
        className="pointer-events-none absolute -right-10 -top-10 w-72 h-72 text-white/10"
        viewBox="0 0 160 90"
        fill="none"
        aria-hidden="true"
      >
        {[0, 14, 28, 42, 56, 70].map((y) => (
          <path
            key={y}
            d={`M0 ${20 + y} C 30 ${y}, 50 ${40 + y}, 80 ${20 + y} S 130 ${y}, 160 ${20 + y}`}
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-24 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 reveal">
          <h2 className="font-display font-black text-white leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            Book your court
          </h2>
          <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            Court reservations are made directly through WhatsApp — no app,
            no account, no hassle. Send a message and we&apos;ll confirm your
            time slot.
          </p>
          <p className="mt-5 font-display text-2xl sm:text-3xl font-bold text-venao-lime">
            {contact.whatsappDisplay}
          </p>
        </div>

        <div className="lg:col-span-5 reveal flex lg:justify-end">
          <a
            href={whatsappLink(whatsappMessages.bookCourt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-venao-lime px-8 py-5 text-lg font-semibold text-venao-blue-ink hover:bg-white transition-colors w-full sm:w-auto justify-center"
          >
            <WhatsAppIcon className="w-6 h-6" />
            Book via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
