import React from "react";
import { motion } from "framer-motion";

export default function AzkarCategory({ title, icon, count, gradient, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`cursor-pointer rounded-2xl p-5 border border-white/10 bg-gradient-to-br ${gradient} hover:scale-[1.02] transition-transform`}
    >
      <span className="text-3xl">{icon}</span>
      <h3 className="text-white font-bold text-lg mt-2">{title}</h3>
      <p className="text-white/50 text-sm">{count} ذكر</p>
    </motion.div>
  );
}