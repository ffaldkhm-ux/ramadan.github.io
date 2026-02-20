import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SurahReader({ surah, onBack }) {
  const [ayahs, setAyahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentAyah, setCurrentAyah] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const fetchAyahs = async () => {
      setLoading(true);
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.number}/ar.alafasy`);
      const data = await res.json();
      if (data?.data?.ayahs) {
        setAyahs(data.data.ayahs);
      }
      setLoading(false);
    };
    fetchAyahs();
  }, [surah.number]);

  const playAyah = (ayah) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(ayah.audio);
    audioRef.current = audio;
    setCurrentAyah(ayah.numberInSurah);
    setPlaying(true);
    audio.play();
    audio.onended = () => {
      setPlaying(false);
      setCurrentAyah(null);
    };
  };

  const togglePlay = () => {
    if (playing && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    } else if (ayahs.length > 0) {
      playAyah(ayahs[0]);
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="text-white hover:bg-white/10"
        >
          <ArrowRight className="w-5 h-5 ml-1" />
          رجوع
        </Button>
        <Button
          variant="ghost"
          onClick={togglePlay}
          className="text-amber-300 hover:bg-white/10"
        >
          {playing ? <Pause className="w-5 h-5 ml-1" /> : <Play className="w-5 h-5 ml-1" />}
          {playing ? "إيقاف" : "تشغيل السورة"}
        </Button>
      </div>

      {/* Surah Name */}
      <div className="text-center mb-6">
        <div className="inline-block bg-gradient-to-l from-amber-900/30 to-amber-800/20 border border-amber-500/20 rounded-2xl px-8 py-3">
          <h2 className="text-amber-300 text-2xl font-black">{surah.name}</h2>
          <p className="text-white/50 text-sm">{surah.englishName}</p>
        </div>
        {surah.number !== 9 && (
          <p className="text-white/70 text-xl mt-4 font-arabic">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</p>
        )}
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="text-right leading-[2.8] text-white text-xl">
            {ayahs.map((ayah) => (
              <span
                key={ayah.numberInSurah}
                onClick={() => playAyah(ayah)}
                className={`cursor-pointer transition-all inline hover:text-amber-300 ${
                  currentAyah === ayah.numberInSurah
                    ? "text-amber-300 bg-amber-500/10 rounded px-1"
                    : ""
                }`}
              >
                {ayah.text}{" "}
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 text-xs mx-1 align-middle">
                  {ayah.numberInSurah}
                </span>{" "}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}