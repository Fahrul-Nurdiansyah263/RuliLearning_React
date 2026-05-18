import React from "react";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative py-20 md:py-32 border-b-4 border-[#1E1E1E] bg-[#FFFDFC]"
      data-aos="fade-down"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#1E1E1E 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container mx-auto flex flex-col items-center px-4 text-center sm:px-6 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-yellow-100 border-2 border-[#1E1E1E] text-[#1E1E1E] px-3.5 py-1 text-xs font-mono font-bold rounded shadow-[2.5px_2.5px_0px_0px_rgba(30,30,30,1)] mb-8">
          ✨ PLATFORM BELAJAR INTERAKTIF
        </div>

        <h1 className="text-4xl font-black leading-tight tracking-tight md:text-7xl mb-6 max-w-4xl text-[#1E1E1E]">
          Belajar Lebih Cerdas, <br className="hidden md:inline" />
          <span className="underline decoration-yellow-400 decoration-wavy decoration-3 md:decoration-4">
            Bukan Lebih Keras.
          </span>
        </h1>

        <p className="max-w-xl text-lg md:text-xl font-semibold text-stone-600 mb-10 leading-relaxed">
          Ubah baris kode dan konsep abstrak yang membingungkan menjadi pemahaman visual yang taktil, logis, dan nyata.
        </p>

        <a
          href="#materi"
          className=" bg-blue-500 hover:bg-blue-600 text-white font-extrabold px-8 py-4 border-2 border-[#1E1E1E] rounded-lg shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all text-center text-sm md:text-base flex items-center gap-2"
        >
          <span>Mulai belajar sekarang</span>
          <ArrowRight size={18} className="stroke-[2.5px]" />
        </a>
      </div>
    </section>
  );
}
