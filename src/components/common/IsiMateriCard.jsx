import React from "react";
import parse from "html-react-parser";
import { supabase } from "../../services/supabaseClient";
import { FaTrashAlt, FaPencilAlt, FaPlus } from "react-icons/fa";
import { BookOpen, ArrowRight } from "lucide-react";

export default function IsiMateriCard({
  kategoriId,
  namaKategori,
  materiList = [],
  isAdmin,
  onDelete = () => {},
  onEdit = () => {},
  onNavigate = () => {},
  onAdd = () => {},
}) {
  const getThumbnailUrl = (path) => {
    if (!path) return null;
    const { data } = supabase.storage
      .from("thumbnail_isi_materi")
      .getPublicUrl(path);
    return data.publicUrl;
  };

  return (
    <div>

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-10 gap-4">
        {!isAdmin && (
          <div className="space-y-1">
            <span className="bg-emerald-100 text-emerald-950 border-2 border-emerald-500 px-3 py-1 text-xs font-mono font-bold rounded-full inline-block">
              MODUL BELAJAR SAYA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E] tracking-tight leading-tight">
              {kategoriId
                ? namaKategori
                : "Daftar Semua Isi Materi"}
            </h2>
          </div>
        )}

        {isAdmin && (
          <>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E] tracking-tight">
              {kategoriId
                ? `Materi Kategori: ${namaKategori}`
                : "Daftar Semua Isi Materi"}
            </h2>
            <button
              onClick={() => onAdd()}
              className="bg-blue-500 hover:bg-blue-600 text-white font-extrabold py-2.5 px-5 rounded-xl border-2 border-[#1E1E1E] shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-2 text-sm w-full sm:w-auto justify-center"
            >
              <FaPlus className="text-xs" />
              Tambah Materi
            </button>
          </>
        )}
      </div>

      {/* Empty State */}
      {materiList.length === 0 && (
        <div className="bg-[#FAF9F5] border-4 border-dashed border-[#1E1E1E] text-center py-20 rounded-xl max-w-xl mx-auto space-y-3 shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
          <span className="text-5xl block">📭</span>
          <p className="text-stone-600 font-extrabold text-lg">
            Belum ada materi tersedia.
          </p>
          <p className="text-xs text-stone-500 max-w-xs mx-auto">
            Hubungi administrator untuk mengunggah materi pada kategori ini.
          </p>
        </div>
      )}

      {/* ── Desktop Table View ── */}
      {materiList.length > 0 && (
        <div className="hidden md:block border-4 border-[#1E1E1E] rounded-xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(30,30,30,1)]">
          <table className="min-w-full table-auto">
            <thead className="bg-[#1E1E1E] text-white text-xs font-mono font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4 text-left">Thumbnail</th>
                <th className="px-6 py-4 text-left">Judul Materi</th>
                <th className="px-6 py-4 text-left">Kategori</th>
                <th className="px-6 py-4 text-left">Deskripsi</th>
                {isAdmin && <th className="px-6 py-4 text-left">Tanggal</th>}
                {isAdmin && <th className="px-6 py-4 text-left">Aksi</th>}
                {!isAdmin && <th className="px-6 py-4 text-left">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y-4 divide-[#1E1E1E]">
              {materiList.map((materi, index) => {
                const thumbnailUrl = getThumbnailUrl(materi.thumbnail);
                return (
                  <tr
                    key={materi.id}
                    id={materi.id}
                    className={`cursor-pointer transition-colors duration-150 ${
                      index % 2 === 0 ? "bg-white" : "bg-[#FAF9F5]"
                    } hover:bg-amber-50`}
                    onClick={() => onNavigate(materi.id)}
                  >
                    {/* Thumbnail */}
                    <td className="px-6 py-4">
                      {thumbnailUrl ? (
                        <div className="border-2 border-[#1E1E1E] rounded-lg overflow-hidden shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] w-20 h-20">
                          <img
                            src={thumbnailUrl}
                            alt={materi.judul}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-20 h-20 border-2 border-dashed border-stone-300 rounded-lg flex items-center justify-center bg-stone-100">
                          <BookOpen size={20} className="text-stone-400" />
                        </div>
                      )}
                    </td>

                    {/* Judul */}
                    <td className="px-6 py-4 font-black text-[#1E1E1E] text-sm">{materi.judul}</td>

                    {/* Kategori */}
                    <td className="px-6 py-4">
                      <span className="bg-indigo-100 text-indigo-900 border-2 border-[#1E1E1E] text-[10px] font-mono font-black px-2.5 py-1 rounded shadow-[1.5px_1.5px_0px_0px_rgba(30,30,30,1)] inline-block">
                        {materi.kategori_materi?.judul || "—"}
                      </span>
                    </td>

                    {/* Deskripsi */}
                    <td className="px-6 py-4 text-stone-700">
                      <div className="prose max-w-none text-xs line-clamp-4 font-medium">
                        {parse(materi.deskripsi || "Tidak ada deskripsi")}
                      </div>
                    </td>

                    {/* Tanggal (admin only) */}
                    {isAdmin && (
                      <td className="px-6 py-4 text-xs font-mono text-stone-600">
                        {new Date(materi.created_at).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>
                    )}

                    {/* Aksi Admin */}
                    {isAdmin && (
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            className="p-2 rounded-lg border-2 border-[#1E1E1E] bg-amber-300 text-[#1E1E1E] hover:bg-amber-400 shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(30,30,30,1)] transition-all"
                            onClick={(e) => { e.stopPropagation(); onEdit(materi.id); }}
                            aria-label="Edit"
                          >
                            <FaPencilAlt size={12} />
                          </button>
                          <button
                            className="p-2 rounded-lg border-2 border-[#1E1E1E] bg-rose-400 text-white hover:bg-rose-500 shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(30,30,30,1)] transition-all"
                            onClick={(e) => { e.stopPropagation(); onDelete(materi.id); }}
                            aria-label="Hapus"
                          >
                            <FaTrashAlt size={12} />
                          </button>
                        </div>
                      </td>
                    )}

                    {/* Aksi User — tombol lihat */}
                    {!isAdmin && (
                      <td className="px-6 py-4">
                        <button
                          className="flex items-center gap-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-[#1E1E1E] shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(30,30,30,1)] transition-all"
                          onClick={(e) => { e.stopPropagation(); onNavigate(materi.id); }}
                        >
                          Lihat <ArrowRight size={12} />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Mobile Card View ── */}
      {materiList.length > 0 && (
        <div className="md:hidden space-y-4">
          {materiList.map((materi) => {
            const thumbnailUrl = getThumbnailUrl(materi.thumbnail);
            return (
              <div
                key={materi.id}
                onClick={() => onNavigate(materi.id)}
                className="bg-white border-4 border-[#1E1E1E] rounded-xl p-4 space-y-3 shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  {thumbnailUrl ? (
                    <div className="border-2 border-[#1E1E1E] rounded-lg overflow-hidden shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] flex-shrink-0">
                      <img
                        src={thumbnailUrl}
                        alt={materi.judul}
                        className="w-16 h-16 object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 border-2 border-dashed border-stone-300 rounded-lg flex items-center justify-center bg-stone-100 flex-shrink-0">
                      <BookOpen size={18} className="text-stone-400" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-[#1E1E1E] text-sm leading-tight">{materi.judul}</h3>
                    <span className="bg-indigo-100 text-indigo-900 border border-[#1E1E1E] text-[9px] font-mono font-black px-2 py-0.5 rounded mt-1 inline-block shadow-[1px_1px_0px_0px_rgba(30,30,30,1)]">
                      {materi.kategori_materi?.judul || "—"}
                    </span>
                  </div>
                </div>

                <div className="text-stone-700 text-xs font-medium line-clamp-3 border-t-2 border-dashed border-stone-200 pt-2">
                  {parse(materi.deskripsi || "Tidak ada deskripsi")}
                </div>

                {isAdmin ? (
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[10px] font-mono text-stone-500">
                      {new Date(materi.created_at).toLocaleDateString("id-ID")}
                    </span>
                    <div className="flex gap-2">
                      <button
                        className="p-2 rounded-lg border-2 border-[#1E1E1E] bg-amber-300 text-[#1E1E1E] hover:bg-amber-400 shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all"
                        onClick={(e) => { e.stopPropagation(); onEdit(materi.id); }}
                      >
                        <FaPencilAlt size={11} />
                      </button>
                      <button
                        className="p-2 rounded-lg border-2 border-[#1E1E1E] bg-rose-400 text-white hover:bg-rose-500 shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all"
                        onClick={(e) => { e.stopPropagation(); onDelete(materi.id); }}
                      >
                        <FaTrashAlt size={11} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end pt-1">
                    <button
                      className="flex items-center gap-1.5 bg-blue-500 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-[#1E1E1E] shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] transition-all"
                      onClick={(e) => { e.stopPropagation(); onNavigate(materi.id); }}
                    >
                      Lihat Materi <ArrowRight size={12} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
