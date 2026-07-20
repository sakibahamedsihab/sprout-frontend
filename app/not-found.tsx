import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-73px)] flex flex-col items-center justify-center p-4 text-center">
      <div className="w-24 h-24 bg-[var(--color-surface)] rounded-full flex items-center justify-center mb-6">
        <Leaf className="w-12 h-12 text-[var(--color-primary)]" />
      </div>
      <h1 className="text-4xl font-bold text-[var(--color-foreground)] mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-[var(--color-muted)] max-w-md mb-8">
        Looks like this page withered away. The plant you're looking for might have been moved or doesn't exist.
      </p>
      <Link href="/">
        <Button size="lg">Return to Garden</Button>
      </Link>
    </div>
  );
}
