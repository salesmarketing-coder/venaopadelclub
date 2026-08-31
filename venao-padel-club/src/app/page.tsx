"use client";

import { About } from "@/components/About";
import { BookCourt } from "@/components/BookCourt";
import { Contact } from "@/components/Contact";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Lessons } from "@/components/Lessons";
import { Location } from "@/components/Location";
import { Navbar } from "@/components/Navbar";
import { PadelKids } from "@/components/PadelKids";
import { Reviews } from "@/components/Reviews";
import { useReveal } from "@/lib/useReveal";

export default function Home() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <BookCourt />
        <Lessons />
        <PadelKids />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
