import ManagePlantsClient from "@/components/plants/ManagePlantsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Your Plants | Sprout",
  description: "View and manage your plant listings on Sprout.",
};

export default function ManagePlantsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <ManagePlantsClient />
    </div>
  );
}
