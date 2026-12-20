import { Star } from "lucide-react";
export default function StarRating({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5 stars`} className="flex gap-1 text-accent-light">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} aria-hidden="true" fill={n <= rating ? "currentColor" : "none"} className={n <= rating ? "" : "text-line"} />
      ))}
    </span>
  );
}
