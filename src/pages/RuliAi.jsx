import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import MarkdownIt from "markdown-it";
import { generativeContentStream } from "../services/geminiServices";
import { MdOutlineArrowBack, MdAddPhotoAlternate } from "react-icons/md";
import { FaArrowUp } from "react-icons/fa";
import { ImCross } from "react-icons/im";

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
});

// Key untuk menyimpan timestamp saat token habis
const RATE_LIMIT_KEY = "ruliAi_rateLimitUntil";

/**
 * Menghitung waktu tunggu dalam format jam:menit:detik
 * dari sekarang sampai tengah malam
 */
function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function RuliAi() {
  const [prompt, setPrompt] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  // State rate limit
  const [isRateLimited, setIsRateLimited] = useState(() => {
    const blockedUntil = localStorage.getItem(RATE_LIMIT_KEY);
    if (!blockedUntil) return false;
    return Date.now() < Number(blockedUntil);
  });
  const [countdown, setCountdown] = useState(getTimeUntilMidnight);

  // Auto scroll to latest message when stream updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Countdown timer — update setiap detik selama masih rate limited
  useEffect(() => {
    if (!isRateLimited) return;
    const timer = setInterval(() => {
      const blockedUntil = Number(localStorage.getItem(RATE_LIMIT_KEY));
      if (Date.now() >= blockedUntil) {
        // Blokir sudah lewat (setelah tengah malam)
        localStorage.removeItem(RATE_LIMIT_KEY);
        setIsRateLimited(false);
        clearInterval(timer);
      } else {
        setCountdown(getTimeUntilMidnight());
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isRateLimited]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!prompt && !imageFile) return;

    const userMessage = {
      sender: "user",
      text: prompt,
      img: imagePreview || null,
    };

    setMessages((prev) => [...prev, userMessage, { sender: "bot", text: "" }]);
    setPrompt("");
    setImageFile(null);
    setImagePreview("");

    setIsLoading(true);
    try {
      const result = await generativeContentStream(prompt, imageFile);
      let buffer = [];

      for await (const response of result.stream) {
        buffer.push(response.text());
        setMessages((prev) => {
          const newText = md.render(buffer.join(""));
          const lastMessage = prev[prev.length - 1];
          return [
            ...prev.slice(0, -1),
            { ...lastMessage, text: newText },
          ];
        });
      }
    } catch (e) {
      // Deteksi error 429 (Resource Exhausted / Token Habis)
      const isQuotaError =
        e.message?.includes("429") ||
        e.message?.toLowerCase().includes("quota") ||
        e.message?.toLowerCase().includes("resource has been exhausted") ||
        e.status === 429;

      if (isQuotaError) {
        // Simpan waktu blokir sampai tengah malam hari ini
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        localStorage.setItem(RATE_LIMIT_KEY, String(midnight.getTime()));
        setIsRateLimited(true);
        setCountdown(getTimeUntilMidnight());
        // Hapus pesan bot kosong yang sudah ditambahkan
        setMessages((prev) => prev.slice(0, -1));
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: `<p style="color:#E11D48; font-weight:800;">Error: ${e.message}</p>`,
          },
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#FDFBF7] text-[#1E1E1E] font-sans antialiased">
      
      {/* Neo-Brutalist Top Navigation */}
      <nav className="sticky top-0 z-40 bg-[#FAF9F5] border-b-4 border-[#1E1E1E] px-4 py-3.5">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Tactile Back Button */}
            <Link
              to="/"
              className="flex items-center justify-center rounded-lg border-2 border-[#1E1E1E] bg-amber-400 h-10 w-10 text-[#1E1E1E] shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(30,30,30,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
              aria-label="Kembali ke Beranda"
            >
              <MdOutlineArrowBack className="text-xl stroke-[1.5]" />
            </Link>
            
            <div>
              <h1 className="font-black text-lg sm:text-xl tracking-tight leading-none">RULI AI</h1>
              <p className="text-[10px] sm:text-xs font-mono text-stone-500 font-semibold mt-1 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500 border border-black animate-pulse"></span>
                ONLINE & SIAP MEMBANTU
              </p>
            </div>
          </div>

          <div className="hidden sm:block">
            <span className="bg-[#E0E7FF] text-[#1E1B4B] border-2 border-[#1E1E1E] px-3 py-1 text-xs font-mono font-black rounded shadow-[2px_2px_0px_0px_rgba(30,30,30,1)]">
              Model: Gemini Pro Spasial
            </span>
          </div>
        </div>
      </nav>

      {}
      {/* Scrollable Chat Canvas */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FDFBF7] relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1E1E1E 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="w-full max-w-3xl mx-auto flex flex-col space-y-6 relative z-10 pb-12">

          {/* Banner Rate Limit — muncul jika token habis */}
          {isRateLimited && (
            <div className="bg-rose-50 border-4 border-[#1E1E1E] p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] text-center space-y-4 my-6 mx-auto max-w-lg">
              <span className="text-5xl block">⏳</span>
              <h3 className="text-xl font-black text-[#1E1E1E]">Token Harian Habis!</h3>
              <p className="text-stone-600 text-sm font-semibold leading-relaxed">
                Kamu sudah mencapai batas penggunaan AI hari ini.
                <br />Coba lagi besok ya, gratis lagi!
              </p>
              <div className="inline-flex items-center gap-2 bg-white border-2 border-[#1E1E1E] px-5 py-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(30,30,30,1)]">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500 border border-black animate-pulse" />
                <p className="font-mono text-lg font-black text-rose-600 tracking-widest">{countdown}</p>
              </div>
              <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">Reset otomatis saat tengah malam</p>
            </div>
          )}
          
          {messages.length === 0 && !isRateLimited && (
            <div className="bg-white border-4 border-[#1E1E1E] p-8 rounded-2xl shadow-[6px_6px_0px_0px_rgba(30,30,30,1)] text-center my-8 space-y-4 max-w-lg mx-auto">
              <span className="text-4xl block">✨</span>
              <h3 className="text-xl font-black">Selamat Datang di Ruli AI!</h3>
              <p className="text-stone-600 text-sm font-semibold leading-relaxed">
                Butuh bantuan memahami materi? Tanyakan langsung atau unggah fotonya di sini!
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            (msg.text || msg.img) && (
              <div
                key={idx}
                className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`w-full max-w-[85%] md:max-w-[75%] border-4 border-[#1E1E1E] p-4 sm:p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] ${
                    msg.sender === "user"
                      ? "bg-blue-100 text-[#1E1E1E] self-end rounded-tr-none"
                      : "bg-white text-[#1E1E1E] self-start rounded-tl-none"
                  }`}
                >
                  {/* Speaker Label */}
                  <div className="flex items-center gap-1.5 border-b-2 border-dashed border-stone-300 pb-2 mb-3">
                    <span className={`h-2.5 w-2.5 rounded-full border border-black ${msg.sender === "user" ? "bg-blue-500" : "bg-green-500"}`} />
                    <p className="font-mono text-[10px] font-black tracking-wider uppercase">
                      {msg.sender === "user" ? "Anda" : "Asisten Ruli"}
                    </p>
                  </div>

                  {msg.img && (
                    <div className="border-2 border-[#1E1E1E] rounded-lg overflow-hidden mb-3 bg-stone-100 max-w-sm shadow-[2px_2px_0px_0px_rgba(30,30,30,1)]">
                      <img
                        src={msg.img}
                        alt="unggahan pengguna"
                        className="w-full h-auto object-contain max-h-56"
                      />
                    </div>
                  )}

                  <div 
                    className="prose prose-sm max-w-none text-xs sm:text-sm font-semibold leading-relaxed break-words text-stone-850"
                    dangerouslySetInnerHTML={{ __html: msg.text }} 
                  />
                </div>
              </div>
            )
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-amber-100 border-2 border-[#1E1E1E] p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] text-xs font-mono font-black flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 border border-black animate-ping"></span>
                <span>SEDANG BERPIKIR... JANGAN GANGGU</span>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>
      </main>

      {}
      {/* Tactile Bottom Chat Input Console */}
      <div className={`w-full py-4 bg-[#FAF9F5] border-t-4 border-[#1E1E1E] relative z-20 px-4 ${isRateLimited ? "opacity-50 pointer-events-none select-none" : ""}`}>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-3xl mx-auto relative"
        >
          {/* Floating Image Preview inside Context Input */}
          {imagePreview && (
            <div className="absolute bottom-full left-0 mb-4 bg-white p-3 rounded-xl border-4 border-[#1E1E1E] shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] animate-fadeIn flex flex-col gap-2">
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="pratinjau gambar"
                  className="max-w-[140px] h-auto rounded border border-black"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    setImagePreview("");
                  }}
                  className="absolute -top-2.5 -right-2.5 bg-rose-400 text-black border-2 border-[#1E1E1E] rounded-lg h-7 w-7 flex items-center justify-center hover:bg-rose-500 transition shadow-[1.5px_1.5px_0px_0px_rgba(30,30,30,1)]"
                  aria-label="Batalkan gambar"
                >
                  <ImCross className="text-[10px]" />
                </button>
              </div>
              <span className="text-[9px] font-mono font-bold text-stone-500 uppercase text-center">Gambar Siap Dikirim</span>
            </div>
          )}

          {/* Main Action Bar */}
          <div className="flex items-center gap-3">
            
            {/* Input Wrapper Block */}
            <div className="flex-1 bg-white border-4 border-[#1E1E1E] rounded-xl flex items-center shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] overflow-hidden">
              <input
                type="text"
                className="w-full p-3 sm:p-4 bg-transparent text-[#1E1E1E] font-bold text-xs sm:text-sm placeholder-stone-500 focus:outline-none"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={isRateLimited ? "Token habis. Coba lagi besok!" : "Tanyakan apa aja brayyy .."}
                disabled={isLoading || isRateLimited}
              />
            </div>

            {/* Tactile Image Attachment Button */}
            <label 
              htmlFor="file-upload" 
              className={`flex items-center justify-center rounded-xl border-4 border-[#1E1E1E] bg-amber-400 h-11 sm:h-13 w-11 sm:w-13 text-[#1E1E1E] shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
              title="Unggah Gambar"
            >
              <MdAddPhotoAlternate className="text-xl sm:text-2xl" />
            </label>
            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange} 
              disabled={isLoading} 
            />

            {/* Tactile Submit Button */}
            <button
              type="submit"
              className={`flex items-center justify-center rounded-xl border-4 border-[#1E1E1E] bg-blue-500 h-11 sm:h-13 w-11 sm:w-13 text-white shadow-[4px_4px_0px_0px_rgba(30,30,30,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(30,30,30,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
              disabled={isLoading}
              aria-label="Kirim Pesan"
            >
              <FaArrowUp className="text-base sm:text-lg" />
            </button>

          </div>
        </form>

        {/* Humorous and Grounded Footer Note */}
        <p className="text-stone-500 text-[10px] sm:text-xs font-mono font-bold text-center px-4 pt-3 uppercase tracking-wider">
          Semua hal bisa membuat kesalahan. Cek lagi brayyyy
        </p>
      </div>

    </div>
  );
}