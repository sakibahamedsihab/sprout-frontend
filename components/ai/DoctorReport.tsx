import { ShieldAlert, ShieldCheck, AlertTriangle, Leaf } from "lucide-react";
import { DoctorReport as DoctorReportType } from "@/lib/api/ai";

export function DoctorReport({ report }: { report: DoctorReportType }) {
  const { speciesGuess, confidence, overallHealth, issues, careRecommendations } = report;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className={`p-8 border-b ${overallHealth === "Healthy" ? "bg-green-50" : overallHealth === "Critical" ? "bg-red-50" : "bg-orange-50"}`}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{speciesGuess}</h2>
              <div className="flex gap-3">
                <span className="text-xs font-semibold bg-white/60 px-3 py-1 rounded-full text-gray-700 shadow-sm border border-black/5">
                  Confidence: {confidence}
                </span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm border border-black/5 ${overallHealth === "Healthy" ? "bg-green-200 text-green-800" : overallHealth === "Critical" ? "bg-red-200 text-red-800" : "bg-orange-200 text-orange-800"}`}>
                  Status: {overallHealth}
                </span>
              </div>
            </div>
            {overallHealth === "Healthy" ? (
              <ShieldCheck className="w-12 h-12 text-green-500" />
            ) : overallHealth === "Critical" ? (
              <ShieldAlert className="w-12 h-12 text-red-500" />
            ) : (
              <AlertTriangle className="w-12 h-12 text-orange-500" />
            )}
          </div>
        </div>

        <div className="p-8 space-y-10">
          {/* Issues */}
          {issues.length > 0 && (
            <section>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[var(--color-primary)]" /> Identified Issues
              </h3>
              <div className="space-y-4">
                {issues.map((issue, i: number) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-5 flex gap-4 bg-gray-50/50">
                    <div className="mt-1">
                      {issue.severity === "severe" ? (
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                      ) : issue.severity === "moderate" ? (
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{issue.name}</h4>
                      <p className="text-gray-600 text-sm mt-1 leading-relaxed">{issue.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Recommendations */}
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[var(--color-primary)]" /> Action Plan
            </h3>
            <ul className="space-y-4">
              {careRecommendations.map((rec: string, i: number) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary)] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{rec}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
