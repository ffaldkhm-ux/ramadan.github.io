import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils";
import { motion } from "framer-motion";
import { Home, BookOpen, Heart, CircleDot } from "lucide-react";

const navItems = [
  { name: "Home", label: "الصلوات", icon: Home },
  { name: "Quran", label: "القرآن", icon: BookOpen },
  { name: "Azkar", label: "الأذكار", icon: Heart },
  { name: "Tasbeeh", label: "التسبيح", icon: CircleDot },
];

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen" dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap');
        * {
          font-family: 'Noto Naskh Arabic', serif;
        }
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255,215,0,0.2);
          border-radius: 4px;
        }
      `}</style>
      
      {children}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-[#0a0a2e]/95 backdrop-blur-xl border-t border-white/10">
          <div className="max-w-lg mx-auto flex justify-around items-center py-2 px-2">
            {navItems.map((item) => {
              const isActive = currentPageName === item.name;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={createPageUrl(item.name)}
                  className="relative flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-1 w-8 h-1 bg-amber-400 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? "text-amber-400" : "text-white/40"
                    }`}
                  />
                  <span
                    className={`text-[10px] transition-colors ${
                      isActive ? "text-amber-400 font-bold" : "text-white/40"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
          {/* Safe area padding for mobile */}
          <div className="h-safe-area-inset-bottom bg-[#0a0a2e]" />
        </div>
      </nav>
    </div>
  );
}