import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AzkarViewer({ title, azkar, onBack }) {
  const [counts, setCounts] = useState(azkar.map((a) => a.count || 1));

  const decrement = (i) => {
    setCounts((prev) => {
      const n = [...prev];
      if (n[i] > 0) n[i]--;
      return n;
    });
  };

  const reset = () => {
    setCounts(azkar.map((a) => a.count || 1));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" onClick={onBack} className="text-white hover:bg-white/10">
          <ArrowRight className="w-5 h-5 ml-1" />
          رجوع
        </Button>
        <Button variant="ghost" onClick={reset} className="text-amber-300 hover:bg-white/10">
          <RotateCcw className="w-4 h-4 ml-1" />
          إعادة
        </Button>
      </div>
      <h2 className="text-amber-300 text-2xl font-black text-center mb-4">{title}</h2>
      <div className="space-y-3">
        <AnimatePresence>
          {azkar.map((dhikr, i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: counts[i] === 0 ? 0.4 : 1, y: 0 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => decrement(i)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all ${
                counts[i] === 0
                  ? "bg-emerald-900/20 border-emerald-500/20"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <p className="text-white text-lg leading-relaxed mb-3">{dhikr.text}</p>
              {dhikr.reference && (
                <p className="text-white/30 text-xs mb-2">{dhikr.reference}</p>
              )}
              <div className="flex items-center justify-between">
                <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                  counts[i] === 0
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-amber-500/20 text-amber-300"
                }`}>
                  {counts[i] === 0 ? "✓ تم" : `${counts[i]} مرة`}
                </div>
                {counts[i] > 0 && (
                  <p className="text-white/30 text-xs">اضغط للعد</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}