import Link from "next/link";
import { Button } from "../ui/Button";
import { Stethoscope, Sparkles } from "lucide-react";

export function PlantDoctorCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#c86b53] to-[#a2513f] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-black opacity-10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-md border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Diagnostics</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Is your plant looking a little under the weather?
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-xl leading-relaxed">
              Upload a photo of your sick plant and our AI Plant Doctor will instantly diagnose the issue and provide a step-by-step treatment plan to bring it back to life.
            </p>
            <div className="pt-4">
              <Link href="/plant-doctor">
                <Button size="lg" className="bg-white text-[#c86b53] hover:bg-gray-100 font-bold border-none shadow-xl flex items-center gap-2">
                  <Stethoscope className="w-5 h-5" />
                  Diagnose Your Plant Free
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md relative">
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 rotate-2 transform hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-4 border-b border-gray-100 pb-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Diagnosis Report</h3>
                  <p className="text-sm text-gray-500">Monstera Deliciosa</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-3/4" />
                  </div>
                  <p className="text-xs font-semibold text-red-500">Issue: Nitrogen Deficiency</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg text-sm text-orange-800">
                  <strong>Treatment:</strong> Apply a balanced, water-soluble fertilizer diluted to half strength. Water thoroughly.
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg transform rotate-12">
                98% Accuracy
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
