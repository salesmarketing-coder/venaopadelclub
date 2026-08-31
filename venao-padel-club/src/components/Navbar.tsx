"use client";

import { useState } from "react";
import { nav, whatsappLink, whatsappMessages } from "@/lib/config";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-venao-blue-ink/95 backdrop-blur supports-[backdrop-filter]:bg-venao-blue-ink/85 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="font-display font-extrabold tracking-tight text-white text-xl sm:text-2xl leading-none"
        >
          VENAO <span className="text-venao-lime">PADEL</span> CLUB
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 hover:text-venao-lime transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappLink(whatsappMessages.bookCourt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-venao-lime px-5 py-2.5 text-sm font-semibold text-venao-blue-ink hover:bg-white transition-colors"
          >
            Book a court
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded-md text-white"
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-venao-blue-ink px-5 pb-6 pt-2">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-white/90 border-b border-white/10 last:border-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappLink(whatsappMessages.bookCourt)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-venao-lime px-5 py-3 text-sm font-semibold text-venao-blue-ink"
          >
            Book a court
          </a>
        </div>
      )}
    </header>
  );
}
