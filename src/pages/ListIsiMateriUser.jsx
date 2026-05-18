import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import IsiMateriCard from "../components/common/IsiMateriCard";
import SkeletonIsiMateri from "../components/common/SkeletonIsiMateri";
import { MdOutlineArrowBack } from "react-icons/md";

export default function ListIsiMateriUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [materiList, setMateriList] = useState([]);
  const [namaKategori, setNamaKategori] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMateri = async () => {
      const { data, error } = await supabase
        .from("isi_materi")
        .select("*, kategori_materi(judul)")
        .eq("kategori_id", id);

      if (error) console.error(error);
      else {
        setMateriList(data);
        if (data.length > 0) {
          setNamaKategori(data[0].kategori_materi.judul);
        }
      }
      setIsLoading(false);
    };

    fetchMateri();
  }, [id]);

  if (isLoading) {
    return <SkeletonIsiMateri />;
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E1E1E] font-sans antialiased selection:bg-yellow-300 selection:text-[#1E1E1E]">

      {/* Neo-Brutalist Top Navigation */}
      <nav className="sticky top-0 z-40 bg-[#FAF9F5] border-b-4 border-[#1E1E1E] px-4 py-3.5">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Tactile Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center rounded-lg border-2 border-[#1E1E1E] bg-amber-400 h-10 w-10 text-[#1E1E1E] shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
              aria-label="Kembali"
            >
              <MdOutlineArrowBack className="text-xl" />
            </button>

            <div>
              <h1 className="font-black text-lg sm:text-xl tracking-tight leading-none">
                {namaKategori || "Daftar Materi"}
              </h1>
              <p className="text-[10px] sm:text-xs font-mono text-stone-500 font-semibold mt-0.5">
                MODUL BELAJAR
              </p>
            </div>
          </div>

          {/* Badge jumlah materi */}
          <div className="hidden sm:block">
            <span className="bg-emerald-100 text-emerald-950 border-2 border-[#1E1E1E] px-3 py-1 text-xs font-mono font-black rounded shadow-[2px_2px_0px_0px_rgba(30,30,30,1)]">
              {materiList.length} Materi
            </span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-10">
        <IsiMateriCard
          kategoriId={id}
          namaKategori={namaKategori}
          materiList={materiList}
          isAdmin={false}
          onNavigate={(id) => navigate(`/detail-isi-materi/${id}`)}
        />
      </main>
    </div>
  );
}
