import { Star } from "react-feather";

type RatingStarsProps = {
  rating: number;
  count?: number;
  size?: number;
  showValue?: boolean;
};

export default function RatingStars({
  rating,
  count,
  size = 14,
  showValue = false,
}: RatingStarsProps) {
  const rounded = Math.round(rating);

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={size}
            strokeWidth={1.6}
            className={
              index < rounded
                ? "fill-[#ffc633] text-[#ffc633]"
                : "fill-transparent text-[#d1d1d1]"
            }
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs font-medium text-muted">{rating.toFixed(1)}</span>
      )}
      {count !== undefined && (
        <span className="text-xs text-muted">({count})</span>
      )}
    </div>
  );
}
