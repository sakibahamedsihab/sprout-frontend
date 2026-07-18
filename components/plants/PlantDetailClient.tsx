"use client";

import { useState, useEffect } from "react";
import { usePlant } from "@/lib/queries/usePlant";
import { useReviews } from "@/lib/queries/useReviews";
import { usePlants } from "@/lib/queries/usePlants";
import { useAddPlant } from "@/lib/queries/useAddPlant"; // Wait, need useAddReview? Wait! I didn't create useAddReview. I'll just use the api directly or create a quick mutation.
import { useLogInteraction } from "@/lib/queries/useLogInteraction";
import { createReview } from "@/lib/api/reviews";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PlantGallery } from "./PlantGallery";
import { CareSpecsGrid } from "./CareSpecsGrid";
import { ReviewItem } from "./ReviewItem";
import { ReviewForm } from "./ReviewForm";
import { PlantCard } from "./PlantCard";
import { Badge } from "../ui/Badge";
import { StarRating } from "../ui/StarRating";
import { Spinner } from "../ui/Spinner";
import { MapPin, User, ChevronDown } from "lucide-react";
// We need recharts for the star breakdown, but let's implement a simple version if recharts is too complex or just use it.
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface PlantDetailClientProps {
  plantId: string;
}

export function PlantDetailClient({ plantId }: PlantDetailClientProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "care" | "reviews">("overview");
  
  const { data: plant, isLoading: isLoadingPlant } = usePlant(plantId);
  const { data: reviewsData, fetchNextPage, hasNextPage, isFetchingNextPage } = useReviews(plantId);
  const { mutate: logInteraction } = useLogInteraction();
  
  const queryClient = useQueryClient();
  const { mutateAsync: submitReview, isPending: isSubmittingReview } = useMutation({
    mutationFn: (data: { rating: number; comment: string }) => createReview(plantId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", plantId] });
      queryClient.invalidateQueries({ queryKey: ["plant", plantId] });
    }
  });

  // Fetch related plants (same category)
  const { data: relatedPlantsData } = usePlants({
    category: plant?.category,
    limit: 5,
  });

  const relatedPlants = relatedPlantsData?.pages[0]?.data.filter(p => p._id !== plantId).slice(0, 4) || [];

  useEffect(() => {
    if (plantId) {
      logInteraction({ action: "view", plantId });
    }
  }, [plantId, logInteraction]);

  if (isLoadingPlant) {
    return <div className="py-24 flex justify-center"><Spinner size={40} /></div>;
  }

  if (!plant) {
    return <div className="py-24 text-center text-red-500">Plant not found</div>;
  }

  // Calculate review stats for the chart
  const allReviews = reviewsData?.pages.flatMap(page => page.data) || [];
  const starCounts = [0, 0, 0, 0, 0];
  allReviews.forEach(r => {
    const rounded = Math.round(r.rating);
    if (rounded >= 1 && rounded <= 5) {
      starCounts[rounded - 1]++;
    }
  });
  
  const chartData = [
    { name: "1 Star", count: starCounts[0] },
    { name: "2 Stars", count: starCounts[1] },
    { name: "3 Stars", count: starCounts[2] },
    { name: "4 Stars", count: starCounts[3] },
    { name: "5 Stars", count: starCounts[4] },
  ].reverse();

  return (
    <div className="flex flex-col gap-12">
      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="w-full">
          <PlantGallery images={plant.images} title={plant.title} />
        </div>
        
        <div className="flex flex-col">
          <div className="mb-4">
            <Badge variant="outline" className="mb-3 capitalize">{plant.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-2">
              {plant.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-[var(--color-muted)] mb-6">
              <div className="flex items-center gap-1">
                <StarRating rating={plant.ratingAvg} size={16} />
                <span className="font-medium text-[var(--color-foreground)] ml-1">{plant.ratingAvg.toFixed(1)}</span>
                <span>({plant.reviewCount} reviews)</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {plant.location}
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                Seller {plant.sellerId.substring(0, 5)}
              </div>
            </div>
          </div>
          
          <div className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
            ${plant.price}
          </div>
          
          <p className="text-lg text-[var(--color-muted)] leading-relaxed mb-8">
            {plant.shortDescription}
          </p>
          
          <div className="mt-auto bg-[var(--color-surface)] p-6 rounded-xl border border-[var(--color-border)]">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Stock Status</span>
              <Badge variant="success">In Stock</Badge>
            </div>
            <button className="w-full bg-[var(--color-primary)] text-white font-semibold py-3 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors shadow-md">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="border-b border-[var(--color-border)]">
        <div className="flex gap-8">
          {(["overview", "care", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-lg font-medium transition-colors relative ${
                activeTab === tab
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--color-primary)] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[400px]">
        {activeTab === "overview" && (
          <div className="prose max-w-none text-[var(--color-foreground)] leading-relaxed text-lg">
            {plant.fullDescription}
          </div>
        )}

        {activeTab === "care" && (
          <div className="max-w-3xl">
            <CareSpecsGrid care={plant.care} />
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1">
              <h3 className="text-xl font-semibold mb-6">Review Summary</h3>
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl font-bold text-[var(--color-foreground)]">
                  {plant.ratingAvg.toFixed(1)}
                </div>
                <div className="flex flex-col gap-1">
                  <StarRating rating={plant.ratingAvg} size={20} />
                  <span className="text-sm text-[var(--color-muted)]">Based on {plant.reviewCount} reviews</span>
                </div>
              </div>
              
              <div className="h-48 w-full mb-8">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={60} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="count" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <ReviewForm 
                onSubmit={async (rating, comment) => {
                  await submitReview({ rating, comment });
                }} 
                isSubmitting={isSubmittingReview} 
              />
            </div>
            
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold mb-6">All Reviews</h3>
              {allReviews.length === 0 ? (
                <div className="text-center py-12 text-[var(--color-muted)]">
                  No reviews yet. Be the first to review!
                </div>
              ) : (
                <div className="flex flex-col">
                  {allReviews.map((review) => (
                    <ReviewItem 
                      key={review._id} 
                      rating={review.rating} 
                      comment={review.comment} 
                      createdAt={review.createdAt} 
                      userId={review.userId} 
                    />
                  ))}
                  
                  {hasNextPage && (
                    <button 
                      onClick={() => fetchNextPage()}
                      disabled={isFetchingNextPage}
                      className="mt-6 flex items-center justify-center gap-2 py-3 rounded-lg border border-[var(--color-border)] text-sm font-medium hover:bg-[var(--color-surface)] transition-colors"
                    >
                      {isFetchingNextPage ? "Loading..." : (
                        <>Load More Reviews <ChevronDown className="w-4 h-4" /></>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Related Plants */}
      {relatedPlants.length > 0 && (
        <div className="mt-12 pt-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedPlants.map(rp => (
              <PlantCard key={rp._id} plant={rp} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
