import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const prayerIcons = {
  fajr: "🌅",
  dhuhr: "☀️",
  asr: "🌤️",
  maghrib: "🌇",
  isha: "🌙",
  taraweeh: "⭐",
};

const prayerNames = {
  fajr: "الفجر",
  dhuhr: "الظهر",
  asr: "العصر",
  maghrib: "المغرب",
  isha: "العشاء",
  taraweeh: "التراويح",
};

export default function PrayerCard({ prayerKey, time, completed, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onToggle}
      className={`relative cursor-pointer rounded-2xl p-4 flex items-center justify-between gap-3 transition-all duration-300 border ${
        completed
          ? "bg-gradient-to-l from-emerald-900/40 to-emerald-800/20 border-emerald-500/30"
          : "bg-white/5 border-white/10 hover:bg-white/10"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{prayerIcons[prayerKey]}</span>
        <div>
          <p className="text-white font-bold text-lg">{prayerNames[prayerKey]}</p>
          {time && <p className="text-amber-300/80 text-sm">{time}</p>}
        </div>
      </div>
      <motion.div
        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
          completed
            ? "bg-emerald-500 border-emerald-400"
            : "border-white/30 bg-transparent"
        }`}
        animate={completed ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        {completed && <Check className="w-5 h-5 text-white" strokeWidth={3} />}
      </motion.div>
      {completed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: "radial-gradient(circle at 90% 50%, rgba(16,185,129,0.15), transparent 70%)",
          }}
        />
      )}
    </motion.div>
  );
}