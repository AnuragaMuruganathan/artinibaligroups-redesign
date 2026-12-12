import ScrollFx from "@/components/ScrollFx";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import StaysScene from "@/components/home/StaysScene";
import ColumnScene from "@/components/home/ColumnScene";
import Stays from "@/components/home/Stays";
import Rooms from "@/components/home/Rooms";
import Facilities from "@/components/home/Facilities";
import Gallery from "@/components/home/Gallery";
import Reviews from "@/components/home/Reviews";
import Journal from "@/components/home/Journal";
import FaqSection from "@/components/home/FaqSection";
import ContactCards from "@/components/ContactCards";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StaysScene
        words={["Three stays,", "one", "Ubud"]}
        stays={[["a2-g3", "a2-g8", "a2-g2"], ["bi-g5", "bi-g7", "bi-g1"], ["ar-g1", "ar-i1", "ar-g4"]]}
      />
      <Stays />
      <Rooms />
      <Facilities />
      <Gallery />
      <ColumnScene
        words={["Kind words", "from", "our guests"]}
        imgs={["bi-g6", "a2-g9", "ar-hero", "bi-g10", "a2-g6", "ar-g5", "bi-g8", "a2-g5", "ar-g3"]}
      />
      <Reviews />
      <Journal />
      <FaqSection />
      <ContactCards />
      <ScrollFx />
    </>
  );
}
