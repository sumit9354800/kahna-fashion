import { pageMeta } from "@/lib/seo";
import { WishlistView } from "./WishlistView";

export const metadata = { ...pageMeta({ title: "My Wishlist", description: "Your saved sarees and suits.", path: "/wishlist" }), robots: { index: false } };

export default function WishlistPage() {
  return <WishlistView />;
}
