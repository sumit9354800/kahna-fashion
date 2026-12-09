import { Star } from "lucide-react";

export function Stars({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <div className="flex items-center gap-1 text-sm" aria-label={`Rated ${rating} out of 5${reviews ? `, ${reviews} reviews` : ""}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`h-4 w-4 ${i <= Math.round(rating) ? "fill-gold text-gold" : "text-ink/20"}`} aria-hidden="true" />
      ))}
      {reviews !== undefined && <span className="ml-1 text-ink-soft">({reviews})</span>}
    </div>
  );
}
