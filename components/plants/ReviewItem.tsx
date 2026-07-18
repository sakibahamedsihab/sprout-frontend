import { StarRating } from "../ui/StarRating";

interface ReviewItemProps {
  rating: number;
  comment?: string;
  createdAt: string;
  userId: string;
}

export function ReviewItem({ rating, comment, createdAt, userId }: ReviewItemProps) {
  // We can derive initials from userId or display a generic avatar since we don't fetch full user info yet
  const initials = userId.substring(0, 2).toUpperCase();
  const dateStr = new Date(createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="py-6 border-b border-[var(--color-border)] last:border-0">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] flex items-center justify-center font-bold flex-shrink-0">
          {initials}
        </div>
        
        {/* Content */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-1">
            <span className="font-semibold text-[var(--color-foreground)]">
              User {userId.substring(0, 5)}...
            </span>
            <span className="text-sm text-[var(--color-muted)]">{dateStr}</span>
          </div>
          <div className="mb-3">
            <StarRating rating={rating} size={14} />
          </div>
          {comment && (
            <p className="text-[var(--color-foreground)] text-sm leading-relaxed">
              {comment}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
