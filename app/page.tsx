import { Suspense } from "react";
import RegionFilters from "@/components/RegionFilters";
import Breadcrumb from "@/components/Breadcrumb";
import MainContent from "@/components/MainContent";

export default function Home() {
  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      <Suspense fallback={<div className="w-full xl:w-72 shrink-0 border-r border-slate-200">Loading filters...</div>}>
         <RegionFilters />
      </Suspense>

      <div className="flex-1 flex flex-col min-w-0">
        <Suspense fallback={<div className="p-8 border-b border-slate-100 bg-white">Loading breadcrumb...</div>}>
          <Breadcrumb />
        </Suspense>

        <Suspense fallback={<main className="flex-1 flex items-center justify-center p-8 bg-white">Loading content...</main>}>
           <MainContent />
        </Suspense>
      </div>
    </div>
  );
}
