import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const FAQ_DATA = [
  {
    question: "Apakah saya membutuhkan kacamata VR (Virtual Reality) untuk belajar?",
    answer:
      "Tidak perlu. Semua model 3D di RuliLearning dirancang agar responsif dan bisa langsung diinteraksikan dengan mudah di berbagai device",
  },
  {
    question: "Apakah materi yang diajarkan disesuaikan dengan kurikulum sekolah?",
    answer:
      "Ya, topik-topik utama kami dirancang untuk mempermudah pemahaman konsep dasar akademik yang sering diujikan di sekolah.",
  },
  {
    question: "Bisakah saya mengakses RuliLearning melalui handphone?",
    answer:
      "Tentu saja! Platform kami dioptimalkan sepenuhnya untuk tampilan mobile sehingga Anda tetap bisa memutar dan mengeksplorasi objek 3D secara lancar di mana saja.",
  },
  {
    question: "Apakah RuliLearning gratis?",
    answer:
      "Ya, RuliLearning gratis. Anda bisa mengakses semua fitur tanpa biaya.",
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="bg-white border-4 border-[#1E1E1E] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] transition-all">
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-center justify-between gap-4 font-black text-sm sm:text-base text-[#1E1E1E] hover:bg-amber-50/50 transition-colors"
      >
        <span className="flex items-center gap-2.5">
          <HelpCircle size={18} className="text-blue-500 flex-shrink-0" />
          {faq.question}
        </span>
        <ChevronDown
          size={20}
          className={`transform transition-transform duration-200 flex-shrink-0 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-1 border-t-2 border-[#1E1E1E] bg-[#FCFAF5] text-stone-600 text-xs sm:text-sm font-semibold leading-relaxed">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FFFDFC] py-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="bg-indigo-100 text-indigo-950 border-2 border-indigo-500 px-3 py-1 text-xs font-mono font-bold rounded-full">
            TANYA JAWAB
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1E1E1E]">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-stone-500 text-sm font-semibold">
            Semua jawaban yang perlu Anda ketahui tentang petualangan spasial 3D kami.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQ_DATA.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openFaqIndex === index}
              onToggle={() => toggleFaq(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
