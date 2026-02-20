import React, { useState } from "react";
import { motion } from "framer-motion";
import FloatingLanterns from "@/components/ramadan/FloatingLanterns";
import AzkarCategory from "@/components/azkar/AzkarCategory";
import AzkarViewer from "@/components/azkar/AzkarViewer";

const AZKAR_DATA = {
  morning: {
    title: "أذكار الصباح",
    icon: "🌅",
    azkar: [
      { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", count: 1, reference: "صحيح مسلم" },
      { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", count: 1, reference: "سنن الترمذي" },
      { text: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَـهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ", count: 1, reference: "صحيح البخاري" },
      { text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ", count: 100, reference: "صحيح مسلم" },
      { text: "لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 10, reference: "متفق عليه" },
      { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", count: 100, reference: "متفق عليه" },
      { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: 3, reference: "سنن أبي داود" },
    ],
  },
  evening: {
    title: "أذكار المساء",
    icon: "🌙",
    azkar: [
      { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", count: 1, reference: "صحيح مسلم" },
      { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", count: 1, reference: "سنن الترمذي" },
      { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ", count: 1, reference: "سنن ابن ماجه" },
      { text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ", count: 100, reference: "صحيح مسلم" },
      { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", count: 3, reference: "صحيح مسلم" },
      { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ", count: 1, reference: "سنن الترمذي" },
    ],
  },
  sleep: {
    title: "أذكار النوم",
    icon: "😴",
    azkar: [
      { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", count: 1, reference: "صحيح البخاري" },
      { text: "سُبْحَانَ اللَّهِ (٣٣) وَالْحَمْدُ لِلَّهِ (٣٣) وَاللَّهُ أَكْبَرُ (٣٤)", count: 1, reference: "متفق عليه" },
      { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", count: 3, reference: "سنن أبي داود" },
      { text: "اللَّهُمَّ بِاسْمِكَ أَحْيَا وَبِاسْمِكَ أَمُوتُ", count: 1, reference: "صحيح البخاري" },
    ],
  },
  duas: {
    title: "أدعية رمضان",
    icon: "🤲",
    azkar: [
      { text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", count: 3, reference: "سنن الترمذي" },
      { text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", count: 3, reference: "سنن أبي داود" },
      { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", count: 3, reference: "القرآن الكريم" },
      { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ", count: 3, reference: "سنن أبي داود" },
      { text: "اللَّهُمَّ تَقَبَّلْ مِنَّا صِيَامَنَا وَقِيَامَنَا وَصَالِحَ أَعْمَالِنَا", count: 3 },
      { text: "اللَّهُمَّ بَلِّغْنَا لَيْلَةَ الْقَدْرِ وَاجْعَلْنَا مِنْ عُتَقَائِكَ مِنَ النَّارِ", count: 3 },
    ],
  },
  afterPrayer: {
    title: "أذكار بعد الصلاة",
    icon: "🕌",
    azkar: [
      { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", count: 1, reference: "صحيح مسلم" },
      { text: "سُبْحَانَ اللَّهِ", count: 33, reference: "صحيح مسلم" },
      { text: "الْحَمْدُ لِلَّهِ", count: 33, reference: "صحيح مسلم" },
      { text: "اللَّهُ أَكْبَرُ", count: 33, reference: "صحيح مسلم" },
      { text: "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1, reference: "صحيح مسلم" },
    ],
  },
};

const categories = [
  { key: "morning", gradient: "from-orange-900/40 to-yellow-900/20" },
  { key: "evening", gradient: "from-indigo-900/40 to-purple-900/20" },
  { key: "sleep", gradient: "from-blue-900/40 to-slate-900/20" },
  { key: "duas", gradient: "from-emerald-900/40 to-teal-900/20" },
  { key: "afterPrayer", gradient: "from-amber-900/40 to-orange-900/20" },
];

export default function Azkar() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a2e] via-[#0f1044] to-[#1a1a4e] relative overflow-hidden" dir="rtl">
      <FloatingLanterns />
      <div className="relative z-10 max-w-lg mx-auto px-4 pb-32 pt-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-amber-300 text-3xl font-black text-center mb-2">📿 الأذكار والأدعية</h1>
          <p className="text-white/50 text-center text-sm mb-4">حصّن نفسك بالذكر</p>
        </motion.div>

        {selected ? (
          <AzkarViewer
            title={AZKAR_DATA[selected].title}
            azkar={AZKAR_DATA[selected].azkar}
            onBack={() => setSelected(null)}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat, i) => (
              <AzkarCategory
                key={cat.key}
                title={AZKAR_DATA[cat.key].title}
                icon={AZKAR_DATA[cat.key].icon}
                count={AZKAR_DATA[cat.key].azkar.length}
                gradient={cat.gradient}
                onClick={() => setSelected(cat.key)}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}