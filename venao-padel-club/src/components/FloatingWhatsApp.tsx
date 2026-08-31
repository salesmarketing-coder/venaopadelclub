import { whatsappLink, whatsappMessages } from "@/lib/config";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Venao Padel Club on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-venao-lime text-venao-blue-ink pl-3 pr-4 py-3 shadow-[0_8px_24px_rgba(3,26,56,0.35)] hover:bg-white transition-colors duration-200"
    >
      <WhatsAppIcon className="w-6 h-6" />
      <span className="hidden sm:inline font-semibold text-sm">Chat with us</span>
    </a>
  );
}
