import { brand, contact, googlePlaces, social } from "@/lib/config";

const links = [
  { label: "Book a Court", href: "#home" },
  { label: "Lessons", href: "#lessons" },
  { label: "Padel Kids", href: "#padel-kids" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Google Maps", href: googlePlaces.mapsUrl },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.6h2.55l.38-2.96h-2.93V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46A21 21 0 0 0 14.3 4.3c-2.2 0-3.7 1.34-3.7 3.8v2.34H8.05v2.96H10.6V21h2.9Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: social.facebook, Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="bg-venao-blue text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <p className="font-display font-extrabold text-2xl uppercase">
            {brand.name}
          </p>
          <p className="mt-3 text-white/70 text-sm">{brand.location}</p>
          <p className="mt-1 text-white/70 text-sm">{contact.whatsappDisplay}</p>

          <div className="mt-5 flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${brand.name} on ${label}`}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/25 text-white/80 hover:text-venao-blue-ink hover:bg-venao-lime hover:border-venao-lime transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm text-white/70 hover:text-venao-lime transition-colors w-fit"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-sm text-white/60 sm:text-right">
          <p>&copy; {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
