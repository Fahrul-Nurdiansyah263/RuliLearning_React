import React, { useState } from "react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Box Chat Pop-up */}
      {isOpen && (
        <div className="relative mb-4 w-64 rounded-xl border-4 border-[#1E1E1E] bg-[#FDFBF7] p-5 shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] transition-all duration-200 animate-fadeIn">
          
          {}
          {/* Tombol Close Neo-Brutalist */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#1E1E1E] bg-rose-400 text-[#1E1E1E] hover:bg-rose-500 transition-all shadow-[2.5px_2.5px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0px_0px_rgba(30,30,30,1)] active:translate-x-[2.5px] active:translate-y-[2.5px] active:shadow-none"
            aria-label="Tutup"
          >
            <svg
              className="h-4.5 w-4.5 stroke-[2.5]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Konten Widget */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b-2 border-dashed border-stone-300 pb-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 border border-black animate-pulse" />
              <p className="font-mono text-xs font-black tracking-wider text-[#1E1E1E]">ASISTEN RULI</p>
            </div>
            
            <p className="text-xs sm:text-sm font-bold text-stone-700 leading-relaxed">
              Hi! Butuh asisten visual untuk memahami materi? Yuk, coba RuliAI sekarang.
            </p>

            {/* Link Tombol Aksi */}
            <a
              href="ruli-ai" 
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#1E1E1E] bg-amber-400 px-4 py-2.5 text-xs font-black text-[#1E1E1E] shadow-[3.5px_3.5px_0px_0px_rgba(30,30,30,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2.5px_2.5px_0px_0px_rgba(30,30,30,1)] active:translate-x-[3.5px] active:translate-y-[3.5px] active:shadow-none text-center"
            >
              <span>Coba Sekarang!</span>
              <svg 
                className="h-3.5 w-3.5 stroke-[3]" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      )}

      {}
      {/* Tombol Utama (Floating Action Button) Tanpa Emoji AI */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-xl border-4 border-[#1E1E1E] bg-blue-500 text-white shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
        aria-label="Hubungi Asisten Ruli"
      >
        {/* Ikon Vektor Percakapan Minimalis yang Tajam */}
        <svg 
          className="h-6 w-6 stroke-[2.5]" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
          />
        </svg>
      </button>
      
    </div>
  );
}