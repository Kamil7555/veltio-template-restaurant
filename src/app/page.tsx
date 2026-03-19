import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Hours from "@/components/Hours";
import Reviews from "@/components/Reviews";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <About />
      <Gallery />
      <Hours />
      <Reviews />
      <Reservation />
      <Contact />
    </>
  );
}
