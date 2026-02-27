"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";


import { AllData } from "@/types/region";

export default function Breadcrumb() {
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
    <nav className="breadcrumb flex items-center gap-2 text-sm font-semibold text-slate-400 p-8 border-b border-slate-100 bg-white w-full">
      <span className={!selectedProvince ? "text-blue-500" : ""}>Indonesia</span>
      
      {selectedProvince && (
        <>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className={!selectedRegency ? "text-blue-500" : ""}>{selectedProvince.name}</span>
        </>
      )}

      {selectedRegency && (
        <>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className={!selectedDistrict ? "text-blue-500" : ""}>{selectedRegency.name}</span>
        </>
      )}

      {selectedDistrict && (
        <>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className="text-blue-500">{selectedDistrict.name}</span>
        </>
      )}
    </nav>
  );
}
