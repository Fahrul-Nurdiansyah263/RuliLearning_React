import React from "react";

export default function HomeFooter() {
  return (
    <footer className="bg-[#1E1E1E] text-stone-300 border-t-4 border-[#1E1E1E] py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b-2 border-stone-800 pb-10">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 text-white font-black px-2.5 py-1 text-sm border-2 border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
              RL
            </div>
            <p className="text-lg font-extrabold tracking-widest text-white">RULI LEARNING</p>
          </div>

          <p className="text-xs text-center lg:text-left font-mono text-stone-500">
            Belajar Lebih, Cerdas Bukan lebih keras.
          </p>
        </div>

        <div className="mt-8 text-center text-xs text-stone-500 font-mono">
          <p>&copy; 2026 RuliLearning. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
