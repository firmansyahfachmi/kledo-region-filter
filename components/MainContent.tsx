"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, Map } from "lucide-react";

import { AllData } from "@/types/region";

export default function MainContent() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<AllData | null>(null);
  
  useEffect(() => {
    fetch("/data/indonesia_regions.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const selectedProvince = data?.provinces.find((p) => p.id.toString() === provinceId);
  const selectedRegency = data?.regencies.find((r) => r.id.toString() === regencyId);
  const selectedDistrict = data?.districts.find((d) => d.id.toString() === districtId);

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 bg-white overflow-y-auto">
      <div className="flex flex-col items-center justify-center space-y-16 w-full max-w-3xl">

        {selectedProvince && (
          <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-400">PROVINSI</span>
            <h1 className="text-6xl font-extrabold text-slate-800 tracking-tight">{selectedProvince.name}</h1>
          </div>
        )}

        {selectedProvince && selectedRegency && (
             <ArrowDown className="w-6 h-6 text-slate-200 animate-in fade-in duration-700" />
        )}

        {selectedRegency && (
          <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-400">KOTA / KABUPATEN</span>
            <h2 className="text-5xl font-extrabold text-slate-800 tracking-tight">{selectedRegency.name}</h2>
          </div>
        )}
        
         {selectedRegency && selectedDistrict && (
              <ArrowDown className="w-6 h-6 text-slate-200 animate-in fade-in duration-700 delay-300" />
        )}

        {selectedDistrict && (
          <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-400">KECAMATAN</span>
            <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">{selectedDistrict.name}</h3>
          </div>
        )}

        {!selectedProvince && (
           <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
              <Map className="w-16 h-16 text-slate-200" />
              <p className="text-lg">Silakan pilih provinsi untuk memulai.</p>
           </div>
        )}
      </div>
    </main>
  );
}
