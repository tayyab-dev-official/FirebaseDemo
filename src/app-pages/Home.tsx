import { lazy, Suspense } from "react";
import { LoadingFallback } from "../components/LoadingFallback";

const Hero = lazy(() => import("../app-components/Hero"));
const Features = lazy(() => import("../app-components/Features"));
const CTA = lazy(() => import("../app-components/CTA"));

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <Suspense fallback={<LoadingFallback />}>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-32">
          <Hero />
          <div className="mt-20">
            <Features />
          </div>
          <CTA />
        </div>
      </Suspense>
    </div>
  );
}
