import { Link } from "wouter";
import { useListColleges } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { CollegeCard } from "@/pages/Home";

export default function Colleges() {
  const { data: colleges, isLoading } = useListColleges();

  return (
    <div className="bg-[#f8f4f0] min-h-screen py-12 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-medium text-[#241f23] mb-8">400+ Colleges. Every rank. Every branch.</h1>
        
        <div className="flex flex-wrap gap-4 mb-8">
          <input 
            type="text" 
            placeholder="Search colleges..." 
            className="h-10 px-4 rounded-[4px] border border-[#d1d5db] w-full max-w-md bg-white text-sm"
          />
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm font-bold bg-black text-white rounded-[4px]">All</button>
            <button className="px-4 py-2 text-sm font-bold bg-white border border-[#d1d5db] text-[#241f23] rounded-[4px] hover:bg-[#f4f0ec]">IIT</button>
            <button className="px-4 py-2 text-sm font-bold bg-white border border-[#d1d5db] text-[#241f23] rounded-[4px] hover:bg-[#f4f0ec]">NIT</button>
            <button className="px-4 py-2 text-sm font-bold bg-white border border-[#d1d5db] text-[#241f23] rounded-[4px] hover:bg-[#f4f0ec]">IIIT</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            Array(12).fill(0).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)
          ) : (
            colleges?.map(c => <CollegeCard key={c.id} college={c} />)
          )}
        </div>
      </div>
    </div>
  );
}
