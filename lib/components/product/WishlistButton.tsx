"use client";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";

export function WishlistButton({ id, name, className = "" }: { id: string; name: string; className?: string }) {
  const active = useWishlist((s) => s.ids.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  const showToast = useUI((s) => s.showToast);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
        showToast(active ? "Removed from wishlist" : "Saved to wishlist ♥");
      }}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft transition-transform hover:scale-110 ${className}`}
    >
      <Heart className={`h-5 w-5 ${active ? "fill-maroon text-maroon" : "text-ink"}`} />
    </button>
  );
}
