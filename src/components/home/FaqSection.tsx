import Pic from "@/components/Pic";
import Faq from "@/components/Faq";
import Words from "@/components/fx/Words";

/** Dark band: a rounded photo beside the heading and accordion. */
export default function FaqSection() {
  return (
    <section id="faq" className="frame faq-grid" aria-labelledby="faq-title">
      <div className="tile faq-img" data-fx="tile">
        <Pic k="vision-2" alt="Pool terrace at dusk at Artini Bisma Ubud" w={38} h={0.8} mh={0.35} className="cover drift" />
      </div>
      <div className="copy faq-body">
        <Words id="faq-title" className="script h2" text="Questions,|answered" />
        <Faq />
      </div>
    </section>
  );
}
