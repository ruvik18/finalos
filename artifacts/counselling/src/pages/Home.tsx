import { Link } from "wouter";
import {
  useListCounsellings,
  useListColleges,
  useGetPlatformStats,
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { AvatarLogo } from "@/components/ui/avatar-logo";
import {
  Calendar,
  IndianRupee,
  Home as HomeIcon,
  Zap,
  ArrowRight,
} from "lucide-react";

const getColorForType = (type: string): string => {
  const colors: Record<string, string> = {
    IIT: "bg-red-500",
    NIT: "bg-blue-500",
    IIIT: "bg-purple-500",
    GFTI: "bg-green-600",
    BITS: "bg-gray-700",
    Default: "bg-gray-400",
  };
  return colors[type] || colors["Default"];
};

export function CollegeCard({ college }: { college: any }) {
  return (
    <div className="bg-white rounded-xl border border-[#24341d]/50 p-6 hover:shadow-md transition-shadow relative group h-full flex flex-col">
      <div className="absolute top-4 right-4 bg-[#f8f4f0] text-[#241f23] text-data-base px-2 py-1 rounded-sm">
        PEAK CTC ₹{college.peakPackageCR}Cr
      </div>
      <div className="flex items-center gap-4 mb-4">
        <AvatarLogo
          src={college.logoUrl || `/logos/${college.slug}.png`}
          alt={college.name}
          fallback={college.type.charAt(0)}
          type={college.type}
          size="md"
          rounded="full"
        />
        <div>
          <h3 className="text-base-large text-xl leading-tight group-hover:underline text-[#241f23] line-clamp-1">
            {college.name}
          </h3>
          <p className="text-sm text-[#969696]">
            {college.location} · {college.state}
          </p>
        </div>
      </div>
      <p className="text-lable-bold text-[#969696] mb-4 line-clamp-1 flex-1">
        {college.tagline || `${college.type} Institute`}
      </p>
      <div className="flex gap-2 mb-4">
        <span className="text-xs font-data-base bg-[#f4f0ec] px-2 py-1 rounded-[4px]">
          EST {college.established}
        </span>
        {college.naacGrade && (
          <span className="text-xs font-data-base bg-[#beffcb] text-[#241f23] px-2 py-1 rounded-[4px]">
            NAAC {college.naacGrade}
          </span>
        )}
      </div>
      <div className="flex justify-between items-end border-t pt-4 mb-4">
        <div>
          <p className="text-sm font-sans text-[#969696] mb-1">CSE CUTOFF</p>
          <p className="text-sm font-sans text-[#241f23]">
            {college.cseCutoffRank || "N/A"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-sans text-[#969696] mb-1">AVG PKG</p>
          <p className="text-sm font-sans  text-[#241f23]">
            ₹{college.avgPackageLPA}L
          </p>
        </div>
      </div>
      <Link
        href={`/colleges/${college.slug}`}
        className="text-xs font-sans text-black border border-[#24341d]/50 flex items-center justify-center bg-[#d1beff] text-[#111111] hover:bg-[#352d33] hover:text-white gap-1.5 py-2 rounded-[4px] hover:bg-black hover:text-white transition-colors mt-auto"
      >
        <span>VIEW DASHBOARD</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export function CounsellingCard({ counselling }: { counselling: any }) {
  const isJee = ["josaa", "csab", "jac-delhi", "jac-chandigarh"].includes(counselling.slug);

  if (!isJee) {
    return (
      <div className="bg-white/60 dark:bg-zinc-900/40 rounded-2xl border border-[#24341d]/20 p-6 h-full flex flex-col relative select-none">
        <div className="mb-4 opacity-60">
          <AvatarLogo
            src={counselling.logoUrl || `/logos/${counselling.slug}.png`}
            alt={counselling.name}
            fallback={counselling.name.charAt(0)}
            size="sm"
            rounded="full"
          />
        </div>
        <h3 className="text-body-large mb-1 text-[#241f23]/60 dark:text-white/60">
          {counselling.name}
        </h3>
        <p className="text-[10px] tracking-wider font-sans text-[#969696]/60 uppercase mb-4">
          {counselling.type} · {counselling.level}
        </p>
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#24341d]/10">
          <span className="text-xs font-bold font-sans tracking-wider text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-[4px]">
            COMING SOON
          </span>
        </div>
      </div>
    );
  }

  return (
    <Link href={`/counsellings/${counselling.slug}`} className="block h-full">
      <div className="bg-white rounded-2xl border border-[#24341d]/50 p-6 hover:shadow-md transition-shadow h-full flex flex-col group relative">
        <div className="mb-4">
          <AvatarLogo
            src={counselling.logoUrl || `/logos/${counselling.slug}.png`}
            alt={counselling.name}
            fallback={counselling.name.charAt(0)}
            size="sm"
            rounded="full"
          />
        </div>
        <h3 className="text-body-large  mb-1 group-hover:underline text-[#241f23]">
          {counselling.name}
        </h3>
        <p className="text-[10px] tracking-wider font-sans text-[#969696] uppercase mb-4">
          {counselling.type} · {counselling.level}
        </p>
        <p className=" text-[#969696] text-data-large font-medium mt-auto">
          {counselling.startMonth.substring(0, 3).toUpperCase()} –{" "}
          {counselling.endMonth.substring(0, 3).toUpperCase()}{" "}
          {counselling.startYear}
        </p>
        <div className="absolute bottom-6 right-6 text-black opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <ArrowRight className="w-5 h-5 text-primary" />
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { data: counsellings, isLoading: isCounsellingsLoading } =
    useListCounsellings();
  const { data: colleges, isLoading: isCollegesLoading } = useListColleges({
    featured: true,
  });
  const { data: allColleges } = useListColleges();
  const { data: stats } = useGetPlatformStats();

  return (
    <div className="bg-[#f8f4f0]">
      {/* ── Hero ── */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-[#241f23] mb-6 leading-tight">
            Find your college.
            <br />
            Own your rank.
          </h1>
          <p className="text-data-large md:text-xl text-black/80 mb-10 max-w-2xl mx-auto font-medium">
            India's most intelligent engineering college counselling guide.
            Precise data for JoSAA, CSAB, and state counsellings.
          </p>
          <div className="max-w-xl mx-auto flex gap-2">
            <input
              type="text"
              placeholder="Search colleges, counsellings, or branches..."
              className="flex-1 h-14 px-6 rounded-[4px] border border-[#24341d] focus:outline-none focus:border-black text-lg bg-white"
            />
            <button className="h-14 px-8 bg-[#d1beff] text-[#111111] hover:bg-[#352d33] hover:text-white border border-[#24341d] rounded-[4px] font-medium hover:bg-black/90  transition-colors">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <div className="border-y border-[#24341d]  py-4 overflow-hidden">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-sans text-[#241f23] tracking-widest">
          <span>{stats?.totalColleges || 400}+ COLLEGES</span>
          <span>{stats?.totalCounsellings || 15} COUNSELLINGS</span>
          <span>{stats?.totalCutoffRecords || "1.5 Lakh"}+ CUTOFF RECORDS</span>
          <span>UPDATED {stats?.lastUpdated || 2026}</span>
        </div>
      </div>

      {/* ── Institution Logo Strip ── */}
      <div className="border-b border-[#24341d] py-8 overflow-hidden ">
        <div className="container mx-auto px-4 mb-5">
          <p className="text-xs font-sans text-[#969696] tracking-widest text-center">
            {allColleges && allColleges.length > 0 ? allColleges.length : 118}+
            INSTITUTES COVERED
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {allColleges && allColleges.length > 0 ? (
              <>
                {allColleges
                  .slice(0, 40)
                  .concat(allColleges.slice(0, 20))
                  .map((c, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-2 shrink-0  group cursor-default"
                    >
                      <AvatarLogo
                        src={c.logoUrl || `/logos/${c.slug}.png`}
                        alt={c.name}
                        fallback={c.name.charAt(0)}
                        type={c.type}
                        size="md"
                        rounded="full"
                      />
                      <span className="text-xs font-sans  text-[#969696] group-hover:text-[#241f23] transition-colors line-clamp-1">
                        {c.name.split(" ").slice(0, 2).join(" ")}
                      </span>
                    </div>
                  ))}
              </>
            ) : (
              <div className="text-sm text-[#969696] py-4">
                Loading institutes...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── How it works — Horizontal Scroll ── */}
      <section className="py-20 px-4 border-b border-[#24341d]">
        <div className="container mx-auto">
          <div className="mb-10">
            <p className="text-sm font-bold text-[#969696] mb-2 tracking-widest">
              § 01
            </p>
            <h2 className="text-4xl font-sans text-[#241f23]">How it works.</h2>
          </div>

          {/* Horizontal scrollable cards */}
          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex min-w-max">
              {[
                {
                  num: "01",
                  heading: "Enter your rank.",
                  body: "Input your JEE Main and JEE Advanced ranks, category, and home state. Takes 30 seconds.",
                },
                {
                  num: "02",
                  heading: "We scan 50,000+ cutoffs.",
                  body: "Our engine matches your rank against 6 years of official JoSAA, CSAB and state-level closing ranks.",
                },
                {
                  num: "03",
                  heading: "See your real options.",
                  body: "Get a precise list of institutes and branches you qualify for — sorted by NIRF rank and category eligibility.",
                },
                {
                  num: "04",
                  heading: "Deep-dive any college.",
                  body: "Tap any result to see full placement stats, hostel data, department breakdown and internship records.",
                },
                {
                  num: "05",
                  heading: "Deep-dive any college.",
                  body: "Tap any result to see full placement stats, hostel data, department breakdown and internship records.",
                },
              ].map((card, i, arr) => (
                <div key={i} className="flex">
                  <div className="w-72 md:w-80 px-8 py-6 flex flex-col gap-3">
                    <span className="text-xs font-bold text-[#969696] tracking-widest">
                      {card.num}
                    </span>
                    <h3 className="text-xl font-medium text-[#241f23] leading-snug">
                      {card.heading}
                    </h3>
                    <p className="text-sm text-[#969696] font-medium leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px bg-[#24341d]/50 self-stretch my-6" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Counsellings ── */}
      <section className="py-20 px-4 border-b border-[#24341d]">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-sm font-bold text-[#969696] mb-2 tracking-widest">
                § 02
              </p>
              <h2 className="text-4xl font-sans  text-[#241f23]">
                Explore by counselling
              </h2>
            </div>
            <Link
              href="/counsellings"
              className="text-sm font-bold text-black hover:text-primary flex items-center gap-1 transition-colors group"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="relative overflow-hidden py-4 -mx-4 px-4">
            <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] w-max">
              {isCounsellingsLoading ? (
                Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-48 w-72 rounded-xl shrink-0" />
                  ))
              ) : counsellings && counsellings.length > 0 ? (
                counsellings
                  .concat(counsellings)
                  .map((c, i) => (
                    <div key={i} className="w-72 shrink-0">
                      <CounsellingCard counselling={c} />
                    </div>
                  ))
              ) : (
                <div className="text-sm text-[#969696] py-4">No counsellings available.</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Top Colleges ── */}
      <section className="py-20 px-4 border-b border-[#24341d]">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-sm font-bold text-[#969696] mb-2 tracking-widest">
                § 03
              </p>
              <h2 className="text-4xl font-sans text-[#241f23]">
                Top of every shortlist
              </h2>
            </div>
            <Link
              href="/colleges"
              className="text-sm font-bold text-black hover:text-primary flex items-center gap-1 transition-colors group"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="relative overflow-hidden py-4 -mx-4 px-4">
            <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] w-max">
              {isCollegesLoading ? (
                Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-80 w-80 rounded-xl shrink-0" />
                  ))
              ) : colleges && colleges.length > 0 ? (
                colleges
                  .concat(colleges)
                  .map((c, i) => (
                    <div key={i} className="w-80 shrink-0">
                      <CollegeCard college={c} />
                    </div>
                  ))
              ) : (
                <div className="text-sm text-[#969696] py-4">No colleges available.</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── The data you actually need ── */}
      <section className="py-20 px-4 border-b border-[#24341d] ">
        <div className="container mx-auto">
          <div className="mb-12">
            <p className="text-sm font-bold text-[#969696] mb-2 tracking-widest">
              § 04
            </p>
            <h2 className="text-4xl font-sans text-[#241f23]">
              The data you actually need.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#d1d5db] border border-[#24341d]">
            {[
              {
                icon: <Calendar className="w-5 h-5 text-primary" />,
                label: "Years of Cutoffs",
                desc: "JoSAA, CSAB, JAC Delhi, COMEDK and 8 other counsellings. Round-by-round data from 2020 to 2025.",
              },
              {
                icon: <IndianRupee className="w-5 h-5 text-primary" />,
                label: "Real Placement Numbers",
                desc: "Avg, median and peak packages. Sector-wise breakdown. Year-wise trends. Not marketing copy.",
              },
              {
                icon: <HomeIcon className="w-5 h-5 text-primary" />,
                label: "Hostel & Campus Life",
                desc: "Capacity, fees, room types and amenities for every hostel. Know what you're signing up for.",
              },
              {
                icon: <Zap className="w-5 h-5 text-primary" />,
                label: "Branch Intelligence",
                desc: "CSE cutoffs, placement rates and avg packages for each branch — not just the college overall.",
              },
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 flex gap-5">
                <div className="w-10 h-10 rounded-[4px]  text-black flex items-center justify-center font-bold text-lg shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-sans text-[#241f23] mb-2 text-lg">
                    {f.label}
                  </h3>
                  <p className="text-data-large text-[#969696]  leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Dark Section ── */}
      <section className="bg-[#241f23] py-24 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6 leading-tight">
            Your rank. Your shortlist.
            <br />
            In 2 minutes.
          </h2>
          <p className="text-[#969696] font-medium text-lg mb-10 max-w-xl mx-auto">
            Tell us your JEE rank and we'll tell you exactly where you stand —
            without the guesswork.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/counsellings/josaa/predict"
              className="px-8 py-4 bg-[#d1beff] text-[#111111] hover:bg-[#352d33] hover:text-black text-[#241f23] font-sans rounded-[4px] hover:bg-[#f4f0ec] transition-colors text-sm tracking-wide flex items-center justify-center gap-1.5 group"
            >
              <span>Try college predictor</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/colleges"
              className="px-8 py-4 border bg-[#beffcb] text-[#111111] hover:bg-white hover:text-black border-[#332f31]  font-sans rounded-[4px] hover:border-white transition-colors text-sm tracking-wide"
            >
              Browse Colleges
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
