import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import FloatingLanterns from "@/components/ramadan/FloatingLanterns";
import CrescentMoon from "@/components/ramadan/CrescentMoon";
import PrayerCard from "@/components/ramadan/PrayerCard";
import RamadanCountdown from "@/components/ramadan/RamadanCountdown";
import moment from "moment";

const PRAYER_KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha", "taraweeh"];

// Approximate prayer times (static fallback)
const DEFAULT_TIMES = {
  fajr: "٤:٤٥",
  dhuhr: "١٢:١٥",
  asr: "٣:٣٠",
  maghrib: "٥:٥٥",
  isha: "٧:١٥",
  taraweeh: "٨:٣٠",
};

export default function Home() {
  const today = moment().format("YYYY-MM-DD");
  const queryClient = useQueryClient();
  const [prayerTimes, setPrayerTimes] = useState(DEFAULT_TIMES);

  // Fetch prayer times from Aladhan API
  useEffect(() => {
    const fetchTimes = async () => {
      try {
        const res = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/${moment().format("DD-MM-YYYY")}?city=Riyadh&country=Saudi%20Arabia&method=4`
        );
        const data = await res.json();
        if (data?.data?.timings) {
          const t = data.data.timings;
          setPrayerTimes({
            fajr: t.Fajr,
            dhuhr: t.Dhuhr,
            asr: t.Asr,
            maghrib: t.Maghrib,
            isha: t.Isha,
            taraweeh: t.Isha ? `${parseInt(t.Isha.split(":")[0]) + 1}:${t.Isha.split(":")[1]}` : "٨:٣٠",
          });
        }
      } catch {}
    };
    fetchTimes();
  }, []);

  const { data: logs = [] } = useQuery({
    queryKey: ["prayerLogs", today],
    queryFn: () => base44.entities.PrayerLog.filter({ date: today }),
  });

  const todayLog = logs[0];

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.PrayerLog.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["prayerLogs", today] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PrayerLog.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["prayerLogs", today] }),
  });

  const togglePrayer = (key) => {
    if (!todayLog) {
      createMutation.mutate({ date: today, [key]: true });
    } else {
      updateMutation.mutate({ id: todayLog.id, data: { [key]: !todayLog[key] } });
    }
  };

  const completedCount = todayLog
    ? PRAYER_KEYS.filter((k) => todayLog[k]).length
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a2e] via-[#0f1044] to-[#1a1a4e] relative overflow-hidden" dir="rtl">
      <FloatingLanterns />
      <div className="relative z-10 max-w-lg mx-auto px-4 pb-32 pt-6">
        <CrescentMoon />
        
        <div className="pt-24">
          <RamadanCountdown />
        </div>

        {/* Prayer Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-white font-bold text-lg">📿 صلوات اليوم</h2>
            <span className="text-amber-300 text-sm font-bold">{completedCount}/٦</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-1">
            <motion.div
              className="h-full bg-gradient-to-l from-emerald-400 to-emerald-600 rounded-full"
              animate={{ width: `${(completedCount / 6) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {completedCount === 6 && (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-emerald-400 text-center text-sm mt-2 font-bold"
            >
              ✨ ما شاء الله! أتممت جميع الصلوات ✨
            </motion.p>
          )}
        </motion.div>

        {/* Prayer Cards */}
        <div className="mt-4 space-y-3">
          {PRAYER_KEYS.map((key, i) => (
            <PrayerCard
              key={key}
              prayerKey={key}
              time={prayerTimes[key]}
              completed={todayLog?.[key] || false}
              onToggle={() => togglePrayer(key)}
              index={i}
            />
          ))}
        </div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="bg-gradient-to-l from-amber-900/20 to-amber-800/10 border border-amber-500/20 rounded-2xl p-5">
            <p className="text-amber-200 text-sm leading-relaxed">
              ﴿ شَهۡرُ رَمَضَانَ ٱلَّذِيٓ أُنزِلَ فِيهِ ٱلۡقُرۡءَانُ هُدٗى لِّلنَّاسِ وَبَيِّنَٰتٖ مِّنَ ٱلۡهُدَىٰ وَٱلۡفُرۡقَانِ ﴾
            </p>
            <p className="text-white/40 text-xs mt-2">سورة البقرة - ١٨٥</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}