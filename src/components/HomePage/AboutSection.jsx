import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#FFFDFC] py-20 border-b-4 border-[#1E1E1E]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="bg-[#E0E7FF] text-[#1E1B4B] border-2 border-indigo-500 px-3 py-1 text-xs font-mono font-bold rounded-full inline-block">
              REVOLUSI BELAJAR VISUAL
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#1E1E1E] leading-tight">
              Belajar Lewat Objek 3D, <br />
              <span className="underline decoration-indigo-500 decoration-3">
                Bukan Hanya Membaca Teks.
              </span>
            </h2>
            <p className="text-stone-700 text-base md:text-lg leading-relaxed font-semibold">
              Kami percaya buku teks datar dan ilustrasi diam 2D tidak cukup untuk menjelaskan dunia yang luas. Di RuliLearning, seluruh materi pelajaran digabungkan langsung dengan objek visual 3D yang dinamis.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed font-medium">
              Belajar kini menjadi sebuah interaksi nyata. Anda dapat mengamati mekanisme kerja model 3D secara presisi lewat ingatan visual dan spasial Anda.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 bg-white border-2 border-[#1E1E1E] px-4 py-2.5 rounded-lg shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] text-xs font-extrabold">
                <span className="text-lg">🧊</span>
                <span>Eksplorasi Spasial 3D</span>
              </div>
              <div className="flex items-center gap-2 bg-white border-2 border-[#1E1E1E] px-4 py-2.5 rounded-lg shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] text-xs font-extrabold">
                <span className="text-lg">🖐️</span>
                <span>Eksplorasi Interaksi Taktil</span>
              </div>
            </div>
          </div>

          {/* Right Card Column (3D Wireframe Box) */}
          <div className="lg:col-span-5">
            <div className="bg-amber-100 border-4 border-[#1E1E1E] p-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#1E1E1E] text-white text-[10px] font-mono px-3 py-1 font-bold rounded-bl-lg">
                PREVIEW INTERAKTIF
              </div>

              {/* Decorative 3D Cube Wireframe */}
              <div className="h-56 bg-white border-4 border-[#1E1E1E] rounded-xl flex items-center justify-center relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
                <div
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(#1E1E1E 2px, transparent 2px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <svg
                  className="w-36 h-36 text-indigo-600 animate-[spin_12s_linear_infinite]"
                  viewBox="0 0 100 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" strokeLinejoin="round" />
                  <line x1="50" y1="15" x2="50" y2="55" />
                  <line x1="15" y1="35" x2="50" y2="55" />
                  <line x1="85" y1="35" x2="50" y2="55" />
                  <line x1="50" y1="95" x2="50" y2="55" />
                  <polygon points="50,30 70,42 70,68 50,80 30,68 30,42" strokeDasharray="3,3" />
                </svg>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-[#1E1E1E]">Interaksi Spasial Jauh Lebih Menyenangkan</h3>
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-semibold">
                  Dengan melihat bentuk tiga dimensi asli, Anda tidak perlu lagi membayangkan struktur anatomi atau orbit planet secara buta di dalam pikiran.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
