import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maharaja — Royal Indian Fine Dining in Hyderabad" },
      { name: "description", content: "A 75-year heritage of Nizami recipes, saffron, and slow fire. Reserve your table at Maharaja, Hyderabad's most cinematic fine-dining experience." },
      { property: "og:title", content: "Maharaja — Royal Indian Fine Dining" },
      { property: "og:description", content: "Cinematic Indian fine dining. Heritage recipes, saffron from Pampore, only 24 tables." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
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
