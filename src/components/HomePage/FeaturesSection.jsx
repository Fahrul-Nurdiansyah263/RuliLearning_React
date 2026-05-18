import React from "react";
import { GraduationCap, Bot, Clock, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: <GraduationCap size={32} className="stroke-[2.5px]" />,
    iconBg: "bg-rose-100",
    iconText: "text-rose-700",
    title: "Instruktur Ahli",
    desc: "Belajar terarah langsung dari para profesional industri yang memiliki rekam jejak nyata di bidangnya.",
    delay: "100",
  },
  {
    icon: <Bot size={32} className="stroke-[2.5px]" />,
    iconBg: "bg-indigo-100",
    iconText: "text-indigo-700",
    title: "Asisten AI Chatbot",
    desc: "Dapatkan umpan balik instan, penjelasan sintaksis, dan bantuan pemecahan eror kapan saja saat belajar.",
    delay: "200",
  },
  {
    icon: <Clock size={32} className="stroke-[2.5px]" />,
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-700",
    title: "Akses Fleksibel",
    desc: "Selesaikan kurikulum terstruktur kapan saja, sesuaikan dengan ritme harian dan jadwal kesibukan Anda.",
    delay: "300",
  },
  {
    icon: <Sparkles size={32} className="stroke-[2.5px]" />,
    iconBg: "bg-amber-100",
    iconText: "text-amber-700",
    title: "Pembelajaran Interaktif",
    desc: "Visualisasikan konsep alur data rumit menjadi representasi taktil yang menyenangkan dan mudah diingat.",
    delay: "400",
  },
];

export default function FeaturesSection() {
  return (
    <section
      className="bg-[#FDFBF7] py-20 border-b-4 border-[#1E1E1E]"
      data-aos="fade-up"
    >
      <div className="container mx-auto px-6">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="bg-blue-100 text-blue-950 border-2 border-blue-500 px-3 py-1 text-xs font-mono font-bold rounded-full">
            SISTEM METODE KAMI
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1E1E1E]">
            Mengapa Memilih RuliLearning
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border-4 border-[#1E1E1E] p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all flex flex-col items-center text-center"
              data-aos="fade-up"
              data-aos-delay={feature.delay}
            >
              <div
                className={`w-16 h-16 rounded-xl ${feature.iconBg} border-2 border-[#1E1E1E] flex items-center justify-center ${feature.iconText} shadow-[2.5px_2.5px_0px_0px_rgba(30,30,30,1)] mb-6`}
              >
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-extrabold text-[#1E1E1E]">{feature.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed font-semibold">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
