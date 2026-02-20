import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Headphones } from "lucide-react";

export default function SurahList({ surahs, onSelect, loading }) {
  if (loading) {
    return (
      <div className="space-y-3 mt-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="h-16 bg-white/5 rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 mt-4">
      {surahs.map((surah, i) => (
        <motion.div
          key={surah.number}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: Math.min(i * 0.03, 1) }}
          onClick={() => onSelect(surah)}
          className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-700/30 flex items-center justify-center border border-amber-500/20">
              <span className="text-amber-300 font-bold text-sm">{surah.number}</span>
            </div>
            <div>
              <p className="text-white font-bold">{surah.name}</p>
              <p className="text-white/40 text-xs">{surah.englishName} • {surah.numberOfAyahs} آية</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Headphones className="w-4 h-4 text-blue-400" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}