"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Globe, BookOpen, Building2, MapPin, ChevronDown, FilterIcon } from "lucide-react";

import { AllData } from "@/types/region";

export default function RegionFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [data, setData] = useState<AllData | null>(null);
  const provinceId = searchParams.get("province") || "";
  const regencyId = searchParams.get("regency") || "";
  const districtId = searchParams.get("district") || "";

  useEffect(() => {
    fetch("/data/indonesia_regions.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // cascading reset
    if (key === "province") {
      params.delete("regency");
      params.delete("district");
    } else if (key === "regency") {
      params.delete("district");
    }

    router.push(pathname + "?" + params.toString());
  };

  const provinces = data?.provinces || [];
  const regencies = data?.regencies.filter((r) => r.province_id.toString() === provinceId) || [];
  const districts = data?.districts.filter((d) => d.regency_id.toString() === regencyId) || [];

  return (
    <div className="w-full xl:w-72 shrink-0 space-y-8 flex flex-col pt-8 lg:p-8 lg:border-r border-slate-200">
      <div className="flex items-center gap-3 font-semibold text-lg pb-4 border-b border-slate-100">
        <div className="bg-blue-50 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center">
            <Globe size={16} />
        </div>
        Frontend Assessment
      </div>

      <div className="text-xs font-semibold tracking-wider text-slate-400">
        FILTER WILAYAH
      </div>

      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase">
            PROVINSI
          </label>
          <div className="relative">
             <div className="absolute left-3 top-3.5 text-slate-400">
               <BookOpen size={16} />
             </div>
             <select
               name="province"
               value={provinceId}
               onChange={(e) => updateQueryParams("province", e.target.value)}
               className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
             >
               <option value="" disabled>Pilih Provinsi</option>
               {provinces.map((p) => (
                 <option key={p.id} value={p.id}>
                   {p.name}
                 </option>
               ))}
             </select>
             <div className="pointer-events-none absolute right-3 top-3.5 text-slate-400">
               <ChevronDown size={16} />
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase">
            KOTA/KABUPATEN
          </label>
           <div className="relative">
             <div className="absolute left-3 top-3.5 text-slate-400">
               <Building2 size={16} />
             </div>
            <select
              name="regency"
              value={regencyId}
              onChange={(e) => updateQueryParams("regency", e.target.value)}
              disabled={!provinceId}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="" disabled>Pilih Kota/Kabupaten</option>
              {regencies.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-3.5 text-slate-400">
               <ChevronDown size={16} />
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase">
            KECAMATAN
          </label>
          <div className="relative">
             <div className="absolute left-3 top-3.5 text-slate-400">
               <MapPin size={16} />
             </div>
             <select
               name="district"
               value={districtId}
               onChange={(e) => updateQueryParams("district", e.target.value)}
               disabled={!regencyId}
               className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
             >
               <option value="" disabled>Pilih Kecamatan</option>
               {districts.map((d) => (
                 <option key={d.id} value={d.id}>
                   {d.name}
                 </option>
               ))}
             </select>
             <div className="pointer-events-none absolute right-3 top-3.5 text-slate-400">
               <ChevronDown size={16} />
             </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => router.push(pathname)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-200 bg-blue-50/50 py-3 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-100 hover:border-blue-300"
      >
        <FilterIcon size={16} />
        RESET
      </button>
    </div>
  );
}
