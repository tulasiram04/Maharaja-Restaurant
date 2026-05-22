// src/App.tsx
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CursorGlow } from "@/components/CursorGlow";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Menu } from "@/components/Menu";
import { ChefSpecial } from "@/components/ChefSpecial";
import { Story } from "@/components/Story";
import { Gallery } from "@/components/Gallery";
import { QRMenu } from "@/components/QRMenu";
import { Testimonials } from "@/components/Testimonials";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";

export function App() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <CursorGlow />
      <main className="relative noise">
        <Navbar />
        <Hero />
        <Marquee />
        <Menu />
        <ChefSpecial />
        <Story />
        <Gallery />
        <QRMenu />
        <Testimonials />
        <Booking />
        <Footer />
      </main>
    </>
  );
}
