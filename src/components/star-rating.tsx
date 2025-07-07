
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
}

export default function StarRating({ rating = 0, totalStars = 5, className }: StarRatingProps) {
  const iconClassName = "h-4 w-4";
  const starElements = [];

  for (let i = 1; i <= totalStars; i++) {
    if (i <= rating) {
      // Full star
      starElements.push(<Star key={`full-${i}`} className={cn("text-rating fill-rating", iconClassName)} />);
    } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
      // Partial star
      starElements.push(
        <div key={`partial-${i}`} className="relative">
          <Star className={cn("text-muted-foreground/50 fill-muted-foreground/20", iconClassName)} />
          <div className="absolute top-0 left-0 h-full overflow-hidden" style={{ width: `${(rating % 1) * 100}%` }}>
            <Star className={cn("text-rating fill-rating", iconClassName)} />
          </div>
        </div>
      );
    } else {
      // Empty star
      starElements.push(<Star key={`empty-${i}`} className={cn("text-muted-foreground/50 fill-muted-foreground/20", iconClassName)} />);
    }
  }

  return <div className={cn("flex items-center gap-0.5", className)}>{starElements}</div>;
}
