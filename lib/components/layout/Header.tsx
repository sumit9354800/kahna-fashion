"use client";
/** Sticky header: menu, logo, desktop nav, search, wishlist, cart, language toggle. */
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { useCart, cartCount } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { T, Bi } from "@/components/ui/T";
import { business, telLink } from "@/data/business";

export const navLinks = [
  { href: "/collections/sarees", en: "Sarees", hi: "साड़ियाँ" },
  { href: "/collections/suits", en: "Suits", hi: "सूट" },
  { href: "/collections/dupattas", en: "Dupattas", hi: "दुपट्टे" },
  { href: "/collections/bridal", en: "Bridal", hi: "ब्राइडल" },
  { href: "/collections/new-arrivals", en: "New Arrivals", hi: "नया स्टॉक" },
  { href: "/about", en: "About", hi: "हमारे बारे में" },
  { href: "/contact", en: "Contact", hi: "संपर्क" },
];

function CountBadge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-peacock px-1 text-[10px] font-bold text-white">{n}</span>;
}

export function Header() {
  const items = useCart((s) => s.items);
  const wish = useWishlist((s) => s.ids.length);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock page scroll and allow Esc to close while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const iconBtn = "relative flex h-11 w-11 items-center justify-center rounded-full text-maroon hover:bg-cream-dark";

  return (
    <header className="sticky top-0 z-40 border-b border-gold/50 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
      <div className="container-kf flex h-16 items-center gap-2 md:h-20">
        <button type="button" className={`${iconBtn} lg:hidden`} aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <Menu className="h-6 w-6" />
        </button>
        <Logo />
        <nav aria-label="Main" className="ml-8 hidden lg:block">
          <ul className="flex gap-6 text-[15px] font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`py-2 hover:text-maroon ${pathname === l.href ? "border-b-2 border-gold text-maroon" : "text-ink"}`}>
                  <Bi en={l.en} hi={l.hi} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-0.5 md:gap-1">
          <div className="mr-1 hidden sm:block"><LanguageToggle /></div>
          <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search className="h-[22px] w-[22px]" />
          </button>
          <Link href="/wishlist" className={`${iconBtn} hidden md:flex`} aria-label={`Wishlist, ${wish} items`}>
            <Heart className="h-[22px] w-[22px]" />
            <CountBadge n={wish} />
          </Link>
          <Link href="/cart" className={iconBtn} aria-label={`Cart, ${cartCount(items)} items`}>
            <ShoppingBag className="h-[22px] w-[22px]" />
            <CountBadge n={cartCount(items)} />
          </Link>
        </div>
      </div>

      {/* Mobile slide-in menu.
          Rendered into <body> via a portal: the header uses backdrop-blur, and
          backdrop-filter traps position:fixed children inside the 64px header. */}
      {mounted && createPortal(
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[80] bg-ink/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)}>
            <motion.nav
              aria-label="Mobile"
              className="flex h-full w-[82%] max-w-xs flex-col overflow-y-auto bg-cream pb-[env(safe-area-inset-bottom)] shadow-lift"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-gold/40 p-4">
                <Logo />
                <button type="button" className={iconBtn} aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-4"><LanguageToggle /></div>
              <ul className="flex-1 px-2">
                {[{ href: "/", en: "Home", hi: "होम" }, ...navLinks, { href: "/categories", en: "All Categories", hi: "सभी कैटेगरी" }, { href: "/wishlist", en: "Wishlist", hi: "पसंदीदा" }, ...(business.wholesale ? [{ href: "/wholesale", en: "Wholesale Enquiry", hi: "होलसेल पूछताछ" }] : []), { href: "/guide", en: "Size & Fabric Guide", hi: "साइज़ और कपड़ा गाइड" }, { href: "/faq", en: "FAQ", hi: "सवाल-जवाब" }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-[48px] items-center rounded px-3 text-base font-medium hover:bg-cream-dark">
                      <Bi en={l.en} hi={l.hi} />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gold/40 p-4">
                <a href={telLink} className="btn-outline w-full"><T k="callNow" /></a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </header>
  );
}
