// ============================================================================
// VENAO PADEL CLUB — CENTRAL CONFIG
// Edit business info here. Nothing else in the codebase should need to change
// when the phone number, coordinates, prices or copy are updated.
// ============================================================================

export const brand = {
  name: "Venao Padel Club",
  shortName: "Venao Padel",
  tagline: "Play padel. Live Venao.",
  location: "Playa Venao, Panamá",
  founded: "2026",
};

export const contact = {
  whatsappNumber: "50769287556", // international format, no symbols, for wa.me links
  whatsappDisplay: "+507 6928-7556",
};

export const coordinates = {
  lat: 7.432523,
  lng: -80.182689,
};

// wa.me deep link builder
export function whatsappLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${contact.whatsappNumber}?text=${encoded}`;
}

export const whatsappMessages = {
  bookCourt: "Hi! I'd like to book a padel court at Venao Padel Club.",
  agustinLessons:
    "Hi! I'd like to get more information about padel lessons with Agustin.",
  kidsLessons:
    "Hi! I'd like to get more information about Padel Kids lessons.",
  general: "Hi! I'd like more information about Venao Padel Club.",
};

export const social = {
  instagram: "https://www.instagram.com/venaopadelclub/",
  facebook: "https://www.facebook.com/profile.php?id=61588954156987",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Lessons", href: "#lessons" },
  { label: "Padel Kids", href: "#padel-kids" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

// Google Places integration — fill in once you have a verified listing.
// See README.md → "Google Reviews" for setup instructions.
export const googlePlaces = {
  placeId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? "", // e.g. "ChIJ....."
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`,
};

// Lesson pricing, as provided directly by the club (from printed/shared rate card).
// Update here if prices change — nothing else references these numbers.
export const agustinPricing = [
  { players: "1 player", price: "$50" },
  { players: "2 players", price: "$80" },
  { players: "3 players", price: "$105" },
  { players: "4 players", price: "$120" },
];

export const kidsSchedule = {
  day: "Every Saturday",
  price: "$20",
  sessions: ["10:00 AM", "4:00 PM"],
};
