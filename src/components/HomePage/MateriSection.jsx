import React from "react";
import { AlertTriangle } from "lucide-react";
import SkeletonCard from "../common/SkeletonCard";
import KategoriCard from "../common/KategoriCard";

export default function MateriSection({ isLoading, error, kategoriList, onRetry, onNavigate }) {
  return (
    <section id="materi" className="bg-[#FFFDFC] py-20">
      <div className="container mx-auto px-6">

        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="bg-emerald-100 text-emerald-950 border-2 border-emerald-500 px-3 py-1 text-xs font-mono font-bold rounded-full">
            MODUL BELAJAR SAYA
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1E1E1E]">
            Materi Pembelajaran
          </h2>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-md mx-auto my-8 bg-red-50 text-red-900 border-4 border-[#1E1E1E] p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] text-center space-y-4">
            <AlertTriangle size={40} className="text-red-600 mx-auto" />
            <h4 className="font-extrabold text-lg">Gagal Memuat Data</h4>
            <p className="text-xs font-medium text-red-700">{error}</p>
            <button
              onClick={onRetry}
              className="bg-white border-2 border-[#1E1E1E] font-bold px-4 py-2 hover:bg-stone-50 transition-colors text-xs rounded shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] inline-flex items-center gap-1.5"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : (
          <>
            {!error && (
              kategoriList.length > 0 ? (
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {kategoriList.map((kategori) => (
                    <KategoriCard
                      key={kategori.id}
                      kategori={kategori}
                      onNavigate={() => onNavigate(kategori.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-[#FAF9F5] border-4 border-dashed border-[#1E1E1E] text-center py-20 rounded-xl max-w-xl mx-auto space-y-3 shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
                  <span className="text-5xl block">📭</span>
                  <p className="text-stone-600 font-extrabold text-lg">
                    Belum ada kategori yang ditambahkan.
                  </p>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Sila hubungi administrator untuk mengunggah topik materi pertama lewat panel kelola!
                  </p>
                </div>
              )
            )}
          </>
        )}

      </div>
    </section>
  );
}
