import { Sun, Droplet, Activity, PawPrint } from "lucide-react";

interface CareSpecsGridProps {
  care: {
    water: string;
    sunlight: string;
    difficulty: "easy" | "medium" | "hard";
  };
}

export function CareSpecsGrid({ care }: CareSpecsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Light */}
      <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <Sun className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1 text-[var(--color-foreground)]">Light</h4>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            {care.sunlight}
          </p>
        </div>
      </div>

      {/* Water */}
      <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <Droplet className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1 text-[var(--color-foreground)]">Water</h4>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            {care.water}
          </p>
        </div>
      </div>

      {/* Difficulty */}
      <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-purple-100 text-purple-600">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1 text-[var(--color-foreground)]">Difficulty</h4>
          <p className="text-sm text-[var(--color-muted)] capitalize leading-relaxed">
            {care.difficulty} care required
          </p>
        </div>
      </div>

      {/* Pet Safe (Mock Data since it's not on our schema, but let's assume it could be added) */}
      <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          <PawPrint className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1 text-[var(--color-foreground)]">Pet Safe</h4>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            Please consult vet before ingestion.
          </p>
        </div>
      </div>
    </div>
  );
}
