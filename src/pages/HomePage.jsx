import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { supabase } from "../services/supabaseClient";
import ChatWidget from "../components/common/ChatWidget";

import HomeNavbar from "../components/HomePage/HomeNavbar";
import HeroSection from "../components/HomePage/HeroSection";
import AboutSection from "../components/HomePage/AboutSection";
import FeaturesSection from "../components/HomePage/FeaturesSection";
import MateriSection from "../components/HomePage/MateriSection";
import FAQSection from "../components/HomePage/FAQSection";
import HomeFooter from "../components/HomePage/HomeFooter";

export default function HomePage() {
  const navigate = useNavigate();
  const [kategoriList, setKategoriList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    ambilSemuaKategori();
  }, []);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    AOS.refresh();
  }, []);

  async function ambilSemuaKategori() {
    setIsLoading(true);
    setError(null);
    try {
      const fetchPromise = supabase
        .from("kategori_materi")
        .select("*")
        .order("created_at", { ascending: false });

      const timeOutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Simulated fetch error")), 5000)
      );

      const { data, error: fetchError } = await Promise.race([fetchPromise, timeOutPromise]);

      if (fetchError) throw fetchError;

      const dataWithPublicUrl = data.map((kategori) => {
        const {
          data: { publicUrl },
        } = supabase.storage
          .from("thumbnail_kategori_materi")
          .getPublicUrl(kategori.thumbnail);
        return { ...kategori, publicUrl };
      });

      setKategoriList(dataWithPublicUrl);
    } catch (err) {
      setError("Gagal mengambil data materi terbaru dari server.");
      console.error("Error fetching categories:", err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E1E1E] font-sans selection:bg-yellow-300 selection:text-[#1E1E1E] antialiased">
      <HomeNavbar />

      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <MateriSection
          isLoading={isLoading}
          error={error}
          kategoriList={kategoriList}
          onRetry={ambilSemuaKategori}
          onNavigate={(id) => navigate(`list-isi-materi-user/${id}`)}
        />
        <FAQSection />
      </main>

      <ChatWidget />
      <HomeFooter />
    </div>
  );
}
