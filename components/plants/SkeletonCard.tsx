import { Card } from "../ui/Card";

export function SkeletonCard() {
  return (
    <Card className="flex flex-col h-full animate-pulse">
      <div className="aspect-square bg-gray-200" />
      <div className="p-5 flex flex-col flex-grow gap-4">
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-2/3" />
          <div className="h-6 bg-gray-200 rounded w-1/4" />
        </div>
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6 mb-2" />
        
        <div className="flex gap-2">
          <div className="h-4 bg-gray-200 rounded w-24" />
        </div>
        
        <div className="h-10 bg-gray-200 rounded w-full mt-auto" />
      </div>
    </Card>
  );
}
