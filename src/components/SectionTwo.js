"use client";
import { useState } from "react";

const hotTopics = [
  { title: "Parliament Introduces Income Tax Bill to Reshape India's Direct Tax Landscape" },
  { title: "Indian Export Earnings at Risk as U.S. Tariffs Double to 50%" },
  { title: "India Eases Select BIS Norms While Tightening Overall Standards Enforcement" },
  { title: "India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025" },
];

const stats = [
  { value: "250+",  label: "Professional Staff\nMembers Globally" },
  { value: "1000+", label: "Clients in the HLS\nGlobal Network" },
  { value: "35+",   label: "Years of Experience\nConnecting Japan\nand the World" },
  { value: "15+",   label: "Countries Covered\nWith Our Alliance\nNetwork" },
];

const ArrowIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const WorldMapSVG = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="200" cy="200" rx="190" ry="170" fill="#1236a0" />
    <ellipse cx="200" cy="200" rx="160" ry="140" stroke="white" strokeWidth="8" fill="none" />
    <line x1="10" y1="200" x2="390" y2="200" stroke="white" strokeWidth="6" />
    <line x1="200" y1="30" x2="200" y2="370" stroke="white" strokeWidth="6" />
    <ellipse cx="200" cy="200" rx="80" ry="140" stroke="white" strokeWidth="5" fill="none" />
    <ellipse cx="200" cy="200" rx="130" ry="140" stroke="white" strokeWidth="4" fill="none" />
    <ellipse cx="200" cy="200" rx="190" ry="90" stroke="white" strokeWidth="4" fill="none" />
    <ellipse cx="200" cy="200" rx="190" ry="45" stroke="white" strokeWidth="3" fill="none" />
  </svg>
);

export default function SectionTwo() {
  const [openTopic, setOpenTopic] = useState(null);

  return (
    <div className="bg-white w-full font-sans">

     
      <div className="block sm:hidden border-b border-gray-200">
        <div className="flex items-center bg-[#f47920] px-4 py-2">
          <span className="text-white text-xs font-bold uppercase tracking-widest">Hot Topics</span>
        </div>
        <div className="divide-y divide-gray-200">
          {hotTopics.map((topic, i) => (
            <div key={i} className="px-4">
              <button
                className="w-full flex items-center justify-between py-3 text-left"
                onClick={() => setOpenTopic(openTopic === i ? null : i)}
              >
                <p className="text-gray-800 text-xs font-medium leading-snug pr-3">{topic.title}</p>
                <span className={`text-[#f47920] transition-transform shrink-0 ${openTopic === i ? "rotate-90" : ""}`}>
                  <ArrowIcon />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

  
      <div className="hidden sm:block border-b border-gray-200">
        <div className="flex items-stretch">
          
          <div
            className="shrink-0 flex items-center bg-[#f47920] text-white text-[10px] xl:text-xs font-bold uppercase tracking-widest px-4 xl:px-5"
            style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)", minWidth: "110px" }}
          >
            Hot Topics
          </div>
          {/* Topics */}
          <div className="flex flex-1 divide-x divide-gray-200 overflow-hidden">
            {hotTopics.map((topic, i) => (
              <div key={i} className="flex-1 flex flex-col justify-between px-3 md:px-4 xl:px-6 py-3 xl:py-4 min-w-0">
                <p className="text-gray-800 text-[10px] xl:text-xs font-medium leading-snug mb-3 line-clamp-3">
                  {topic.title}
                </p>
                <button className="text-gray-800 hover:text-[#f47920] transition-colors">
                  <ArrowIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

     
      <div className="block md:hidden px-4 py-6 space-y-6">
     
        <div className="relative flex items-center gap-4 overflow-hidden py-4">
          <WorldMapSVG />
          <p className="relative z-10 text-xl font-extrabold text-gray-900 uppercase tracking-tight leading-tight">
            ABOUT<br />FIRM
          </p>
        </div>

        {/* Heading + body */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">HLS Global Group</h2>
          <p className="text-gray-700 text-xs leading-relaxed text-justify">
            is an international accounting and business advisory firm with a focus on providing superior
            services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990,
            we pride ourselves in delivering the highest levels of quality and customer service while
            remaining cost-effective. We have grown to more than 250 professionals serving clients in
            the United States, Japan, Mexico, India, Germany, and UAE.
          </p>
        </div>

        {/* Stats 2×2 */}
        <div className="grid grid-cols-2 border-t-2 border-blue-800">
          {stats.map((stat, i) => (
            <div key={i} className={`py-4 px-2 ${i < 2 ? "border-b border-blue-800" : ""} ${i % 2 === 0 ? "border-r border-gray-200" : ""}`}>
              <p className="text-2xl font-extrabold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-[10px] text-gray-600 leading-snug whitespace-pre-line">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* We Are Located + image */}
        <div>
          <div className="flex mb-3">
            <div className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-2">
              We Are Located
            </div>
            <div className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-2 flex items-center gap-1 border-l border-orange-400">
              India
              <svg width="10" height="10" fill="white" viewBox="0 0 20 20">
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
              </svg>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img
              src="https://picsum.photos/seed/building/900/400"
              alt="HLS Global Group Building"
              className="w-full h-44 sm:h-56 object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* ── TABLET (md – lg): 2-col: [about+content] | [image] ── */}
      <div className="hidden md:flex lg:hidden min-h-100">
        {/* Left col: About label + text + stats */}
        <div className="flex flex-1">
          {/* About label */}
          <div className="relative w-28 shrink-0 flex items-center justify-center">
            <WorldMapSVG />
            <p className="relative z-10 text-lg font-extrabold text-gray-900 uppercase tracking-tight leading-tight text-center px-2">
              ABOUT<br />FIRM
            </p>
          </div>
          {/* Content */}
          <div className="flex-1 flex flex-col py-6 px-4">
            <h2 className="text-xl font-bold text-gray-900 mb-3">HLS Global Group</h2>
            <p className="text-gray-700 text-xs leading-relaxed text-justify mb-6">
              is an international accounting and business advisory firm with a focus on providing superior
              services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990,
              we pride ourselves in delivering the highest levels of quality and customer service while
              remaining cost-effective. We have grown to more than 250 professionals serving clients in
              the United States, Japan, Mexico, India, Germany, and UAE.
            </p>
            <div className="grid grid-cols-2 border-t-2 border-blue-800">
              {stats.map((stat, i) => (
                <div key={i} className={`py-4 ${i < 2 ? "border-b border-blue-800" : ""} ${i % 2 === 0 ? "pr-4 border-r border-gray-200" : "pl-4"}`}>
                  <p className="text-2xl font-extrabold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-[10px] text-gray-600 leading-snug whitespace-pre-line">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

       
        <div className="w-56 shrink-0 flex flex-col items-end py-6 px-4">
          <div className="flex mb-4 self-end">
            <div className="bg-[#f47920] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-2">We Are Located</div>
            <div className="bg-[#f47920] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-2 flex items-center gap-1 border-l border-orange-400">
              India
              <svg width="10" height="10" fill="white" viewBox="0 0 20 20">
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
              </svg>
            </div>
          </div>
          <div className="w-full rounded-xl overflow-hidden shadow-md">
            <img
              src="https://picsum.photos/seed/building/900/400"
              alt="HLS Global Group Building"
              className="w-full h-48 object-cover object-center"
            />
          </div>
        </div>
      </div>

    
      <div className="hidden lg:flex min-h-120 xl:min-h-130 2xl:min-h-140">

       
        <div
          className="relative shrink-0 flex items-center justify-center"
          style={{ width: "clamp(160px, 14vw, 220px)" }}
        >
          <WorldMapSVG />
          <div className="relative z-10">
            <p className="text-gray-800 text-xl xl:text-2xl 2xl:text-3xl font-extrabold uppercase tracking-tight leading-tight">
              ABOUT<br />FIRM
            </p>
          </div>
        </div>

      
        <div className="flex-1 flex flex-col py-8 xl:py-10 px-6 xl:px-8 2xl:px-10 relative">
       
          <div
            className="absolute top-0 bottom-0 right-0 pointer-events-none"
            style={{
              width: "1px",
              backgroundImage: "repeating-linear-gradient(to bottom, #93b8e0 0, #93b8e0 8px, transparent 8px, transparent 16px)",
            }}
          />

          <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-bold text-gray-900 mb-4 xl:mb-5">HLS Global Group</h2>

          <p className="text-gray-700 text-xs xl:text-sm leading-relaxed text-justify mb-6 xl:mb-8 max-w-lg 2xl:max-w-2xl">
            is an international accounting and business advisory firm with a focus on providing superior
            services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990,
            we pride ourselves in delivering the highest levels of quality and customer service while
            remaining cost-effective. We have grown to more than 250 professionals serving clients in
            the United States, Japan, Mexico, India, Germany, and UAE. While catering to the business
            requirements of Japanese subsidiaries operating in the United States, Mexico, India, Germany,
            and UAE, we also provide comprehensive solutions to non-Japanese multinational companies
            operating in Japan.
          </p>

         
          <div className="grid grid-cols-2 gap-x-6 xl:gap-x-8 gap-y-0 max-w-lg 2xl:max-w-xl">
            {stats.map((stat, i) => (
              <div key={i} className={`py-4 xl:py-5 ${i < 2 ? "border-b border-blue-800" : ""}`}>
                <p className="text-2xl xl:text-3xl 2xl:text-4xl font-extrabold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-[10px] xl:text-xs text-gray-600 leading-snug whitespace-pre-line">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="shrink-0 flex flex-col items-end py-6 xl:py-8 px-5 xl:px-8 2xl:px-10 relative"
          style={{ width: "clamp(280px, 35vw, 560px)" }}
        >
          <div className="flex items-center mb-5 xl:mb-6 self-end">
            <div className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-widest px-3 xl:px-4 py-2">
              We Are Located
            </div>
            <div className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-widest px-3 xl:px-4 py-2 flex items-center gap-2 border-l border-orange-400">
              India
              <svg width="12" height="12" fill="white" viewBox="0 0 20 20">
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
              </svg>
            </div>
          </div>

          <div className="w-full rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://picsum.photos/seed/building/900/400"
              alt="HLS Global Group Building"
              className="w-full h-56 xl:h-72 2xl:h-80 object-cover object-center"
            />
          </div>
        </div>
      </div>

    </div>
  );
}
