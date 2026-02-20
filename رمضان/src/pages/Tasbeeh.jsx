import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingLanterns from "@/components/ramadan/FloatingLanterns";

const TASBEEH_OPTIONS = [
  { text: "سُبْحَانَ اللَّهِ", color: "from-blue-500 to-blue-700" },
  { text: "الْحَمْدُ لِلَّهِ", color: "from-emerald-500 to-emerald-700" },
  { text: "اللَّهُ أَكْبَرُ", color: "from-amber-500 to-amber-700" },
  { text: "لاَ إِلَهَ إِلاَّ اللَّهُ", color: "from-purple-500 to-purple-700" },
  { text: "أَسْتَغْفِرُ اللَّهَ", color: "from-rose-500 to-rose-700" },
  { text: "لا حَوْلَ وَلا قُوَّةَ إِلاَّ بِاللَّهِ", color: "from-teal-500 to-teal-700" },
];

export default function Tasbeeh() {
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [ripple, setRipple] = useState(false);

  const handleTap = () => {
    setCount((c) => c + 1);
    setTotalCount((c) => c + 1);
    setRipple(true);
    setTimeout(() => setRipple(false), 300);

    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate(30);
  };

  const resetCount = () => {
    setCount(0);
  };

  const milestones = [33, 66, 99, 100, 200, 300, 500, 1000];
  const nextMilestone = milestones.find((m) => m > count) || count + 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a2e] via-[#0f1044] to-[#1a1a4e] relative overflow-hidden" dir="rtl">
      <FloatingLanterns />
      <div className="relative z-10 max-w-lg mx-auto px-4 pb-32 pt-6 flex flex-col items-center min-h-screen">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
          <h1 className="text-amber-300 text-3xl font-black text-center mb-4">📿 المسبحة الإلكترونية</h1>
        </motion.div>

        {/* Tasbeeh Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 w-full">
          {TASBEEH_OPTIONS.map((opt, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelected(i);
                setCount(0);
              }}
              className={`px-3 py-2 rounded-xl text-sm font-bold transition-all border ${
                selected === i
                  ? `bg-gradient-to-l ${opt.color} text-white border-white/20 shadow-lg`
                  : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
              }`}
            >
              {opt.text}
            </motion.button>
          ))}
        </div>

        {/* Count Display */}
        <motion.div
          className="text-center mb-6"
          animate={{ scale: ripple ? 1.05 : 1 }}
          transition={{ duration: 0.15 }}
        >
          <p className="text-white/50 text-sm mb-1">العدد</p>
          <p className="text-white text-7xl font-black tabular-nums">{count}</p>
          <p className="text-white/30 text-sm mt-2">الإجمالي: {totalCount}</p>
          <p className="text-amber-300/60 text-xs mt-1">الهدف التالي: {nextMilestone}</p>
          {/* Progress to milestone */}
          <div className="w-48 mx-auto mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-l ${TASBEEH_OPTIONS[selected].color} rounded-full`}
              animate={{ width: `${(count / nextMilestone) * 100}%` }}
            />
          </div>
        </motion.div>

        {/* Main Tap Button */}
        <div className="flex-1 flex items-center justify-center w-full">
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleTap}
            className={`relative w-56 h-56 rounded-full bg-gradient-to-br ${TASBEEH_OPTIONS[selected].color} shadow-2xl flex flex-col items-center justify-center`}
          >
            {/* Ripple effect */}
            {ripple && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-white/30"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}
            <p className="text-white text-xl font-bold leading-relaxed text-center px-4">
              {TASBEEH_OPTIONS[selected].text}
            </p>
            <p className="text-white/60 text-xs mt-2">اضغط للتسبيح</p>
          </motion.button>
        </div>

        {/* Reset */}
        <div className="mt-6">
          <Button
            variant="ghost"
            onClick={resetCount}
            className="text-white/50 hover:text-white hover:bg-white/10"
          >
            <RotateCcw className="w-4 h-4 ml-2" />
            إعادة العد
          </Button>
        </div>

        {/* Milestone Celebration */}
        {milestones.includes(count) && count > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-black/60 backdrop-blur-sm rounded-3xl p-8 text-center">
              <p className="text-4xl mb-2">✨</p>
              <p className="text-amber-300 text-2xl font-black">ما شاء الله!</p>
              <p className="text-white text-lg">{count} تسبيحة</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}