"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { properties } from "@/data/site";
import BookMenu from "./BookMenu";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#facilities", label: "Facilities" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#journal", label: "Journal" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [stays, setStays] = useState(false);
  const staysRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // close menus on route change (state adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setStays(false);
  }

  useEffect(() => {
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  useEffect(() => {
    if (!stays) return;
    const onDown = (e: PointerEvent) => {
      if (staysRef.current && !staysRef.current.contains(e.target as Node)) setStays(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setStays(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [stays]);

  const close = () => {
    setMenu(false);
    setStays(false);
  };

  return (
    <header className="site-header">
      <div className="inner">
        <Link href="/" className="logo" aria-label="Artini Bali Groups, home" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.webp" alt="Artini Groups: Hotels, Resort, Restaurant & Spa" width={640} height={175} />
        </Link>

        <nav className="nav" aria-label="Main">
          <Link href="/#about" onClick={close}>About</Link>
          <div ref={staysRef} style={{ position: "relative" }}>
            <button
              type="button"
              className="nav-link"
              aria-expanded={stays}
              aria-controls="stays-menu"
              onClick={() => setStays((s) => !s)}
            >
              Our stays <ChevronDown aria-hidden width={16} height={16} style={{ transition: "transform .3s", transform: stays ? "rotate(180deg)" : "none" }} />
            </button>
            <AnimatePresence>
              {stays && (
                <motion.div
                  id="stays-menu"
                  className="dropdown"
                  style={{ left: -16 }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {properties.map((p) => (
                    <Link key={p.slug} href="/#rooms" data-stay={p.slug} onClick={close}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/img/${p.thumb}-800.webp`} alt="" loading="lazy" width={64} height={48} />
                      <span>
                        {p.name}
                        <small>{p.area}</small>
                      </span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="header-cta">
          <BookMenu />
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-menu"
            data-lenis-prevent
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/" onClick={close}>Home</Link>
            <Link href="/#about" onClick={close}>About</Link>
            <Link href="/#stays" onClick={close}>Our stays</Link>
            <div className="sub">
              {properties.map((p) => (
                <Link key={p.slug} href="/#rooms" data-stay={p.slug} onClick={close}>{p.name}</Link>
              ))}
            </div>
            {links.slice(1).map((l) => (
              <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
            ))}
            <BookMenu align="left" />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
