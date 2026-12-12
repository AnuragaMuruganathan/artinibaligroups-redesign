import Link from "next/link";
import { brand } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="row1">
        <Link href="/" className="logo" aria-label="Artini Bali Groups, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.webp" alt="Artini Groups" width={640} height={175} loading="lazy" />
        </Link>
        <nav aria-label="Footer">
          <Link href="/#about">About</Link>
          <Link href="/#stays">Our stays</Link>
          <Link href="/#rooms">Rooms</Link>
          <Link href="/#facilities">Facilities</Link>
          <Link href="/#gallery">Gallery</Link>
          <Link href="/#journal">Journal</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
      <div className="row2">
        <div className="contact">
          <span>{brand.address}</span>
          <a href={brand.phoneHref}>{brand.phone}</a>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </div>
        <span>© 2026 Artini Bali Groups</span>
      </div>
    </footer>
  );
}
