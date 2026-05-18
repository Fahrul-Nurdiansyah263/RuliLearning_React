import React from "react";

export default function HomeNavbar() {
  return (
    <nav className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b-4 border-[#1E1E1E] px-4 sm:px-8 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 text-white font-black px-3.5 py-1.5 text-xl border-2 border-[#1E1E1E] shadow-[2.5px_2.5px_0px_0px_rgba(30,30,30,1)] rotate-[-1.5deg]">
            RL
          </div>
          <p className="text-xl font-extrabold tracking-tight text-[#1E1E1E]">
            Ruli<span className="underline decoration-blue-500 decoration-3">Learning</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#materi"
            className="bg-[#1E1E1E] hover:bg-stone-850 text-white text-xs sm:text-sm font-bold px-4 py-2 border-2 border-[#1E1E1E] rounded shadow-[3px_3px_0px_0px_rgba(245,158,11,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(245,158,11,1)] transition-all flex items-center gap-1.5"
          >
            Cek Materi ↓
          </a>
        </div>
      </div>
    </nav>
  );
}
