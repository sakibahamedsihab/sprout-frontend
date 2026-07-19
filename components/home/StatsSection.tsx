"use client";

import { useStats } from "@/lib/queries/useStats";
import { Users, Leaf, ShoppingBag, Star } from "lucide-react";

export function StatsSection() {
  const { data, isLoading, isError } = useStats();

  const stats = [
    { label: "Community Members", value: data?.totalUsers || 0, icon: Users },
    { label: "Plants Listed", value: data?.totalPlants || 0, icon: Leaf },
    { label: "Successful Trades", value: data?.totalOrders || 0, icon: ShoppingBag },
    { label: "5-Star Reviews", value: data?.totalReviews || 0, icon: Star },
  ];

  return (
    <section className="py-16 bg-[var(--color-primary)] text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              {isLoading ? (
                <div className="h-10 w-20 bg-white/20 animate-pulse rounded mb-2" />
              ) : (
                <span className="text-4xl font-bold mb-1 tabular-nums tracking-tight">
                  {isError ? "—" : stat.value.toLocaleString()}
                </span>
              )}
              <span className="text-sm text-white/90 font-medium tracking-wide uppercase">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
