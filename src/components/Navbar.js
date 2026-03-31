"use client";

import React, { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white font-sans">

      
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12 py-3 sm:py-4 bg-white z-50 relative shadow-sm">

        
        <div className="flex items-center shrink-0">
          <div className="border-2 border-gray-800 rounded-lg p-1.5 sm:p-2">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none" className="sm:w-8 sm:h-8">
              <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" stroke="#1a1a1a" strokeWidth="2" fill="none" />
              <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1a1a1a" letterSpacing="0.5">
                DEMO
              </text>
            </svg>
          </div>
        </div>

      
        <div className="hidden lg:flex items-center gap-5 xl:gap-8 text-xs xl:text-sm font-semibold tracking-widest text-gray-800 uppercase">
          <a href="#" className="hover:text-blue-700 transition-colors whitespace-nowrap">Who We Serve</a>
          <a href="#" className="hover:text-blue-700 transition-colors">Solutions</a>
          <a href="#" className="hover:text-blue-700 transition-colors">Resources</a>
          <a href="#" className="hover:text-blue-700 transition-colors">About Us</a>
          <a href="#" className="hover:text-blue-700 transition-colors whitespace-nowrap">Contact Us</a>
        </div>

       
        <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold text-gray-800">
          <button className="p-1">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="sm:w-5 sm:h-5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="hidden sm:flex items-center gap-1 uppercase tracking-wider">
            IND
            <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
            </svg>
          </button>
          <button className="hidden sm:flex items-center gap-1 uppercase tracking-wider">
            English
            <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
            </svg>
          </button>

        
          <button
            className="lg:hidden flex flex-col gap-1.5 p-1 ml-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

    
      <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
        <div className="flex flex-col px-4 py-2">
          {['Who We Serve', 'Solutions', 'Resources', 'About Us', 'Contact Us'].map((item) => (
            <a key={item} href="#" className="py-3 text-sm font-semibold tracking-widest text-gray-800 uppercase hover:text-blue-700 border-b border-gray-100 last:border-0 transition-colors">
              {item}
            </a>
          ))}
          <div className="flex gap-4 py-3">
            <button className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-gray-800">
              IND <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" /></svg>
            </button>
            <button className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-gray-800">
              English <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" /></svg>
            </button>
          </div>
        </div>
      </div>

   
      <section className="relative w-full overflow-hidden bg-[#1236a0] flex flex-col md:flex-row items-stretch min-h-105 sm:min-h-125 md:min-h-135 lg:min-h-145 xl:min-h-155 2xl:min-h-170">

      
        <div className="relative z-10 flex flex-col justify-center
          px-6 py-10
          sm:px-8 sm:py-12
          md:pl-10 md:pr-6 md:py-14 md:w-5/12
          lg:pl-12 lg:pr-8 lg:py-16
          xl:pl-16 xl:pr-10
          2xl:pl-24 2xl:w-4/12
          w-full">

          <p className="text-white text-[10px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase mb-3 sm:mb-4 opacity-90">
            Accountants and Global Business Advisors
          </p>

          <h1
            className="text-white font-extrabold uppercase leading-none mb-4 sm:mb-6"
            style={{ fontSize: "clamp(1.8rem, 5vw, 4.5rem)", lineHeight: 1.05 }}
          >
            EMPOWERED<br />WORKPLACES
          </h1>

          <p className="text-white text-xs sm:text-sm leading-relaxed mb-8 sm:mb-10 max-w-xs opacity-90">
            by fostering inclusivity, encouraging growth, promoting collaboration,
            valuing diversity, supporting innovation, and building trust for shared success.
          </p>

          <div>
            <button className="flex items-center gap-2 sm:gap-3 bg-[#f47920] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.18em] px-5 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-orange-500 transition-colors shadow-lg">
              <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-white">
                <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
              Let&apos;s Connect
            </button>
          </div>

    
          <div className="hidden sm:block absolute bottom-5 md:bottom-8 left-6 md:left-10 lg:left-12 right-6">
            <p className="text-white text-[9px] sm:text-[10px] font-bold tracking-[0.12em] sm:tracking-[0.15em] uppercase opacity-90">
              Accounting, Taxation, &amp; Business Advisory between India, Japan, and the World
            </p>
          </div>
        </div>

        
        <div className="relative flex-1 overflow-hidden min-h-55 sm:min-h-65 md:min-h-0">

         
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
            alt="Modern office workspace"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center center" }}
          />

       
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, #1236a0 0%, #1236a0 8%, transparent 52%)",
              clipPath: "polygon(0 0, 62% 0, 36% 100%, 0 100%)",
            }}
          />

          <div
            className="absolute bottom-0 right-0"
            style={{
              width: "55%",
              height: "55%",
              background: "#1236a0",
              clipPath: "polygon(40% 100%, 100% 40%, 100% 100%)",
            }}
          />

        
          <div
            className="absolute top-0 bottom-0 pointer-events-none hidden md:block"
            style={{
              left: "50%",
              width: "1px",
              backgroundImage:
                "repeating-linear-gradient(to bottom, #7ea8e0 0, #7ea8e0 8px, transparent 8px, transparent 16px)",
              opacity: 0.5,
            }}
          />

       
          <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 flex items-center gap-2 sm:gap-3 z-20">
            <div className="flex -space-x-2 sm:-space-x-3">
              {[11, 12, 13].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/40?img=${i}`}
                  alt="team member"
                  className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
              <div className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-[#f47920] border-2 border-white flex items-center justify-center text-white text-[8px] sm:text-[9px] font-bold">
                MORE
              </div>
            </div>
            <div className="text-white">
              <p className="text-lg sm:text-xl lg:text-2xl font-extrabold leading-none">250 +</p>
              <p className="text-[9px] sm:text-[10px] leading-tight opacity-80">
                Enjoy Working<br />with us
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Navbar
