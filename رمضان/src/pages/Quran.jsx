import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import FloatingLanterns from "@/components/ramadan/FloatingLanterns";
import SurahList from "@/components/quran/SurahList";
import SurahReader from "@/components/quran/SurahReader";

export default function Quran() {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchSurahs = async () => {
      const res = await fetch("https://api.alquran.cloud/v1/surah");
      const data = await res.json();
      if (data?.data) setSurahs(data.data);
      setLoading(false);
    };
    fetchSurahs();
  }, []);

  const filtered = surahs.filter(
    (s) =>
      s.name.includes(search) ||
      s.englishName.toLowerCase().includes(search.toLowerCase()) ||
      String(s.number).includes(search)
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a2e] via-[#0f1044] to-[#1a1a4e] relative overflow-hidden" dir="rtl">
      <FloatingLanterns />
      <div className="relative z-10 max-w-lg mx-auto px-4 pb-32 pt-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-amber-300 text-3xl font-black text-center mb-2">📖 القرآن الكريم</h1>
          <p className="text-white/50 text-center text-sm mb-4">اقرأ واستمع للقرآن الكريم</p>
        </motion.div>

        {selectedSurah ? (
          <SurahReader surah={selectedSurah} onBack={() => setSelectedSurah(null)} />
        ) : (
          <>
            <div className="relative mb-2">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                placeholder="ابحث عن سورة..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 pr-10 rounded-xl"
              />
            </div>
            <SurahList surahs={filtered} onSelect={setSelectedSurah} loading={loading} />
          </>
        )}
      </div>
    </div>
  );
}