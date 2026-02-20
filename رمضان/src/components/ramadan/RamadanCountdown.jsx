import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function RamadanCountdown() {
  const [now, setNow] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Ramadan 2026 approximate dates (Feb 18 - Mar 19, 2026)
  const ramadanStart = new Date("2026-02-18T00:00:00");
  const ramadanEnd = new Date("2026-03-20T00:00:00");
  
  const isRamadan = now >= ramadanStart && now < ramadanEnd;
  const totalDays = Math.ceil((ramadanEnd - ramadanStart) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((now - ramadanStart) / (1000 * 60 * 60 * 24));
  const currentDay = Math.min(Math.max(daysPassed, 1), 30);
  const progress = isRamadan ? (daysPassed / totalDays) * 100 : 0;

  if (!isRamadan && now >= ramadanEnd) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <p className="text-amber-300 text-lg">كل عام وأنتم بخير 🌙</p>
        <p className="text-white/60 text-sm mt-1">انتهى شهر رمضان المبارك - تقبّل الله منّا ومنكم</p>
      </motion.div>
    );
  }

  if (!isRamadan && now < ramadanStart) {
    const diff = ramadanStart - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <p className="text-amber-300 text-lg font-bold">العد التنازلي لرمضان 🌙</p>
        <div className="flex justify-center gap-4 mt-3">
          <div className="bg-white/10 rounded-xl px-4 py-2 backdrop-blur">
            <p className="text-3xl font-bold text-white">{days}</p>
            <p className="text-xs text-amber-300/80">يوم</p>
          </div>
          <div className="bg-white/10 rounded-xl px-4 py-2 backdrop-blur">
            <p className="text-3xl font-bold text-white">{hours}</p>
            <p className="text-xs text-amber-300/80">ساعة</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-2"
    >
      <p className="text-amber-300 font-bold text-xl mb-1">🌙 رمضان كريم 🌙</p>
      <p className="text-white text-3xl font-black">اليوم {currentDay} من ٣٠</p>
      <div className="mt-3 mx-auto max-w-xs">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-l from-amber-400 to-amber-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <p className="text-white/50 text-xs mt-1">{Math.round(progress)}% من الشهر</p>
      </div>
    </motion.div>
  );
}