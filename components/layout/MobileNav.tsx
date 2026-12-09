"use client";
/** Fixed bottom navigation on phones: Home, Categories, Search, Wishlist, Cart. */
import { Heart, Home, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, cartCount } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useT } from "@/components/ui/T";

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useT();
  const count = useCart((s) => cartCount(s.items));
  const wish = useWishlist((s) => s.ids.length);
  const setSearchOpen = useUI((s) => s.setSearchOpen);

  const item = "relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium";
  const active = (href: string) => (pathname === href ? "text-maroon" : "text-ink-soft");
  const badge = (n: number) => n > 0 && <span className="absolute right-[22%] top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-peacock px-1 text-[9px] font-bold text-white">{n}</span>;

  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/50 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="flex h-[60px]">
        <li className="flex flex-1"><Link href="/" className={`${item} ${active("/")}`}><Home className="h-5 w-5" aria-hidden="true" />{t("home")}</Link></li>
        <li className="flex flex-1"><Link href="/categories" className={`${item} ${active("/categories")}`}><LayoutGrid className="h-5 w-5" aria-hidden="true" />{t("categories")}</Link></li>
        <li className="flex flex-1"><button type="button" onClick={() => setSearchOpen(true)} className={`${item} text-ink-soft`}><Search className="h-5 w-5" aria-hidden="true" />{t("search")}</button></li>
        <li className="flex flex-1"><Link href="/wishlist" className={`${item} ${active("/wishlist")}`}><Heart className="h-5 w-5" aria-hidden="true" />{t("wishlist")}{badge(wish)}</Link></li>
        <li className="flex flex-1"><Link href="/cart" className={`${item} ${active("/cart")}`}><ShoppingBag className="h-5 w-5" aria-hidden="true" />{t("cart")}{badge(count)}</Link></li>
      </ul>
    </nav>
  );
}
