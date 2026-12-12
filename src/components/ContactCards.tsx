import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import { brand, properties, wa } from "@/data/site";

/** Last section on home and gallery (light band): contact copy, then one card per stay. */
export default function ContactCards({ title = "Plan your stay|in Ubud" }: { title?: string }) {
  return (
    <section id="contact" className="frame light contact-grid" aria-labelledby="contact-title">
      <div className="copy contact-intro" data-fx="text">
        <Words id="contact-title" className="script h2" text={title} />
        <p className="lead">Write or call us, or book a stay directly.</p>
        <div className="contact-lines">
          <p className="contact-line"><Mail aria-hidden width={17} height={17} /> <a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          <p className="contact-line"><Phone aria-hidden width={17} height={17} /> <a href={brand.phoneHref}>{brand.phone}</a></p>
        </div>
      </div>
      {properties.map((p) => (
        <article key={p.slug} className="contact-card" data-enter="rise">
          <div className="tile contact-photo">
            <Pic k={p.thumb} alt="" w={22} h={0.5} mh={0.35} />
          </div>
          <div className="contact-body">
            <h3 className="contact-name">
              <Link href="/#rooms" data-stay={p.slug} className="contact-stay">{p.name}</Link>
            </h3>
            <p className="contact-area">{p.area}</p>
            <div className="contact-actions">
              <a href={wa(p.whatsapp)} target="_blank" rel="noopener noreferrer" className="contact-wa" aria-label={`WhatsApp ${p.name} (opens in new tab)`}>
                <MessageCircle aria-hidden width={17} height={17} /> WhatsApp
              </a>
              <a href={p.book} target="_blank" rel="noopener noreferrer" className="btn btn-gold contact-btn" aria-label={`Book ${p.name} (opens in new tab)`}>
                Book <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
