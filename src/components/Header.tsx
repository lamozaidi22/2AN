/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { GraduationCap, Trophy, Users, Clock, Flame, Calendar } from "lucide-react";
import { motion } from "motion/react";
// @ts-ignore
import logoUrl from "../logo.png";

interface HeaderProps {
  totalStudents: number;
  classesCount: number;
  successRate: number;
  isDemo: boolean;
}

export default function Header({ totalStudents, classesCount, successRate, isDemo }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Formatted Arabic Time: e.g. 10:45:12 م
      setCurrentTime(
        now.toLocaleTimeString("ar-DZ", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        })
      );
      
      // Formatted Arabic Date: e.g. الأربعاء، 20 مايو 2026
      setCurrentDate(
        now.toLocaleDateString("ar-DZ", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric"
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full bg-linear-to-b from-brand-maroon to-brand-red text-white py-8 px-4 shadow-xl border-b-4 border-brand-gold relative overflow-hidden">
      {/* Visual background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="header-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#header-grid)" />
        </svg>
      </div>

      {/* Decorative floral elements for premium Arabic atmosphere */}
      <div className="absolute top-2 right-2 w-32 h-32 bg-brand-gold opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-2 left-2 w-32 h-32 bg-brand-gold-light opacity-10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Right side: School identity and Seal */}
        <div className="flex items-center gap-4 text-center md:text-right">
          <div className="bg-white p-1 rounded-full border-2 border-brand-gold shadow-lg flex items-center justify-center overflow-hidden w-20 h-20 shrink-0">
            <img 
              src={logoUrl} 
              alt="شعار ثانوية محمد بوضياف" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-xs font-semibold text-brand-gold-light tracking-widest flex items-center justify-center md:justify-start gap-1">
              <span>وزارة التربية الوطنية</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold inline-block"></span>
              <span>ثانوية محمد بوضياف</span>
            </h2>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1 text-white text-shadow">
              فضـاء كشـف نتـائج الامتحـانات
            </h1>
            <p className="text-xs md:text-sm text-gray-200 mt-1 font-light flex items-center justify-center md:justify-start gap-2">
              <span className="bg-white/15 px-2.5 py-0.5 rounded-full text-brand-gold-light text-[11px] font-bold">
                السنة الدراسية: 2025 - 2026
              </span>
              <span>•</span>
              <span>بوابة نتائج الامتحانات الرسمية للفصل الثاني</span>
            </p>
          </div>
        </div>

        {/* Left side: Live clock & interactive state */}
        <div className="flex flex-col items-center md:items-end gap-2 text-right">
          <div className="flex items-center gap-2 bg-black/25 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 shadow-sm text-xs font-mono text-brand-gold-light">
            <Clock className="w-4 h-4 text-brand-gold animate-spin-slow" />
            <span className="font-bold tracking-wider">{currentTime}</span>
            <span className="text-white/40">|</span>
            <span className="font-sans text-white/90">{currentDate}</span>
          </div>
          
          <span className="bg-emerald-600 text-white font-bold text-xs px-3 py-1 rounded-full border border-emerald-400 shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 inline-block animate-pulse"></span>
            مُتصل بقاعدة البيانات الرسمية للثانوية
          </span>
        </div>
      </div>

      {/* Modern High-End Stats Widget Panel */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-3 md:gap-6 mt-8 pt-6 border-t border-white/15">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 hover:bg-white/15 transition-all p-3.5 rounded-xl border border-white/10 text-center flex flex-col items-center justify-center"
        >
          <div className="flex items-center gap-1.5 text-brand-gold-light text-xs md:text-sm font-medium mb-1">
            <Users className="w-4 h-4 text-brand-gold" />
            <span>إجمالي التلاميذ</span>
          </div>
          <span className="text-lg md:text-2xl font-bold tracking-tight text-white font-mono">
            {totalStudents} تلميذ
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 hover:bg-white/15 transition-all p-3.5 rounded-xl border border-white/10 text-center flex flex-col items-center justify-center"
        >
          <div className="flex items-center gap-1.5 text-brand-gold-light text-xs md:text-sm font-medium mb-1">
            <Trophy className="w-4 h-4 text-brand-gold" />
            <span>نسبة النجاح العامة</span>
          </div>
          <span className="text-lg md:text-2xl font-bold tracking-tight text-white font-mono">
            {successRate.toFixed(1)}%
          </span>
        </motion.div>
      </div>
    </header>
  );
}
