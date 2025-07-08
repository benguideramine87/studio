
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

export default function StarRating({
  rating = 0,
  totalStars = 5,
  className,
  onRatingChange,
  size = 'md',
}: StarRatingProps) {
  const isInteractive = !!onRatingChange;

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-8 w-8",
  };
  const iconClassName = sizeClasses[size] || sizeClasses.md;

  const starElements = [];

  for (let i = 1; i <= totalStars; i++) {
    if (isInteractive) {
      starElements.push(
        <button
          key={`interactive-${i}`}
          onClick={() => onRatingChange(i)}
          className="appearance-none bg-transparent border-none p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          aria-label={`Rate ${i} star${i > 1 ? 's' : ''}`}
        >
          <Star
            className={cn(
              iconClassName,
              "transition-colors",
              i <= rating
                ? "text-rating fill-rating"
                : "text-muted-foreground/50 fill-muted-foreground/20 hover:text-rating/80 hover:fill-rating/40"
            )}
          />
        </button>
      );
    } else {
      // Original display logic with partial stars
      if (i <= rating) {
        starElements.push(<Star key={`full-${i}`} className={cn("text-rating fill-rating", iconClassName)} />);
      } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
        starElements.push(
          <div key={`partial-${i}`} className="relative">
            <Star className={cn("text-muted-foreground/50 fill-muted-foreground/20", iconClassName)} />
            <div className="absolute top-0 left-0 h-full overflow-hidden" style={{ width: `${(rating % 1) * 100}%` }}>
              <Star className={cn("text-rating fill-rating", iconClassName)} />
            </div>
          </div>
        );
      } else {
        starElements.push(<Star key={`empty-${i}`} className={cn("text-muted-foreground/50 fill-muted-foreground/20", iconClassName)} />);
      }
    }
  }

  return <div className={cn("flex items-center gap-0.5", className)}>{starElements}</div>;
}
