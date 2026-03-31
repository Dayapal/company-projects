"use client";
import { useState } from "react";

const topics = [
  {
    title: "Pre-market Entry",
    desc: "Pre-market entry means trading securities before regular market hours to react to overnight news, with lower liquidity and wider spreads.",
  },
  {
    title: "Market Entry",
    desc: "Research demand, assess competition, choose mode, localize offering, comply regulations, price strategically, partner locally, iterate learning.",
  },
  {
    title: "Operations",
    desc: "Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction.",
  },
  {
    title: "Growth & Expansion",
    desc: "Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage.",
  },
];

const cards = [
  {
    label: "Pre-Market",
    sub: "Evaluating Supply Chain Readiness Before Committing Capital in Emerging Markets",
    img: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=600&q=80",
    alt: "Pre-Market coins",
    tall: true,
    bg: "#0d1e3a",
  },
  {
    label: "Operations",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&q=80",
    alt: "Operations meeting",
    tall: false,
    bg: "#0d1e3a",
  },
  {
    label: "Growth & Expansion",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
    alt: "Growth person",
    tall: false,
    bg: "#1a1008",
  },
];

export default function SectionThree() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-white w-full border border-blue-100">

     
      <div className="block md:hidden">

        
        <div className="px-4 pt-6 pb-3">
          <div className="bg-gray-100 rounded-xl px-5 py-4 inline-block">
            <p className="text-lg font-extrabold text-gray-900 uppercase leading-tight tracking-tight">
              INSPIRATION &amp;<br />INSIGHTS
            </p>
          </div>
        </div>

        <div className="px-4 pb-2">
          {topics.map((topic, i) => (
            <div
              key={i}
              className="py-3 border-b border-gray-200 cursor-pointer last:border-0"
              onClick={() => setActiveIndex(i)}
            >
              <p className={`text-sm font-bold mb-1 transition-colors ${
                activeIndex === i
                  ? "text-[#1236a0] border-b-2 border-[#1236a0] inline-block pb-0.5"
                  : "text-gray-800"
              }`}>
                {topic.title}
              </p>
              <p className={`text-xs leading-relaxed mt-1 ${activeIndex === i ? "text-[#1236a0]" : "text-gray-500"}`}>
                {topic.desc}
              </p>
            </div>
          ))}
        </div>

        
        <div className="flex gap-3 px-4 py-5 overflow-x-auto">
          <div className="shrink-0 w-48 sm:w-56 rounded-2xl overflow-hidden relative h-64 sm:h-72">
            <img src={cards[0].img} alt={cards[0].alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,50,0.9)] via-[rgba(5,15,50,0.3)] to-transparent" />
            <div className="absolute bottom-0 left-0 p-3">
              <p className="text-white text-sm font-bold leading-tight mb-1">{cards[0].label}</p>
              <p className="text-white text-[10px] leading-snug opacity-85">{cards[0].sub}</p>
            </div>
          </div>
          {cards.slice(1).map((card, i) => (
            <div
              key={i}
              className="shrink-0 w-20 sm:w-24 rounded-2xl overflow-hidden relative h-64 sm:h-72"
              style={{ background: card.bg }}
            >
              <img src={card.img} alt={card.alt} className="absolute inset-0 w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,40,0.85)] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <p
                  className="text-white text-[11px] font-bold tracking-wide"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:flex lg:hidden flex-col">
        <div className="flex items-stretch border-b border-gray-100">
          {/* Label */}
          <div className="w-36 shrink-0 flex items-center justify-center p-4">
            <div className="bg-gray-100 rounded-xl p-4 w-full flex items-center justify-center">
              <p className="text-base font-extrabold text-gray-900 uppercase leading-tight tracking-tight">
                INSPIRATION &amp;<br />INSIGHTS
              </p>
            </div>
          </div>
         
          <div className="flex-1 px-5 py-3 flex flex-col justify-center">
            {topics.map((topic, i) => (
              <div
                key={i}
                className={`py-3 cursor-pointer ${i < topics.length - 1 ? "border-b border-gray-200" : ""}`}
                onClick={() => setActiveIndex(i)}
              >
                <p className={`text-sm font-bold mb-0.5 ${
                  activeIndex === i
                    ? "text-[#1236a0] border-b-2 border-[#1236a0] inline-block pb-0.5"
                    : "text-gray-800"
                }`}>
                  {topic.title}
                </p>
                <p className={`text-xs leading-relaxed ${activeIndex === i ? "text-[#1236a0]" : "text-gray-500"}`}>
                  {topic.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        
        <div className="flex items-stretch gap-2.5 p-4 min-h-60">
          <div className="flex-2 rounded-2xl overflow-hidden relative">
            <img src={cards[0].img} alt={cards[0].alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,50,0.9)] via-[rgba(5,15,50,0.3)] to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <p className="text-white text-sm font-bold mb-1">{cards[0].label}</p>
              <p className="text-white text-[10px] leading-snug opacity-85">{cards[0].sub}</p>
            </div>
          </div>
          {cards.slice(1).map((card, i) => (
            <div
              key={i}
              className="flex-[0.65] rounded-2xl overflow-hidden relative"
              style={{ background: card.bg }}
            >
              <img src={card.img} alt={card.alt} className="absolute inset-0 w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,40,0.85)] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <p
                  className="text-white text-xs font-bold tracking-wide"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

  
      <div className="hidden lg:flex items-stretch py-5 xl:py-6 2xl:py-8">

      
        <div className="w-40 xl:w-48 2xl:w-56 shrink-0 flex items-center justify-center px-3 xl:px-4 2xl:px-6 py-4">
          <div className="bg-gray-100 rounded-xl p-4 xl:p-6 w-full flex items-center justify-center">
            <p className="text-base xl:text-xl 2xl:text-2xl font-extrabold text-gray-900 uppercase leading-tight tracking-tight">
              INSPIRATION &amp;<br />INSIGHTS
            </p>
          </div>
        </div>

        {/* Topics */}
        <div className="w-80 xl:w-96 2xl:w-110 shrink-0 px-4 xl:px-6 py-2 flex flex-col justify-center border-r border-gray-100">
          {topics.map((topic, i) => (
            <div
              key={i}
              className={`py-3 xl:py-4 cursor-pointer ${i < topics.length - 1 ? "border-b border-gray-200" : ""}`}
              onClick={() => setActiveIndex(i)}
            >
              <p className={`text-sm xl:text-sm font-bold mb-1 transition-colors ${
                activeIndex === i
                  ? "text-[#1236a0] border-b-2 border-[#1236a0] inline-block pb-0.5"
                  : "text-gray-800 hover:text-[#1236a0]"
              }`}>
                {topic.title}
              </p>
              <p className={`text-xs leading-relaxed ${activeIndex === i ? "text-[#1236a0]" : "text-gray-500"}`}>
                {topic.desc}
              </p>
            </div>
          ))}
        </div>

   
        <div className="flex-1 flex items-stretch gap-2 xl:gap-2.5 2xl:gap-3 px-3 xl:px-4 2xl:px-6 py-2 min-h-70 xl:min-h-75 2xl:min-h-90">

          
          <div className="flex-2 rounded-2xl overflow-hidden relative">
            <img src={cards[0].img} alt={cards[0].alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,50,0.9)] via-[rgba(5,15,50,0.4)] to-transparent" />
            <div className="absolute bottom-0 left-0 p-3 xl:p-4">
              <p className="text-white text-sm font-bold leading-tight mb-1">{cards[0].label}</p>
              <p className="text-white text-[10px] leading-snug opacity-85">{cards[0].sub}</p>
            </div>
          </div>

       
          <div className="flex-[0.55] xl:flex-[0.65] rounded-2xl overflow-hidden relative" style={{ background: cards[1].bg }}>
            <img src={cards[1].img} alt={cards[1].alt} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,15,40,0.85)] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <p
                className="text-white text-xs font-bold tracking-wide"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {cards[1].label}
              </p>
            </div>
          </div>

       
          <div className="flex-[0.55] xl:flex-[0.65] rounded-2xl overflow-hidden relative" style={{ background: cards[2].bg }}>
            <img src={cards[2].img} alt={cards[2].alt} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(10,8,5,0.85)] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <p
                className="text-white text-xs font-bold tracking-wide"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {cards[2].label}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
