"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { usePlants } from "@/lib/queries/usePlants";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { PlantCard } from "../plants/PlantCard";
import { SkeletonCard } from "../plants/SkeletonCard";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Search, SlidersHorizontal, Leaf } from "lucide-react";
import { ErrorState } from "../ui/ErrorState";

// Wrap in Suspense to avoid deopt issues with useSearchParams
export function ExploreClient() {
  return (
    <Suspense fallback={<div className="h-96 flex items-center justify-center">Loading filters...</div>}>
      <ExploreClientContent />
    </Suspense>
  );
}

function ExploreClientContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse initial state from URL
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");
  const debouncedSearch = useDebounce(search, 300);

  // Sync URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("q", debouncedSearch);
    if (category) params.set("category", category);
    if (sort) params.set("sort", sort);

    const query = params.toString();
    router.replace(`/explore${query ? `?${query}` : ""}`, { scroll: false });
  }, [debouncedSearch, category, sort, router]);

  // Fetch data
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = usePlants({
    q: debouncedSearch,
    category,
    sort,
    limit: 12,
  });

  const categories = [
    { label: "All", value: "" },
    { label: "Indoor", value: "indoor" },
    { label: "Outdoor", value: "outdoor" },
    { label: "Succulent", value: "succulent" },
    { label: "Rare", value: "rare" },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0 space-y-6 bg-white p-5 rounded-xl border border-[var(--color-border)]">
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[var(--color-muted)]" />
            <Input
              type="text"
              placeholder="Search plants..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  category === c.value
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-surface)] text-[var(--color-muted)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-dark)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Sort By</h3>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <option value="newest">Newest</option>
            <option value="rating">Highest Rated</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </aside>

      {/* Main Grid */}
      <div className="flex-1 w-full">
        {status === "pending" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : status === "error" ? (
          <div className="py-12"><ErrorState message="Failed to load plants." onRetry={() => window.location.reload()} /></div>
        ) : data.pages[0].data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 bg-[var(--color-surface)] rounded-full flex items-center justify-center mb-4">
              <Leaf className="w-8 h-8 text-[var(--color-muted)]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No plants found</h3>
            <p className="text-[var(--color-muted)] max-w-md">
              We couldn't find any plants matching your search criteria. Try adjusting your filters.
            </p>
            <Button
              variant="secondary"
              className="mt-6"
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.pages.map((page) =>
                page.data.map((plant) => <PlantCard key={plant._id} plant={plant} />)
              )}
            </div>

            {hasNextPage && (
              <div className="mt-12 flex justify-center">
                <Button
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  size="lg"
                  variant="secondary"
                >
                  {isFetchingNextPage ? "Loading more..." : "Load More"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
