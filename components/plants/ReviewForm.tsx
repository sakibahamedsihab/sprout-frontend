"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "../ui/Button";
import { useToast } from "../ui/useToast";
import { cn } from "@/lib/utils";

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => Promise<void>;
  isSubmitting?: boolean;
}

export function ReviewForm({ onSubmit, isSubmitting }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({ message: "Please select a star rating", type: "error" });
      return;
    }
    
    try {
      await onSubmit(rating, comment);
      toast({ message: "Review submitted successfully!", type: "success" });
      setRating(0);
      setComment("");
    } catch (error: any) {
      toast({ message: error.message || "Failed to submit review", type: "error" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[var(--color-surface)] p-6 rounded-xl border border-[var(--color-border)]">
      <h3 className="text-lg font-semibold mb-4 text-[var(--color-foreground)]">Write a Review</h3>
      
      {/* Star Picker */}
      <div className="flex items-center gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-full p-1"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setRating(star)}
          >
            <Star
              className={cn(
                "w-6 h-6 transition-colors",
                star <= (hoverRating || rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              )}
            />
          </button>
        ))}
        <span className="ml-2 text-sm text-[var(--color-muted)]">
          {rating > 0 ? `${rating} Stars` : "Select a rating"}
        </span>
      </div>

      <label htmlFor="review-comment" className="sr-only">Review Comment</label>
      <textarea
        id="review-comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your thoughts about this plant..."
        rows={4}
        className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:border-[var(--color-primary)] resize-none"
      />

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={rating === 0 || isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </Button>
      </div>
    </form>
  );
}
