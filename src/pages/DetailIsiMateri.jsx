import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import parse from "html-react-parser";
import SkeletonDetailMateri from "../components/common/SkeletonDetailMateri";
import { MdOutlineArrowBack } from "react-icons/md";
import { BookOpen, ScanLine, AlertTriangle, Eye, EyeOff } from "lucide-react";

export default function DetailIsiMateri() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [materi, setMateri] = useState(null);
  const [error, setError] = useState(null);

  // Mode Baca — tersimpan di localStorage agar konsisten antar halaman
  const [readingMode, setReadingMode] = useState(() => {
    return localStorage.getItem("ruliReadingMode") === "true";
  });

  const toggleReadingMode = () => {
    setReadingMode((prev) => {
      const next = !prev;
      localStorage.setItem("ruliReadingMode", String(next));
      return next;
    });
  };

  useEffect(() => {
    const ambilDetailMateri = async () => {
      setLoading(true);
      try {
        const { data, error: fetchError } = await supabase
          .from("isi_materi")
          .select(
            `
            id, judul, deskripsi, gambar, thumbnail, created_at, 
            kategori_materi(judul)
          `
          )
          .eq("id", id)
          .single();

        if (fetchError) throw fetchError;

        if (data) {
          if (data.thumbnail) {
            const { data: thumb } = supabase.storage
              .from("thumbnail_isi_materi")
              .getPublicUrl(data.thumbnail);
            data.thumbnailUrl = thumb.publicUrl;
          }

          if (data.gambar) {
            const { data: img } = supabase.storage
              .from("gambar_isi_materi")
              .getPublicUrl(data.gambar);
            data.gambarUrl = img.publicUrl;
          }

          setMateri(data);
        } else {
          setError("Materi tidak ditemukan");
        }
      } catch (err) {
        setError("Gagal mengambil detail materi");
        console.error("Error fetching materi:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) ambilDetailMateri();
  }, [id]);

  if (loading) {
    return <SkeletonDetailMateri />;
  }

  // ── Error State ──
  if (error) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-8">
        <div className="bg-rose-50 border-4 border-[#1E1E1E] p-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] text-center space-y-4 max-w-sm">
          <AlertTriangle size={40} className="text-rose-600 mx-auto" />
          <h3 className="font-black text-xl text-[#1E1E1E]">Terjadi Kesalahan</h3>
          <p className="text-stone-600 text-sm font-semibold">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#1E1E1E] text-white font-bold px-4 py-2 rounded-lg border-2 border-[#1E1E1E] shadow-[3px_3px_0px_0px_rgba(245,158,11,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(245,158,11,1)] transition-all text-sm"
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  // ── Not Found State ──
  if (!materi) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-8">
        <div className="bg-[#FAF9F5] border-4 border-dashed border-[#1E1E1E] p-10 rounded-2xl text-center space-y-3 max-w-sm shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
          <span className="text-5xl block">🔍</span>
          <h3 className="font-black text-xl text-[#1E1E1E]">Materi Tidak Ditemukan</h3>
          <p className="text-stone-500 text-sm font-medium">Konten yang kamu cari tidak tersedia.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-amber-400 text-[#1E1E1E] font-bold px-4 py-2 rounded-lg border-2 border-[#1E1E1E] shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all text-sm"
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  // ── Kelas kondisional berdasarkan mode baca ──
  const pageClass = readingMode
    ? "min-h-screen bg-[#F5F0E8] text-[#2C2416] font-serif antialiased transition-colors duration-300"
    : "min-h-screen bg-[#FDFBF7] text-[#1E1E1E] font-sans antialiased transition-colors duration-300";

  const contentWidthClass = readingMode
    ? "max-w-2xl mx-auto"
    : "max-w-4xl mx-auto";

  const proseClass = readingMode
    ? "prose prose-stone prose-lg max-w-none text-[#2C2416] text-justify leading-[1.9] tracking-wide"
    : "prose prose-stone prose-sm sm:prose-base max-w-none text-stone-700 text-justify leading-relaxed";

  return (
    <div className={pageClass}>

      {/* ── Sticky Navbar ── */}
      <nav className={`sticky top-0 z-40 border-b-4 border-[#1E1E1E] px-4 py-3.5 transition-colors duration-300 ${readingMode ? "bg-[#EDE7D9]" : "bg-[#FAF9F5]"}`}>
        <div className="container mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Tombol Kembali */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center rounded-lg border-2 border-[#1E1E1E] bg-amber-400 h-10 w-10 text-[#1E1E1E] shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex-shrink-0"
              aria-label="Kembali"
            >
              <MdOutlineArrowBack className="text-xl" />
            </button>

            <div className="min-w-0">
              <h1 className="font-black text-sm sm:text-base tracking-tight leading-none truncate max-w-[180px] sm:max-w-none">
                {materi.judul}
              </h1>
              <p className="text-[10px] font-mono text-stone-500 font-semibold mt-0.5 truncate">
                {materi.kategori_materi?.judul || "Tanpa Kategori"}
              </p>
            </div>
          </div>

          {/* Tombol Toggle Mode Baca */}
          <button
            onClick={toggleReadingMode}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 border-[#1E1E1E] text-xs font-black shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex-shrink-0 ${
              readingMode
                ? "bg-amber-300 text-[#1E1E1E]"
                : "bg-white text-[#1E1E1E]"
            }`}
            aria-label="Toggle Mode Baca"
            title={readingMode ? "Matikan Mode Baca" : "Aktifkan Mode Baca"}
          >
            {readingMode ? (
              <>
                <EyeOff size={14} className="flex-shrink-0" />
                <span className="hidden sm:inline">Mode Baca: ON</span>
              </>
            ) : (
              <>
                <Eye size={14} className="flex-shrink-0" />
                <span className="hidden sm:inline">Mode Baca</span>
              </>
            )}
          </button>
        </div>
      </nav>

      {/* ── Banner Mode Baca ── */}
      {readingMode && (
        <div className="bg-amber-100 border-b-4 border-[#1E1E1E] px-4 py-2.5 flex items-center justify-center gap-2">
          <BookOpen size={14} className="text-amber-700 flex-shrink-0" />
          <p className="text-[10px] sm:text-xs font-mono font-black text-amber-800 uppercase tracking-widest">
            Mode Baca Aktif — Font diperbesar untuk kenyamanan membaca
          </p>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className={`px-4 sm:px-6 py-10 ${contentWidthClass}`}>

        {/* Judul & Badge */}
        <div className="mb-8 space-y-3">
          <span className="bg-indigo-100 text-indigo-900 border-2 border-[#1E1E1E] px-3 py-1 text-xs font-mono font-black rounded shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] inline-block">
            {materi.kategori_materi?.judul || "Tanpa Kategori"}
          </span>
          <h2 className={`font-black leading-tight ${readingMode ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"} text-[#1E1E1E]`}>
            {materi.judul}
          </h2>
          <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">
            {new Date(materi.created_at).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Thumbnail */}
        {materi.thumbnailUrl && (
          <div className="mb-10 border-4 border-[#1E1E1E] rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(30,30,30,1)]">
            <img
              src={materi.thumbnailUrl}
              alt={`Thumbnail ${materi.judul}`}
              className="w-full object-cover max-h-72 sm:max-h-96"
            />
          </div>
        )}

        {/* Deskripsi / Konten */}
        <div className={`mb-10 ${readingMode ? "bg-[#FFFDF5] border-4 border-[#1E1E1E] rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(30,30,30,1)]" : ""}`}>
          {readingMode && (
            <div className="flex items-center gap-2 border-b-2 border-dashed border-stone-300 pb-3 mb-5">
              <BookOpen size={16} className="text-amber-600" />
              <span className="text-xs font-mono font-black text-stone-500 uppercase tracking-widest">Isi Materi</span>
            </div>
          )}
          <div className={proseClass}>
            {parse(materi.deskripsi || "Tidak ada deskripsi")}
          </div>
        </div>

        {/* Gambar QR / 3D Section */}
        {materi.gambarUrl && (
          <div className={`border-4 border-[#1E1E1E] rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] ${readingMode ? "bg-[#FFFDF5]" : "bg-white"}`}>
            {/* Header strip */}
            <div className="bg-[#1E1E1E] px-5 py-3 flex items-center gap-2">
              <ScanLine size={16} className="text-amber-400" />
              <span className="text-xs font-mono font-black text-white uppercase tracking-widest">
                Lihat dalam Tampilan 3D
              </span>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col items-center gap-5 text-center">
              <div className="border-4 border-[#1E1E1E] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
                <img
                  src={materi.gambarUrl}
                  alt={`Kode QR ${materi.judul}`}
                  className="w-auto max-h-72 object-contain"
                />
              </div>
              <div className="space-y-1 max-w-sm">
                <p className="font-black text-sm text-[#1E1E1E]">
                  Pindai QR untuk eksplorasi 3D
                </p>
                <p className="text-xs font-semibold text-stone-500 leading-relaxed">
                  Arahkan kamera handphone ke kode QR di atas untuk melihat{" "}
                  <span className="font-black text-[#1E1E1E]">{materi.judul}</span>{" "}
                  dalam tampilan spasial 3D interaktif.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer padding */}
        <div className="h-12" />
      </main>
    </div>
  );
}
